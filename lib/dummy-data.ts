// ── Real data scraped from @webdevpraveen on 2026-05-10 ───────────────────

export const creatorScore = {
  score: 78,
  total: 100,
  grade: 'B+',
  subtitle: 'Based on your last 10 reels · last 45 days',
  metrics: [
    { label: 'Engagement Rate',      value: '12.8%',   pct: 95, color: 'green',  badge: 'Strong'  },
    { label: 'Posting Consistency',  value: '1.5×/wk', pct: 52, color: 'amber',  badge: 'Average' },
    { label: 'Content Variety',      value: '1 format', pct: 15, color: 'red',    badge: 'Weak'    },
    { label: 'Hook Quality',         value: '86/100',  pct: 86, color: 'indigo', badge: 'Strong'  },
    { label: 'Hashtag Strategy',     value: '58/100',  pct: 58, color: 'amber',  badge: 'Average' },
  ],
}

export const quickStats = [
  {
    icon: '📹',
    iconBg: 'rgba(99,102,241,.12)',
    value: 10,
    suffix: '',
    label: 'Total Reels',
    trend: '↑ 9 reels this month',
    trendType: 'up' as const,
  },
  {
    icon: '👁️',
    iconBg: 'rgba(16,185,129,.12)',
    value: 217.5,
    suffix: 'K',
    label: 'Avg Views / Reel',
    trend: '↑ 1 reel hit 1.5M views',
    trendType: 'up' as const,
  },
  {
    icon: '⏰',
    iconBg: 'rgba(245,158,11,.12)',
    value: null,
    staticText: 'Sat 3PM',
    suffix: '',
    label: 'Your Best Posting Time',
    trend: '1.5M views on Sat Apr 26',
    trendType: 'up' as const,
  },
  {
    icon: '💬',
    iconBg: 'rgba(6,182,212,.12)',
    value: 12.8,
    suffix: '%',
    label: 'Engagement Rate',
    trend: '↑ 4× above avg (3.2%)',
    trendType: 'up' as const,
  },
]

export const competitors = [
  {
    initials: 'NH',
    gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)',
    handle: '@nateherkai',
    followers: '—',
    followersRaw: 0,
    engRate: '—',
    topViews: '—',
    topViewsRaw: 0,
  },
  {
    initials: 'NI',
    gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
    handle: '@nicksarev',
    followers: '—',
    followersRaw: 0,
    engRate: '—',
    topViews: '—',
    topViewsRaw: 0,
  },
]

export const nextReelIdea = {
  viralScore: 91,
  hook: '"I turned one Claude Code prompt into a full business system — here\'s the exact setup"',
  why: '🎯 Your top 2 performing reels both used a personal achievement + specific number hook ("144 employees", "50K followers in 17 days"). Your audience is 4.2× more likely to comment when you combine story + social proof + a free offer. This format is your proven viral pattern.',
  tags: [
    { type: 'audio',  dot: '#8b5cf6', label: 'Trending: lo-fi beats (calm focus)' },
    { type: 'time',   dot: '#10b981', label: 'Post Sat 3PM' },
    { type: 'format', dot: '#06b6d4', label: 'Talking Head + Text Overlay' },
    { type: 'trend',  dot: '#f59e0b', label: '🔥 Claude Code is trending' },
  ],
}

export const trendingAudio = [
  {
    name: 'Aesthetic — Xilo',
    sub: '2.3M reels · ↑ 340% this week',
    badge: '🔥 Hot',
    badgeColor: '#8b5cf6',
    delays: [0, 0.1, 0.2, 0.15, 0.05, 0.25, 0.1],
  },
  {
    name: 'STAY — Justin Bieber',
    sub: '1.8M reels · ↑ 120% this week',
    badge: '📈 Rising',
    badgeColor: '#f59e0b',
    delays: [0.1, 0.2, 0.05, 0.15, 0.3, 0.0, 0.25],
  },
  {
    name: 'Calm Down — Rema',
    sub: '4.1M reels · Evergreen',
    badge: '♾️ Stable',
    badgeColor: '#06b6d4',
    delays: [0.2, 0.0, 0.15, 0.3, 0.05, 0.1, 0.25],
  },
  {
    name: 'original sound — mxmtoon',
    sub: '567K reels · ↑ 890% this week',
    badge: '🚀 Breakout',
    badgeColor: '#8b5cf6',
    delays: [0.05, 0.25, 0.1, 0.0, 0.2, 0.15, 0.3],
  },
]

export type ReelType = 'Educational' | 'Lifestyle' | 'Behind Scenes' | 'Story'

// ── 5 most recent reels from @webdevpraveen (scraped 2026-05-10) ──────────
export const recentReels = [
  {
    id: '3893371845881910643',
    emoji: '🎓',
    thumbGradient: 'linear-gradient(135deg,#1e1b4b,#312e81)',
    title: '"Everyone is talking about the same basic Claude tips — here are 3 features nobody shows you"',
    type: 'Educational' as ReelType,
    date: 'Yesterday',
    likes: '196',
    comments: '177',
    views: '4.2K',
    viewsRaw: 4168,
    perfPct: 3,
    perfColor: 'indigo',
    isBest: false,
    url: 'https://www.instagram.com/p/DYICRDcTFVz/',
  },
  {
    id: '3891183093393060316',
    emoji: '💬',
    thumbGradient: 'linear-gradient(135deg,#134e4a,#0f766e)',
    title: '"I just hired 144 employees. Paid nothing. They all live inside Claude."',
    type: 'Story' as ReelType,
    date: '4 days ago',
    likes: '1.5K',
    comments: '6.6K',
    views: '29.6K',
    viewsRaw: 29610,
    perfPct: 24,
    perfColor: 'green',
    isBest: false,
    url: 'https://www.instagram.com/p/DYAQmg1svHc/',
  },
  {
    id: '3889787871725332242',
    emoji: '🎓',
    thumbGradient: 'linear-gradient(135deg,#4c1d95,#6d28d9)',
    title: '"Don\'t implement AI until you read this — 500+ business owners, 5 countries, same mistakes"',
    type: 'Educational' as ReelType,
    date: '6 days ago',
    likes: '214',
    comments: '395',
    views: '5.7K',
    viewsRaw: 5665,
    perfPct: 5,
    perfColor: 'indigo',
    isBest: false,
    url: 'https://www.instagram.com/p/DX7TXXZz6cS/',
  },
  {
    id: '3887593820882295776',
    emoji: '🎓',
    thumbGradient: 'linear-gradient(135deg,#78350f,#b45309)',
    title: '"Meta has officially given Claude Code access to your ads — create campaigns in one prompt"',
    type: 'Educational' as ReelType,
    date: '1 week ago',
    likes: '3.1K',
    comments: '140',
    views: '60.0K',
    viewsRaw: 59963,
    perfPct: 49,
    perfColor: 'indigo',
    isBest: false,
    url: 'https://www.instagram.com/p/DXzgfuUsVvg/',
  },
  {
    id: '3885915356870483321',
    emoji: '💬',
    thumbGradient: 'linear-gradient(135deg,#14532d,#15803d)',
    title: '"I gained 50,000 followers in 17 days using Claude AI — no ads, no collabs, just 3 skills"',
    type: 'Story' as ReelType,
    date: '1 week ago',
    likes: '3.5K',
    comments: '10.5K',
    views: '122.7K',
    viewsRaw: 122744,
    perfPct: 100,
    perfColor: 'green',
    isBest: true,
    url: 'https://www.instagram.com/p/DXti225gB15/',
  },
]

export const dummyAnalysisResult = {
  analysedAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2h ago
  totalReels: 10,
  breakdowns: [
    {
      reelId: '3893371845881910643',
      url: 'https://www.instagram.com/p/DYICRDcTFVz/',
      views: 4168,
      likes: 196,
      comments: 177,
      transcript: 'Everyone is talking about the same basic Claude tips — here are 3 features nobody shows you. First, you can create system instructions that apply to all new chats, keeping your codebase styles matching perfectly. Second, you can run terminal commands right inside Claude Artifacts by enabling CLI integrations. And third, you can set custom rules in your project file to automate file reading. Share this with your dev team!',
      hook: 'Everyone is talking about the same basic Claude tips — here are 3 features nobody shows you',
      body: '1. Create persistent system instructions.\n2. Run terminal commands in artifacts via CLI.\n3. Setup custom project rule files.',
      cta: 'Share this with your dev team!',
      hookType: 'Educational',
      emotionalTrigger: 'Curiosity',
      engagementScore: 17.4
    },
    {
      reelId: '3885915356870483321',
      url: 'https://www.instagram.com/p/DXti225gB15/',
      views: 122744,
      likes: 3500,
      comments: 10500,
      transcript: 'Guys, Claude AI use karke maine bas 17 days me 50,000 followers gain kiye. Koi ads nahi run kiya, koi collab nahi kiya. Bas teen aisi skills hain jo agar aap sikh gaye na, to aap bhi is growth ko achieve kar sakte ho. Pehli skill hai prompt engineering for hooks. Dusri skill hai dynamic visual overlays. Aur tisri sabse important skill hai interactive comment lead magnets. Comment me "AI SKILLS" likho aur main aapko in teeno skills ka complete roadmap aur cheat sheet DM kar dunga abhi ke abhi!',
      hook: 'I gained 50,000 followers in 17 days using Claude AI — no ads, no collabs, just 3 skills',
      body: '1. Pehli skill: Prompt engineering for hooks.\n2. Dusri skill: Dynamic visual overlays.\n3. Tisri skill: Interactive comment lead magnets.',
      cta: 'Comment "AI SKILLS" for complete roadmap and cheat sheet!',
      hookType: 'Story opener',
      emotionalTrigger: 'Aspiration',
      engagementScore: 28.5
    },
    {
      reelId: '3887593820882295776',
      url: 'https://www.instagram.com/p/DXzgfuUsVvg/',
      views: 59963,
      likes: 3100,
      comments: 140,
      transcript: 'Meta has officially given Claude Code access to your ad manager. Ab aapko kisi digital marketer ko pay karne ki zarurat nahi hai. Bas ek prompt me aap complete campaigns run kar sakte ho. Direct visual creation, budget setting aur targeting sab automation me set ho jayega. Chalo screen pe dekhte hain. Sabse pehle ad configuration module open karo. Uske baad input details dalo. That is it, campaign is ready. Share karo apne business partners ke sath!',
      hook: 'Meta has officially given Claude Code access to your ads — create campaigns in one prompt',
      body: '1. Ad configuration ad demo.\n2. Input prompts and targeting options.\n3. Automated campaign setup live results.',
      cta: 'Share this with your business partners!',
      hookType: 'Bold claim',
      emotionalTrigger: 'Authority',
      engagementScore: 5.8
    },
    {
      reelId: '3891183093393060316',
      url: 'https://www.instagram.com/p/DYAQmg1svHc/',
      views: 29610,
      likes: 1500,
      comments: 6600,
      transcript: 'Maine abhi recently 144 new employees hire kiye hain aur guess what? Mujhe unhe ek rupee bhi salary nahi deni padti. Kyuki ye sab real log nahi hain, ye AI agents hain jo Claude ke andar reh rahe hain. Ye content writing, database management, lead generation aur calendar automation handling karte hain single command pe. Agar aapko bhi ye complete custom setup workspace chahiye, to abhi comment me "AGENT" likho aur workspace link aapke direct messages me bhej dunga!',
      hook: 'I just hired 144 employees. Paid nothing. They all live inside Claude.',
      body: '1. Explain AI agents concept.\n2. Show agent workflows for database, writing, and calendar.\n3. Live demo of task execution.',
      cta: 'Comment "AGENT" to get the workspace link in DM!',
      hookType: 'Shocking number',
      emotionalTrigger: 'Curiosity',
      engagementScore: 71.9
    }
  ],
  patterns: {
    topHookTypes: ['Story opener', 'Bold claim', 'Shocking number', 'Educational'],
    topCTAFormats: ['Comment keyword for direct message link', 'Share with friends/partners', 'Save this reel for later'],
    commonBodyStructure: 'Hook with strong numbers/proof → Screen walk-through of AI workspace / code → Value bullet points → Specific keyword call-to-action.',
    bestPerformingPattern: 'Hinglish narration + Screen recording of Claude Code + Comment automated trigger link',
    weaknesses: [
      'Irregular posting frequency (current average is 1.5 reels per week)',
      'Lack of storytelling hooks to connect emotionally with general audience',
      'Over-reliance on "Comment keyword" CTA format in lower-performing reels'
    ],
    recommendations: [
      'Scale up posting to 3-4 times a week to feed the algorithm.',
      'Blend educational screencasts with talking head videos for higher authority trust.',
      'Use fast-paced lo-fi beats behind tutorials to hold viewer retention.',
      'Introduce a contrarian hook style to disrupt typical feed scrolling.',
      'Create custom landing pages for comment-to-DM automated flows.'
    ],
    winningFormula: '[Personal/Business growth metrics] → [Step-by-step UI screen proof] → [Automated comment trigger for links]',
    avgEngagementByHookType: {
      'Story opener': 28.5,
      'Bold claim': 5.8,
      'Shocking number': 71.9,
      'Educational': 17.4
    }
  }
}

export const dummyCompetitorAnalysis = {
  analysedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  competitors: [
    {
      handle: '@nateherkai',
      totalReels: 8,
      breakdowns: [
        {
          reelId: 'nh1',
          url: 'https://www.instagram.com/reel/C7xY_91/',
          views: 450000,
          likes: 24000,
          comments: 890,
          transcript: 'I built an entire web application in 4 minutes using Cursor AI. No code written by hand. Let me show you how it works.',
          hook: 'I built a web app in 4 minutes using Cursor AI',
          body: 'Show cursor workspace, write prompt, generate index.html, preview site.',
          cta: 'Follow for daily AI build guides',
          hookType: 'Bold claim',
          emotionalTrigger: 'Curiosity',
          engagementScore: 5.9
        },
        {
          reelId: 'nh2',
          url: 'https://www.instagram.com/reel/C8aP_82/',
          views: 120000,
          likes: 8000,
          comments: 340,
          transcript: 'This new AI tool will replace Figma designers. Here is why you should start learning Claude UI generation today.',
          hook: 'This new AI tool will replace Figma designers',
          body: 'Show Figma design vs Claude Artifact page, editing design via chat.',
          cta: 'Link in bio for tool list',
          hookType: "Warning/Don't",
          emotionalTrigger: 'FOMO',
          engagementScore: 7.5
        }
      ],
      patterns: {
        topHookTypes: ['Bold claim', "Warning/Don't", 'Story opener'],
        topCTAFormats: ['Follow for daily guides', 'Link in bio'],
        commonBodyStructure: 'Rapid screencast showing a build setup or tool speedrun with clear English narration.',
        bestPerformingPattern: 'Tool speedrun + Figma comparison visuals + link in bio CTA',
        weaknesses: ['Low comment engagement because of no comment trigger automation'],
        recommendations: ['Integrate comment-to-DM tools like ManyChat'],
        winningFormula: '[Shocking speed/capability build] → [Rapid UI demo] → [Follow for daily tips]',
        avgEngagementByHookType: {
          'Bold claim': 5.9,
          "Warning/Don't": 7.5
        }
      }
    },
    {
      handle: '@nicksarev',
      totalReels: 10,
      breakdowns: [
        {
          reelId: 'ns1',
          url: 'https://www.instagram.com/reel/D9uV_22/',
          views: 890000,
          likes: 62000,
          comments: 24500,
          transcript: 'Stop writing code manually in 2026. If you are not using AI agent frameworks, you are falling behind. Comment CODE to get my agent starter pack.',
          hook: 'Stop writing code manually in 2026',
          body: 'Compare manual coding speed vs LangGraph/CrewAI agent execution speed.',
          cta: 'Comment CODE for agent pack',
          hookType: "Warning/Don't",
          emotionalTrigger: 'Fear of missing out',
          engagementScore: 15.2
        }
      ],
      patterns: {
        topHookTypes: ["Warning/Don't", 'Contrarian'],
        topCTAFormats: ['Comment keyword for DMs', 'Share this reel'],
        commonBodyStructure: 'Talking head presenting a contrarian industry take, followed by live terminal execution.',
        bestPerformingPattern: 'Talking head hook + terminal agent log visualizer + comment automation',
        weaknesses: ['Technical jargon is too high for casual tech builders'],
        recommendations: ['Simplify definitions of agent frameworks'],
        winningFormula: '[Contrarian statement warning] → [Terminal agent proof] → [Comment keyword DM trigger]',
        avgEngagementByHookType: {
          "Warning/Don't": 15.2
        }
      }
    }
  ]
}

export const dummyCalendar = {
  generatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  totalPosts: 5,
  posts: [
    {
      day: 1,
      date: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0],
      weekday: 'Mon',
      hookType: 'Bold claim',
      hook: 'Pura computer ab ek prompts se control ho sakta hai. Meet Claude Code!',
      body: '1. Claude Code install command run karo.\n2. Files read aur modify karne ka prompt do.\n3. Interactive build errors fix karte hue showcase karo.',
      cta: 'Comment "CLAUDE" aur main installation guide DM kar dunga!',
      topic: 'Claude Code Setup',
      whyItWorks: 'Highly trending tool, audience is looking for practical setup guides.',
      color: '#6366f1',
      emoji: '⚡'
    },
    {
      day: 2,
      date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      weekday: 'Tue',
      hookType: 'Story opener',
      hook: 'Maine bas ek simple agent likha jinhone kal raat mere liye 2,000 analytics rows parse kiye jab main so raha tha.',
      body: '1. Explain custom LangGraph agent setup in Hinglish.\n2. Show terminal logs running dynamically.\n3. Show final output sheets.',
      cta: 'Save this reel for your next weekend project!',
      topic: 'Personal AI Agent',
      whyItWorks: 'Uses story and personal proof to establish authority and retention.',
      color: '#10b981',
      emoji: '📖'
    },
    {
      day: 4,
      date: new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0],
      weekday: 'Thu',
      hookType: "Warning/Don't",
      hook: 'Mat likhna basic prompts next time agar aap professional coding kar rahe ho.',
      body: '1. Compare generic prompts vs system instructions prompts.\n2. Show dynamic code differences.\n3. Give 3 rules for developer prompts.',
      cta: 'Share this with your developer friends!',
      topic: 'Developer Prompting',
      whyItWorks: 'Negative hooks have 44% higher click-through rates in tech niche.',
      color: '#ef4444',
      emoji: '⚠️'
    },
    {
      day: 6,
      date: new Date(Date.now() + 86400000 * 6).toISOString().split('T')[0],
      weekday: 'Sat',
      hookType: 'Shocking number',
      hook: 'Cursor AI ne bas 2 prompt me meri portfolio website ready kar di joki normally 2 din leti!',
      body: '1. Open cursor editor.\n2. Input layout guidelines.\n3. Live preview and responsiveness check.',
      cta: 'Comment "PORTFOLIO" to get my template file!',
      topic: 'Rapid Site Build',
      whyItWorks: 'Demonstrates tangible high-value results in seconds.',
      color: '#f59e0b',
      emoji: '🔢'
    },
    {
      day: 7,
      date: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
      weekday: 'Sun',
      hookType: 'Question',
      hook: 'Kya aap abhi bhi low-level APIs seekh rahe ho jab agents sab manage kar sakte hain?',
      body: '1. Show visual workflow of LangChain.\n2. Explain why agent concepts are better to learn in 2026.\n3. Give list of 3 agent libraries.',
      cta: 'Follow for daily tech updates and tips!',
      topic: 'Future of Coding',
      whyItWorks: 'Provocative question stimulates discussion in the comments.',
      color: '#06b6d4',
      emoji: '❓'
    }
  ]
}

