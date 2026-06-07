'use client'

import { motion } from 'framer-motion'

interface Idea {
  score: number
  hook: string
  why: string
  tags: string[]
  color: string
}

interface Props {
  ideas: Idea[]
  isLive: boolean
  totalReels?: number
  analysedAt?: string
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function ReelIdeasClient({ ideas, isLive, totalReels, analysedAt }: Props) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 32 }}
      >
        <h1 style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.4px' }}>
          💡 Reel Ideas
        </h1>
        <p style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
          {isLive
            ? `${ideas.length} ideas from ${totalReels} reels analysed${analysedAt ? ` · ${timeAgo(analysedAt)}` : ''}`
            : `${ideas.length} personalized ideas · Run setup to generate from your data`}
          {isLive && (
            <span style={{ marginLeft: 8, color: '#10b981', fontSize: 11, background: 'rgba(16,185,129,.1)', padding: '1px 6px', borderRadius: 99 }}>
              🟢 Live
            </span>
          )}
        </p>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {ideas.map((idea, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{
              background: '#0f1629',
              border: '1px solid #1c2a47',
              borderRadius: 14,
              padding: 22,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#a5b4fc', marginBottom: 8 }}>
                  ⚡ Idea #{i + 1}
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.3px', lineHeight: 1.45, marginBottom: 10 }}>
                  {idea.hook}
                </div>
              </div>
              <div style={{
                flexShrink: 0,
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: `conic-gradient(${idea.color} ${idea.score}%, #1c2a47 0)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 4,
                  borderRadius: '50%',
                  background: '#0f1629',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 900,
                  color: idea.color,
                }}>
                  {idea.score}
                </div>
              </div>
            </div>

            <div style={{
              fontSize: 12.5,
              color: '#94a3b8',
              lineHeight: 1.6,
              padding: 12,
              background: 'rgba(255,255,255,.03)',
              borderRadius: 8,
              border: '1px solid #1c2a47',
              marginBottom: 14,
            }}>
              🎯 {idea.why}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 16 }}>
              {idea.tags.map((tag) => (
                <span key={tag} style={{
                  fontSize: 11.5,
                  fontWeight: 600,
                  padding: '5px 10px',
                  borderRadius: 99,
                  background: '#131d35',
                  border: '1px solid #1c2a47',
                  color: '#94a3b8',
                }}>
                  {tag}
                </span>
              ))}
            </div>

            <button style={{
              padding: '10px 20px',
              background: `linear-gradient(135deg, ${idea.color}, #8b5cf6)`,
              color: '#fff',
              fontSize: 13,
              fontWeight: 700,
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              boxShadow: `0 4px 16px ${idea.color}44`,
            }}>
              ⚡ Use This Idea
            </button>
          </motion.div>
        ))}
      </div>
    </>
  )
}
