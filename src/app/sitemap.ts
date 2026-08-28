import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://deckbrief.com'
  const lastModified = new Date('2026-08-28')
  return [
    { url: base, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/contact`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/guides`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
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
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
