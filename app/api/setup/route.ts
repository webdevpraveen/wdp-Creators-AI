import { writeConfig } from '@/lib/config'
import { scrapeAndSaveProfile, scrapeAndSaveCompetitors, transcribeAndAnalyse } from '@/lib/pipeline'

export async function POST(req: Request) {
  const { username, competitors } = await req.json() as { username: string; competitors: string[] }

  const encoder = new TextEncoder()
  const { readable, writable } = new TransformStream()
  const writer = writable.getWriter()

  function send(data: object) {
    writer.write(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
  }

  ;(async () => {
    try {
      // 1. Save config
      send({ step: 'Saving your configuration…', progress: 3 })
      writeConfig(username, competitors)

      // 2. Scrape own profile
      send({ step: `Scraping @${username}'s reels from Instagram…`, progress: 8 })
      const { posts: ownPosts, reels } = await scrapeAndSaveProfile(
        username,
        parseInt(process.env.OWN_REELS_LIMIT ?? '20', 10),
      )
      send({ step: `Found ${reels.length} reels — now scraping competitors…`, progress: 20 })

      // 3. Scrape competitors
      let competitorData: { handle: string; posts: import('@/lib/apify').ApifyPost[] }[] = []
      if (competitors.length > 0) {
        send({ step: `Scraping competitors (${competitors.map((c) => `@${c}`).join(', ')})…`, progress: 25 })
        const compResult = await scrapeAndSaveCompetitors(competitors)
        // Group raw posts by handle for transcription
        const byOwner = new Map<string, import('@/lib/apify').ApifyPost[]>()
        for (const post of compResult.rawPosts) {
          const bucket = byOwner.get(post.ownerUsername) ?? []
          bucket.push(post)
          byOwner.set(post.ownerUsername, bucket)
        }
        competitorData = competitors
          .map((h) => ({ handle: h, posts: byOwner.get(h) ?? byOwner.get(h.toLowerCase()) ?? [] }))
          .filter((c) => c.posts.length > 0)

        const totalCompVideos = competitorData.reduce((s, c) =>
          s + c.posts.filter((p) => p.videoUrl).length, 0)
        send({ step: `Found competitor reels — starting transcription…`, progress: 30 })
      }

      // 4. Transcribe own + competitors, then GPT-4o
      send({ step: 'Transcribing your reels with Whisper…', progress: 33 })

      const ownVideoCount = Math.min(
        ownPosts.filter((p) => p.videoUrl && ((p.videoViewCount ?? 0) > 0 || p.type === 'Video' || p.type === 'Reel')).length,
        15,
      )
      const compVideoCount = competitorData.reduce((s, c) =>
        s + Math.min(c.posts.filter((p) => p.videoUrl).length, 5), 0)
      const totalVideos = ownVideoCount + compVideoCount

      const analysisResult = await transcribeAndAnalyse(
        ownPosts,
        (step, done, total) => {
          const label = step === 'own'
            ? `Transcribing your reel ${done}/${ownVideoCount}…`
            : `Transcribing competitor reel ${done - ownVideoCount}/${compVideoCount}…`
          const pct = 33 + Math.round((done / totalVideos) * 52)
          send({ step: label, progress: Math.min(pct, 85) })
        },
        competitorData,
      )

      send({ step: 'Running GPT-4o analysis…', progress: 90 })

      // 5. Done
      send({
        step: 'Your dashboard is ready!',
        progress: 100,
        done: true,
        summary: {
          reels: reels.length,
          analysed: analysisResult.totalReels,
          competitors: competitors.length,
          competitorReelsTranscribed: compVideoCount,
        },
      })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err)
      console.error('[setup]', message)
      send({ error: message, done: true })
    } finally {
      writer.close()
    }
  })()

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}

export async function GET() {
  return new Response(JSON.stringify({
    username: process.env.OWN_INSTAGRAM_USERNAME || '',
    competitors: process.env.COMPETITOR_HANDLES ? process.env.COMPETITOR_HANDLES.split(',').map((c) => c.trim()) : [],
  }), {
    headers: { 'Content-Type': 'application/json' },
  })
}
