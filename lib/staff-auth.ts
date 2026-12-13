import type { getPayloadClient } from '@/lib/payload'

type PayloadClient = NonNullable<Awaited<ReturnType<typeof getPayloadClient>>>

/** Roles allowed to see volunteer records and inquiries. */
export const STAFF_ROLES = ['admin', 'coordinator']

/**
 * The signed-in CMS user (from the payload-token session cookie) if they hold a
 * staff role, otherwise null.
 */
export async function requireStaff(payload: PayloadClient, req: Request) {
  try {
    const { user } = await payload.auth({ headers: req.headers })
    if (user && STAFF_ROLES.includes((user as { role?: string }).role ?? '')) return user
  } catch {
    // invalid or expired token: treat as signed out
  }
  return null
}
