import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://deckbrief.com'
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/contact`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/guides`, changeFrequency: 'monthly', priority: 0.7 },
    ...[
      'board-report-template',
      'investor-update-email',
      'board-meeting-agenda',
      'startup-kpis',
      'fundraising-deck-guide',
      'series-a-readiness-guide',
      'financial-model-for-startups',
      'cap-table-for-board-meetings',
      'quarterly-board-report-template',
      'saas-metrics-dashboard',
      'mrr-growth-calculation',
      'investor-update-email-template',
      'board-meeting-minutes-template',
      'startup-financial-reporting',
      'runway-calculator',
      'burn-rate-analysis',
    ].map(slug => ({
      url: `${base}/guides/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
