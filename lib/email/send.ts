import type { Payload } from 'payload'
import type { Email } from './templates'

type Role = 'admin' | 'editor' | 'coordinator'

export const emailEnabled = () => Boolean(process.env.RESEND_API_KEY)

/** Email addresses of staff with any of the given roles; falls back to the site's official email. */
export async function staffRecipients(payload: Payload, roles: Role[]): Promise<string[]> {
  try {
    const { docs } = await payload.find({
      collection: 'users',
      where: { role: { in: roles } },
      depth: 0,
      limit: 50,
      overrideAccess: true,
      pagination: false,
    })
    const emails = docs.map((u: any) => u.email).filter((e: unknown): e is string => typeof e === 'string' && !e.endsWith('.test'))
    if (emails.length) return emails
  } catch {}
  try {
    const s: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    if (s?.officialEmail) return [s.officialEmail]
  } catch {}
  return []
}

/**
 * Sends a branded email without ever throwing: a failed email must not break a
 * form submission or an admin save. Without RESEND_API_KEY, Payload logs the
 * email to the console instead of sending it.
 */
export async function sendEmail(
  payload: Payload,
  to: string | string[] | undefined | null,
  email: Email,
  opts: { replyTo?: string | null } = {}
) {
  const list = (Array.isArray(to) ? to : [to]).filter((x): x is string => typeof x === 'string' && x.includes('@'))
  if (!list.length) return
  try {
    await payload.sendEmail({
      to: list,
      subject: email.subject,
      html: email.html,
      text: email.text,
      ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
    })
  } catch (err) {
    payload.logger.error({ err, msg: `[email] failed to send "${email.subject}"` })
  }
}

/** Runs email work after the response, so forms and saves stay fast. */
export function inBackground(task: () => Promise<unknown>) {
  setTimeout(() => {
    task().catch(() => {})
  }, 0)
}
