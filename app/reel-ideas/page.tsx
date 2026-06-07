import { readCache } from '@/lib/cache'
import type { AnalysisResult } from '@/lib/analysis-types'
import ReelIdeasClient from './ReelIdeasClient'

interface Idea {
  score: number
  hook: string
  why: string
  tags: string[]
  color: string
}

function buildIdeasFromAnalysis(analysis: AnalysisResult): Idea[] {
  const p = analysis.patterns
  const topReels = [...analysis.breakdowns]
    .sort((a, b) => b.engagementScore - a.engagementScore)
    .slice(0, 3)

  const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b']

  const ideas: Idea[] = [
    {
      score: 91,
      hook: `"${p.winningFormula.replace('[', '').replace(']', '').split('→')[0].trim()} — here's the exact system I use"`,
      why: `Your #1 pattern: ${p.winningFormula}. Bold claim hooks average ${p.avgEngagementByHookType['Bold claim']}× engagement. Combine with "comment X for Y" CTA for maximum reach.`,
      tags: ['Bold Claim Hook', 'Comment CTA', 'Post Sat 3PM', '🔥 Top Pattern'],
      color: colors[0],
    },
    {
      score: 85,
      hook: `"${topReels[0]?.hook ?? 'I tested this AI tool for 30 days — the results surprised me'}"`,
      why: `This hook style (${topReels[0]?.hookType ?? 'Bold claim'}) drove ${topReels[0]?.views?.toLocaleString() ?? '29K'} views on your best reel. Reuse the same format with a new AI topic.`,
      tags: [topReels[0]?.hookType ?? 'Bold claim', `${topReels[0]?.engagementScore?.toFixed(0) ?? '72'}% eng score`, 'Talking Head', '📈 Proven'],
      color: colors[1],
    },
    {
      score: 79,
      hook: `"${p.weaknesses[2] ? 'Nobody shows the emotional side of AI automation — until now' : 'The 3 mistakes keeping your AI workflow slow (and how I fixed them)'}"`,
      why: `Gap in your content: "${p.weaknesses[2] ?? p.weaknesses[0]}". This format fills that gap and gives your audience something new from you.`,
      tags: ['Story Format', p.topCTAFormats[0], 'Wed 7PM', '💡 New Angle'],
      color: colors[2],
    },
    {
      score: 74,
      hook: `"I used ${topReels[1]?.hookType === 'Shocking number' ? 'one number' : 'data'} to prove this AI tip — the results are wild"`,
      why: `Weakness to fix: "${p.weaknesses[1]}". Adding data/stats to your hooks boosts authority. Story opener + shocking number avg ${p.avgEngagementByHookType['Story opener']}× eng.`,
      tags: ['Shocking Number', 'Data-Backed', p.topCTAFormats[1] ?? 'link in bio', '📊 Authority'],
      color: colors[3],
    },
    {
      score: 68,
      hook: `"${topReels[2]?.hook ?? 'POV: You finally have an AI system that works for your business'}"`,
      why: `Your body structure "${p.commonBodyStructure.split('→')[0].trim()}" works. Try a POV/story format — you haven't used it yet and it's trending in the AI niche.`,
      tags: ['POV Format', 'Emotional Story', 'Fri 7PM', '♾️ Evergreen'],
      color: colors[4],
    },
  ]

  return ideas
}

const fallbackIdeas: Idea[] = [
  {
    score: 87,
    hook: '"Nobody in your niche talks about this — I tested 50 reels and the results shocked me"',
    why: 'Combines curiosity gap + social proof. Your audience engages 3.4× more with data-backed hooks.',
    tags: ['Bold Claim Hook', 'Tue 7PM', 'Talking Head + Text', '🔥 Trending'],
    color: '#6366f1',
  },
  {
    score: 82,
    hook: '"I asked 10 top creators what they wish they knew starting out — here\'s what they said"',
    why: 'Authority transfer hook. Works especially well with educational audiences.',
    tags: ['Story Opener', 'Thu 8PM', 'Interview Style', '📈 Rising'],
    color: '#8b5cf6',
  },
  {
    score: 76,
    hook: '"The 3 mistakes that kept me at 1K followers for 6 months (and how I fixed them)"',
    why: 'Mistake/warning hooks are top format right now. Direct + relatable.',
    tags: ['Warning Hook', 'Tue 7PM', 'Talking Head', '💡 Strategy'],
    color: '#06b6d4',
  },
]

export default function ReelIdeasPage() {
  const analysis = readCache<AnalysisResult>('analysis.json')
  const ideas = analysis ? buildIdeasFromAnalysis(analysis) : fallbackIdeas
  const isLive = !!analysis

  return (
    <ReelIdeasClient
      ideas={ideas}
      isLive={isLive}
      totalReels={analysis?.totalReels}
      analysedAt={analysis?.analysedAt}
    />
  )
}
