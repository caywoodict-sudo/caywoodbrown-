import type { FieldHook, Where } from 'payload'

/** "Girl Child Advocacy & STEM" -> "girl-child-advocacy-stem" */
export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

/** Fills an empty slug from another field (usually the title) and keeps slugs URL-safe. */
export const formatSlug =
  (fallbackField: string): FieldHook =>
  ({ value, data, originalDoc }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value)
    const source = data?.[fallbackField] ?? originalDoc?.[fallbackField]
    return typeof source === 'string' ? slugify(source) : value
  }

/**
 * Public visibility for collections with drafts: published documents, plus
 * documents created before drafts were switched on (no _status yet).
 */
export const publishedOnly: Where = {
  or: [{ _status: { equals: 'published' } }, { _status: { exists: false } }],
}

/** Access: signed-in staff see drafts; the public only sees published content. */
export const publishedOrStaff = ({ req: { user } }: { req: { user?: unknown } }) =>
  user ? true : publishedOnly

export const isStaff = ({ req: { user } }: { req: { user?: unknown } }) => Boolean(user)

export const isAdmin = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin'

/** Admins and editors manage public content; coordinators don't. */
export const isContentEditor = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin' || user?.role === 'editor'

/** Admins and coordinators handle volunteers and inquiries; editors don't. */
export const isCoordinator = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin' || user?.role === 'coordinator'
