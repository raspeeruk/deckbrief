export type UserTier = 'demo' | 'trial' | 'trial_expired' | 'pro'

interface Profile {
  trial_ends_at: string
  subscription_status: string
}

export function getUserTier(profile: Profile | null): UserTier {
  if (!profile) return 'demo'
  return 'trial'
}

export function canExportPdf(tier: UserTier): boolean {
  return tier !== 'demo'
}

export function shouldWatermark(tier: UserTier): boolean {
  return tier === 'trial_expired'
}

export function canExportPptx(tier: UserTier): boolean {
  return tier === 'pro'
}

export function canUseBranding(tier: UserTier): boolean {
  return tier === 'pro'
}

export function getTrialDaysLeft(profile: Profile | null): number {
  if (!profile) return 0
  return 0
}
