// src/data/initialData.js
// Seed data for the Creator Strategy Dashboard

export const PLATFORMS = [
  'YouTube', 'TikTok', 'Instagram', 'Twitter/X',
  'LinkedIn', 'Podcast', 'Newsletter', 'Blog', 'Twitch', 'Other',
];

export const CATEGORIES = [
  'Content Format', 'Posting Cadence', 'SEO / Discoverability',
  'Audience Targeting', 'Monetisation', 'Collaboration', 'Platform Pivot', 'Other',
];

export const STATUSES = ['running', 'completed', 'paused', 'failed'];

/** @type {import('../hooks/useDashboard').Experiment[]} */
export const initialExperiments = [
  {
    id: 'exp-001',
    title: '30-Day TikTok Posting Schedule',
    hypothesis: 'Posting one short-form video daily for 30 days will accelerate follower acquisition through algorithmic amplification.',
    platform: 'TikTok',
    category: 'Posting Cadence',
    status: 'completed',
    startDate: '2024-01-05',
    endDate: '2024-02-04',
    result: 'Follower growth +320%. Average video reach 8.4k. 3 videos crossed 50k views. CPF (cost per follower) dropped 60% vs paid methods.',
    strategyId: 'strat-001',
    createdAt: '2024-01-04T10:00:00Z',
  },
  {
    id: 'exp-002',
    title: 'Long-Form YouTube Deep Dives (45–60 min)',
    hypothesis: 'Longer, research-heavy videos will attract a higher-intent audience and improve watch-time signals to the algorithm.',
    platform: 'YouTube',
    category: 'Content Format',
    status: 'completed',
    startDate: '2024-02-10',
    endDate: '2024-04-10',
    result: 'Avg watch time up 140%. Subscriber conversion rate +55%. Revenue per video up 2.3x. Trade-off: production time doubled.',
    strategyId: 'strat-002',
    createdAt: '2024-02-09T09:30:00Z',
  },
  {
    id: 'exp-003',
    title: 'Weekly Newsletter + Content Repurposing Loop',
    hypothesis: 'Sending a curated weekly newsletter linking to long-form content will drive cross-platform traffic and compound audience retention.',
    platform: 'Newsletter',
    category: 'Content Format',
    status: 'running',
    startDate: '2024-05-01',
    endDate: null,
    result: null,
    strategyId: 'strat-003',
    createdAt: '2024-04-30T08:00:00Z',
  },
  {
    id: 'exp-004',
    title: 'LinkedIn Thought Leadership — 5×/week',
    hypothesis: 'Consistent text-based LinkedIn posts sharing frameworks and opinions will build professional authority and B2B lead flow.',
    platform: 'LinkedIn',
    category: 'Posting Cadence',
    status: 'running',
    startDate: '2024-06-03',
    endDate: null,
    result: null,
    strategyId: 'strat-003',
    createdAt: '2024-06-02T11:00:00Z',
  },
  {
    id: 'exp-005',
    title: 'Collab Series: Guest Swap with Peer Creators',
    hypothesis: 'Featuring guest creators on the podcast and appearing on theirs will unlock warm audience introductions and accelerate growth.',
    platform: 'Podcast',
    category: 'Collaboration',
    status: 'paused',
    startDate: '2024-03-15',
    endDate: '2024-04-30',
    result: 'Three guests completed. Avg +14% new listener spike per episode but no sustained retention lift. Paused to refine guest selection criteria.',
    strategyId: 'strat-002',
    createdAt: '2024-03-14T14:00:00Z',
  },
  {
    id: 'exp-006',
    title: 'YouTube Shorts Funnel → Long-Form',
    hypothesis: 'Publishing Shorts as previews/teasers of long-form videos will create a discovery funnel that converts casual scrollers to subscribers.',
    platform: 'YouTube',
    category: 'Content Format',
    status: 'failed',
    startDate: '2024-04-15',
    endDate: '2024-05-15',
    result: 'Shorts reached 180k views but drove <0.3% click-through to long-form. Audience segment mismatch — Short viewers did not convert. Strategy abandoned.',
    strategyId: 'strat-002',
    createdAt: '2024-04-14T10:00:00Z',
  },
];

/** @type {import('../hooks/useDashboard').Strategy[]} */
export const initialStrategies = [
  {
    id: 'strat-001',
    title: 'Short-Form Video Growth Blitz',
    description: 'Prioritise volume and virality on short-form platforms to build top-of-funnel awareness and grow raw follower counts rapidly.',
    startDate: '2024-01-01',
    active: false,
    createdAt: '2023-12-28T09:00:00Z',
  },
  {
    id: 'strat-002',
    title: 'Deep Content + Platform Consolidation',
    description: 'Shift focus to YouTube as the primary platform with long-form, high-value content. Use podcast and collabs to extend reach.',
    startDate: '2024-02-10',
    active: false,
    createdAt: '2024-02-08T10:00:00Z',
  },
  {
    id: 'strat-003',
    title: 'Omnichannel Owned-Audience Loop',
    description: 'Build a newsletter as the owned channel hub. Drive traffic from social platforms into email, then back to long-form content. LinkedIn for B2B monetisation.',
    startDate: '2024-05-01',
    active: true,
    createdAt: '2024-04-28T12:00:00Z',
  },
];

/** Growth data keyed by month for the chart */
export const initialGrowthData = [
  { month: 'Jan', followers: 1200, engagement: 3.2, views: 18000 },
  { month: 'Feb', followers: 3840, engagement: 4.1, views: 52000 },
  { month: 'Mar', followers: 5100, engagement: 3.8, views: 61000 },
  { month: 'Apr', followers: 7200, engagement: 5.2, views: 89000 },
  { month: 'May', followers: 8900, engagement: 6.0, views: 112000 },
  { month: 'Jun', followers: 11400, engagement: 6.8, views: 148000 },
  { month: 'Jul', followers: 14200, engagement: 7.1, views: 187000 },
];
