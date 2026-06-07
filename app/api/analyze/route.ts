import { NextResponse } from 'next/server'
import { scrapeInstagramSync, type ApifyPost } from '@/lib/apify'
import { getOpenAI } from '@/lib/openai-client'
import { writeCache, readCache } from '@/lib/cache'
import type { ReelBreakdown, ContentPatterns, AnalysisResult } from '@/lib/analysis-types'
import { toFile } from 'openai'

// ── helpers ──────────────────────────────────────────────────────────────────

function engagementScore(views: number, likes: number, comments: number): number {
  if (views === 0) return 0
  // comments weighted 3× because they signal deeper intent
  return parseFloat(((likes + comments * 3) / views * 100).toFixed(2))
}

async function transcribeVideo(videoUrl: string, openai: ReturnType<typeof getOpenAI>): Promise<string> {
  // Download the video file as a buffer
  const videoRes = await fetch(videoUrl, { signal: AbortSignal.timeout(30_000) })
  if (!videoRes.ok) throw new Error(`Video download failed: ${videoRes.status}`)

  const buffer = Buffer.from(await videoRes.arrayBuffer())

  // Whisper accepts the file as a blob — wrap the buffer
  const file = await toFile(buffer, 'reel.mp4', { type: 'video/mp4' })

  const result = await openai.audio.transcriptions.create({
    model: 'whisper-large-v3',
    file,
    response_format: 'text',
  })

  return typeof result === 'string' ? result.trim() : (result as { text: string }).text?.trim() ?? ''
}

async function analyseWithGPT(
  breakdowns: Omit<ReelBreakdown, 'hook' | 'body' | 'cta' | 'hookType' | 'emotionalTrigger'>[],
  openai: ReturnType<typeof getOpenAI>,
): Promise<{ individual: Pick<ReelBreakdown, 'reelId' | 'hook' | 'body' | 'cta' | 'hookType' | 'emotionalTrigger'>[]; patterns: ContentPatterns }> {

  const reelsText = breakdowns.map((r) =>
    `REEL ${r.reelId}
Views: ${r.views} | Likes: ${r.likes} | Comments: ${r.comments}
Transcript:
${r.transcript || '(no transcript — audio may be music only)'}
---`
  ).join('\n\n')

  const systemPrompt = `You are an expert Instagram content strategist and copywriter who specialises in short-form video content for the AI/tech creator space. You analyse transcripts of Instagram Reels to extract structure and patterns.`

  const userPrompt = `Analyse these ${breakdowns.length} Instagram Reels from the same creator (@webdevpraveen — AI/Claude content creator).

For EACH reel, identify:
- hook: The exact opening line or first 2-3 sentences (what grabs attention in the first 3s)
- body: The core value delivery — the middle section
- cta: The call-to-action — what the creator asks viewers to do
- hookType: One of: "Bold claim" | "Shocking number" | "Question" | "Story opener" | "Warning/Don't" | "Contrarian" | "Social proof" | "Future promise"
- emotionalTrigger: Primary emotion activated: "Curiosity" | "FOMO" | "Authority" | "Social proof" | "Aspiration" | "Fear of missing out" | "Excitement"

Then analyse ALL reels together to extract:
- topHookTypes: Hook types ranked by how often they appear in HIGH-view reels (>50K views)
- topCTAFormats: The CTA patterns used most (e.g. "comment X for Y", "link in bio", etc.)
- commonBodyStructure: The narrative/structural pattern repeated most across reels
- bestPerformingPattern: The single pattern most correlated with high views
- weaknesses: 3 content gaps or missed opportunities based on what's NOT in these reels
- recommendations: 5 specific, actionable steps this creator should take next (be very specific, not generic advice)
- winningFormula: Distil their proven viral formula into one template sentence (e.g. "[Bold claim about AI] → [Specific number/proof] → [Free resource offer via comment CTA]")
- avgEngagementByHookType: Map each hookType to average engagement score (likes + 3*comments) / views * 100

Return ONLY valid JSON in this exact shape:
{
  "individual": [
    { "reelId": "...", "hook": "...", "body": "...", "cta": "...", "hookType": "...", "emotionalTrigger": "..." }
  ],
  "patterns": {
    "topHookTypes": ["..."],
    "topCTAFormats": ["..."],
    "commonBodyStructure": "...",
    "bestPerformingPattern": "...",
    "weaknesses": ["...", "...", "..."],
    "recommendations": ["...", "...", "...", "...", "..."],
    "winningFormula": "...",
    "avgEngagementByHookType": { "Bold claim": 4.2, ... }
  }
}

Reels data:
${reelsText}`

  const completion = await openai.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  })

  const raw = completion.choices[0]?.message?.content ?? '{}'
  return JSON.parse(raw)
}

// ── route handler ─────────────────────────────────────────────────────────────

export async function POST() {
  const username = process.env.OWN_INSTAGRAM_USERNAME
  if (!username) {
    return NextResponse.json({ error: 'OWN_INSTAGRAM_USERNAME not set' }, { status: 500 })
  }

  try {
    const openai = getOpenAI()

    // Step 1: Scrape own profile to get video URLs
    console.log('[analyze] Scraping reels from', username)
    const posts = await scrapeInstagramSync<ApifyPost>(
      {
        directUrls:   [`https://www.instagram.com/${username}/`],
        resultsType:  'posts',
        resultsLimit: parseInt(process.env.OWN_REELS_LIMIT ?? '10', 10),
      },
      55,
    )

    const videos = posts.filter((p) => p.videoUrl && (p.type === 'Video' || p.type === 'Reel' || (p.videoViewCount ?? 0) > 0))
    console.log('[analyze] Found', videos.length, 'video posts')

    // Step 2: Transcribe each video with Whisper (in parallel, max 5 at once)
    const BATCH = 5
    const partials: Omit<ReelBreakdown, 'hook' | 'body' | 'cta' | 'hookType' | 'emotionalTrigger'>[] = []

    for (let i = 0; i < videos.length; i += BATCH) {
      const batch = videos.slice(i, i + BATCH)
      const results = await Promise.all(
        batch.map(async (post) => {
          let transcript = ''
          if (post.videoUrl) {
            try {
              transcript = await transcribeVideo(post.videoUrl, openai)
            } catch (e) {
              console.warn('[analyze] Transcription failed for', post.id, e instanceof Error ? e.message : e)
            }
          }
          return {
            reelId:          post.id,
            url:             post.url,
            views:           post.videoViewCount ?? 0,
            likes:           post.likesCount,
            comments:        post.commentsCount,
            transcript,
            engagementScore: engagementScore(post.videoViewCount ?? 0, post.likesCount, post.commentsCount),
          }
        }),
      )
      partials.push(...results)
    }

    // Step 3: GPT-4o analysis — hook/body/CTA breakdown + pattern mining
    console.log('[analyze] Sending', partials.length, 'transcripts to GPT-4o')
    const { individual, patterns } = await analyseWithGPT(partials, openai)

    // Merge GPT output back into the partials
    const breakdowns: ReelBreakdown[] = partials.map((p) => {
      const gpt = individual.find((g) => g.reelId === p.reelId)
      return {
        ...p,
        hook:             gpt?.hook             ?? '',
        body:             gpt?.body             ?? '',
        cta:              gpt?.cta              ?? '',
        hookType:         gpt?.hookType         ?? 'Other',
        emotionalTrigger: gpt?.emotionalTrigger ?? 'Curiosity',
      }
    })

    const result: AnalysisResult = {
      analysedAt: new Date().toISOString(),
      totalReels: breakdowns.length,
      breakdowns,
      patterns,
    }

    writeCache('analysis.json', result)
    return NextResponse.json(result)

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[analyze]', message)
    return NextResponse.json({ error: message }, { status: 502 })
  }
}

export async function GET() {
  const cached = readCache<AnalysisResult>('analysis.json')
  if (cached) return NextResponse.json(cached)
  return NextResponse.json({ error: 'No analysis yet — click Analyse' }, { status: 404 })
}
