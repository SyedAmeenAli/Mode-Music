export type MembershipTier = 'guest' | 'free' | 'member' | 'annual';

export interface MembershipStatus {
  tier: MembershipTier;
  state: 'active' | 'expired' | 'cancelled';
  validUntil?: string; // ISO date
}
