import { revalidatePath, revalidateTag } from 'next/cache'

/** Cache tags shared by the site's CMS reads (lib/cms.ts) and Payload's save hooks. */
export const CMS_TAGS = {
  settings: 'cms:site-settings',
  programs: 'cms:programs',
  testimonials: 'cms:testimonials',
  team: 'cms:team',
  posts: 'cms:posts',
  comments: 'cms:comments',
  events: 'cms:events',
} as const

export type CmsTag = (typeof CMS_TAGS)[keyof typeof CMS_TAGS]

/**
 * Mark cached CMS data stale after an edit in the admin. Payload hooks also run
 * outside a Next.js request (seed scripts, the Payload CLI), where these calls
 * throw, so failures are ignored there.
 */
export function revalidateCms(tags: CmsTag[], paths: string[] = []) {
  for (const tag of tags) {
    try {
      revalidateTag(tag, 'max')
    } catch {
      // not inside a Next.js request
    }
  }
  for (const path of paths) {
    try {
      revalidatePath(path)
    } catch {
      // not inside a Next.js request
    }
  }
}

/** afterChange/afterDelete hook factory for collections and globals. */
export function revalidateHook(tags: CmsTag[], paths: (doc: any) => string[] = () => []) {
  return ({ doc, req }: { doc: any; req?: { context?: Record<string, unknown> } }) => {
    if (!req?.context?.disableRevalidate) revalidateCms(tags, paths(doc))
    return doc
  }
}
