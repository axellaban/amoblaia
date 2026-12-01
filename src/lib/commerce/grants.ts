/**
 * The credit packs a person can still use: not revoked and not expired.
 * The balance (`amobla_account`) only counts these, so a list
 * shown next to it has to use the same rule: an expired pack with credits
 * left is no longer «disponible».
 */
export function liveGrants<G extends { revoked: boolean; expires_at: string | null }>(grants: G[], now = Date.now()): G[] {
  return grants.filter((g) => !g.revoked && (!g.expires_at || Date.parse(g.expires_at) > now));
}
