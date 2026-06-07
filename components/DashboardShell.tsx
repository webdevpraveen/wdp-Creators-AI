'use client'

import Header from '@/components/dashboard/Header'
import InsightBanner from '@/components/dashboard/InsightBanner'
import QuickStats from '@/components/dashboard/QuickStats'
import CreatorScore from '@/components/dashboard/CreatorScore'
import CompetitorIntel from '@/components/dashboard/CompetitorIntel'
import NextReelIdea from '@/components/dashboard/NextReelIdea'
import TrendingAudio from '@/components/dashboard/TrendingAudio'
import RecentReels from '@/components/dashboard/RecentReels'
import type { DashboardReel, DashboardCompetitor, DashboardStats, DashboardAudio } from '@/lib/transform'
import type { AnalysisResult } from '@/lib/analysis-types'
import { useDemoMode } from '@/context/DemoModeContext'
import {
  dummyAnalysisResult,
  competitors as dummyCompetitors,
  trendingAudio as dummyTrendingAudio,
  recentReels as dummyRecentReels
} from '@/lib/dummy-data'

interface Props {
  username?: string
  reels: DashboardReel[]
  stats: DashboardStats | null
  competitors: DashboardCompetitor[]
  trendingAudio: DashboardAudio[]
  analysis: AnalysisResult | null
}

export default function DashboardShell({ username, reels, stats, competitors, trendingAudio, analysis }: Props) {
  const { isDemo } = useDemoMode()

  // Select between demo mock data and real scraped data
  const activeUsername = isDemo ? 'webdevpraveen' : username
  const activeReels = isDemo ? (dummyRecentReels as DashboardReel[]) : reels
  
  const activeStats: DashboardStats | undefined = isDemo
    ? { totalReels: 10, avgViews: 217500, bestPostingTime: 'Sat 3PM', engagementRate: 12.8 }
    : (stats ?? undefined)

  const activeCompetitors = isDemo ? (dummyCompetitors as DashboardCompetitor[]) : competitors
  const activeTrendingAudio = isDemo ? (dummyTrendingAudio as DashboardAudio[]) : trendingAudio
  const activeAnalysis = isDemo ? (dummyAnalysisResult as unknown as AnalysisResult) : analysis

  return (
    <>
      <Header username={activeUsername} analysedAt={activeAnalysis?.analysedAt} />
      <InsightBanner analysis={activeAnalysis} />
      <QuickStats liveStats={activeStats} />

      <div className="dashboard-upper-grid" style={{ marginBottom: 20 }}>
        <CreatorScore analysis={activeAnalysis} stats={activeStats ?? null} />
        <CompetitorIntel competitors={activeCompetitors} />
      </div>

      <div className="dashboard-lower-grid" style={{ marginBottom: 20 }}>
        <NextReelIdea analysis={activeAnalysis} />
        <TrendingAudio tracks={activeTrendingAudio} />
      </div>

      <RecentReels reels={activeReels} />
    </>
  )
}

