import { unstable_cache } from 'next/cache'
import { draftMode } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { CMS_TAGS } from '@/lib/revalidate'
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from '@/lib/site-settings'
import {
  FALLBACK_PROGRAMS,
  FALLBACK_TEAM,
  FALLBACK_TESTIMONIALS,
  type ProgramSummary,
  type TeamMemberItem,
  type TestimonialItem,
} from '@/lib/fallback-content'

export type { ProgramSummary, TeamMemberItem, TestimonialItem } from '@/lib/fallback-content'

export { DEFAULT_SITE_SETTINGS, formatNigerianPhone, type SiteSettings } from '@/lib/site-settings'

/**
 * Read-side of the CMS for the public site. Every getter is cached with a tag
 * that Payload's save hooks invalidate, and falls back to the content the site
 * shipped with when the database is empty or unreachable, so pages never break.
 */

const HOUR = 60 * 60

const text = (value: unknown, fallback: string) =>
  typeof value === 'string' && value.trim() ? value.trim() : fallback

export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const payload = await getPayloadClient()
    if (!payload) return DEFAULT_SITE_SETTINGS
    try {
      const s: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
      const d = DEFAULT_SITE_SETTINGS
      const values = Array.isArray(s?.coreValues)
        ? s.coreValues.map((v: any) => v?.value).filter(Boolean)
        : []
      return {
        foundationName: text(s?.foundationName, d.foundationName),
        cacRegistration: text(s?.cacRegistration, d.cacRegistration),
        officialEmail: text(s?.officialEmail, d.officialEmail),
        secondaryEmail: text(s?.secondaryEmail, d.secondaryEmail),
        officialPhone: text(s?.officialPhone, d.officialPhone),
        abujaAddress: text(s?.abujaAddress, d.abujaAddress),
        portHarcourtAddress: text(s?.portHarcourtAddress, d.portHarcourtAddress),
        mission: text(s?.mission, d.mission),
        vision: text(s?.vision, d.vision),
        coreValues: values.length ? values : d.coreValues,
        bankName: text(s?.bankName, d.bankName),
        accountName: text(s?.accountName, d.accountName),
        accountNumber: text(s?.accountNumber, d.accountNumber),
        donationInstructions: text(s?.donationInstructions, d.donationInstructions),
        social: {
          facebook: text(s?.facebookUrl, d.social.facebook ?? '') || undefined,
          twitter: text(s?.twitterUrl, d.social.twitter ?? '') || undefined,
          instagram: text(s?.instagramUrl, d.social.instagram ?? '') || undefined,
          linkedin: text(s?.linkedinUrl, d.social.linkedin ?? '') || undefined,
          youtube: text(s?.youtubeUrl, d.social.youtube ?? '') || undefined,
        },
      }
    } catch (err) {
      console.warn('[cms] site settings unavailable, using defaults:', err)
      return DEFAULT_SITE_SETTINGS
    }
  },
  ['cms-site-settings'],
  { tags: [CMS_TAGS.settings], revalidate: HOUR }
)

// ─── Collections ────────────────────────────────────────────────────────────

/** Public URL of an upload field value (populated at depth >= 1). */
export function mediaUrl(media: unknown): string | undefined {
  if (!media || typeof media !== 'object') return undefined
  const m = media as { cloudinaryUrl?: string | null; url?: string | null }
  return m.cloudinaryUrl || m.url || undefined
}

/**
 * Runs `load` uncached with drafts when an editor is previewing (Next.js draft
 * mode), otherwise through the tagged cache with published content only.
 */
function cmsReader<T>(
  key: string,
  tag: string,
  load: (draft: boolean) => Promise<T>
): () => Promise<T> {
  const cached = unstable_cache(() => load(false), [key], { tags: [tag], revalidate: HOUR })
  return async () => {
    let previewing = false
    try {
      previewing = (await draftMode()).isEnabled
    } catch {
      // Outside a request (build scripts): published content only.
    }
    return previewing ? load(true) : cached()
  }
}

export const getPrograms = cmsReader('cms-programs', CMS_TAGS.programs, async (draft) => {
  const payload = await getPayloadClient()
  if (!payload) return FALLBACK_PROGRAMS
  try {
    const { docs } = await payload.find({
      collection: 'programs',
      where: { status: { not_equals: 'archived' } },
      sort: ['sortOrder', 'createdAt'],
      depth: 1,
      limit: 50,
      draft,
      overrideAccess: draft,
    })
    if (!docs.length) return FALLBACK_PROGRAMS
    const fallbackBySlug = new Map(FALLBACK_PROGRAMS.map((p) => [p.slug, p]))
    return docs.map((doc): ProgramSummary => {
      const fallback = fallbackBySlug.get(doc.slug)
      const highlights = (doc.highlights ?? []).map((h) => h.text).filter(Boolean)
      return {
        slug: doc.slug,
        title: doc.title,
        thematicPillar: doc.thematicPillar,
        pillarLabel: text(doc.pillarLabel, fallback?.pillarLabel ?? 'Programme'),
        summary: doc.summary,
        image: mediaUrl(doc.heroImage) ?? fallback?.image ?? '/images/programs/computer-lab.jpg',
        highlights: highlights.length ? highlights : (fallback?.highlights ?? []),
        status: doc.status ?? 'active',
        partner: doc.partner ?? undefined,
      }
    })
  } catch (err) {
    console.warn('[cms] programs unavailable, using defaults:', err)
    return FALLBACK_PROGRAMS
  }
})

export async function getProgramBySlug(slug: string) {
  const payload = await getPayloadClient()
  if (!payload) return null
  let draft = false
  try {
    draft = (await draftMode()).isEnabled
  } catch {}
  try {
    const { docs } = await payload.find({
      collection: 'programs',
      where: { slug: { equals: slug } },
      depth: 1,
      limit: 1,
      draft,
      overrideAccess: draft,
    })
    return docs[0] ?? null
  } catch (err) {
    console.warn(`[cms] program "${slug}" unavailable:`, err)
    return null
  }
}

export const getHomeTestimonials = cmsReader('cms-testimonials', CMS_TAGS.testimonials, async () => {
  const payload = await getPayloadClient()
  if (!payload) return FALLBACK_TESTIMONIALS
  try {
    const { docs } = await payload.find({
      collection: 'testimonials',
      where: { featuredOnHome: { equals: true } },
      sort: ['sortOrder', 'createdAt'],
      depth: 1,
      limit: 20,
    })
    if (!docs.length) return FALLBACK_TESTIMONIALS
    return docs.map(
      (doc): TestimonialItem => ({
        personName: doc.personName,
        roleOrProgram: doc.roleOrProgram,
        programLabel: text(doc.programLabel, 'Beneficiary'),
        quote: doc.quote,
        photo: mediaUrl(doc.photo),
        headline: doc.headline ?? undefined,
        isFeaturedStory: Boolean(doc.isFeaturedStory),
      })
    )
  } catch (err) {
    console.warn('[cms] testimonials unavailable, using defaults:', err)
    return FALLBACK_TESTIMONIALS
  }
})

export const getTeamMembers = cmsReader('cms-team', CMS_TAGS.team, async () => {
  const payload = await getPayloadClient()
  if (!payload) return FALLBACK_TEAM
  try {
    const { docs } = await payload.find({
      collection: 'team-members',
      where: { visible: { equals: true } },
      sort: ['sortOrder', 'createdAt'],
      depth: 1,
      limit: 50,
    })
    if (!docs.length) return FALLBACK_TEAM
    return docs.map(
      (doc): TeamMemberItem => ({
        name: doc.name,
        role: doc.role,
        bio: doc.bio ?? '',
        photo: mediaUrl(doc.photo),
        email: doc.email ?? undefined,
        location: doc.location ?? undefined,
      })
    )
  } catch (err) {
    console.warn('[cms] team unavailable, using defaults:', err)
    return FALLBACK_TEAM
  }
})

const EVENT_CATEGORY_LABELS: Record<string, string> = {
  health: 'Health Campaign & Immunization',
  advocacy: 'Public Health Policy & Advocacy',
  relief: 'Humanitarian Relief & IDP Outreach',
  skills: 'Skills Camp & Bootcamps',
  outreach: 'Community Outreaches',
}

export type EventDetail = {
  title: string
  subtitle: string
  category: string
  date: string
  location: string
  image: string
  secondaryImage?: string
  badgeText: string
  lead: string
  collaborators: string[]
  keyActivities: string[]
  narrative: string[]
}

/** An event published in the CMS, shaped for the event detail page (drafts in preview). */
export async function getEventDetail(slug: string): Promise<EventDetail | null> {
  const payload = await getPayloadClient()
  if (!payload) return null
  let draft = false
  try {
    draft = (await draftMode()).isEnabled
  } catch {}
  try {
    const { docs } = await payload.find({
      collection: 'events',
      where: { slug: { equals: slug } },
      depth: 1,
      limit: 1,
      draft,
      overrideAccess: draft,
    })
    const doc = docs[0]
    if (!doc) return null
    const gallery = (doc.gallery ?? []).map((g) => mediaUrl(g.image)).filter(Boolean) as string[]
    return {
      title: doc.title,
      subtitle: text(doc.subtitle, doc.location),
      category: EVENT_CATEGORY_LABELS[doc.category] ?? 'Community Outreaches',
      date: doc.eventDate
        ? new Date(doc.eventDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
        : 'Upcoming',
      location: doc.location,
      image: mediaUrl(doc.coverImage) ?? gallery[0] ?? '/images/events/impa-banner.jpg',
      secondaryImage: gallery.find((url) => url !== mediaUrl(doc.coverImage)),
      badgeText: text(doc.badgeText, 'Foundation Event'),
      lead: doc.summary,
      narrative: (doc.body ?? '')
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      keyActivities: (doc.keyActivities ?? []).map((a) => a.text).filter(Boolean),
      collaborators: (doc.collaborators ?? []).map((c) => c.name).filter(Boolean),
    }
  } catch (err) {
    console.warn(`[cms] event "${slug}" unavailable:`, err)
    return null
  }
}

// ─── Blog ───────────────────────────────────────────────────────────────────

export const POST_CATEGORY_LABELS: Record<string, string> = {
  'impact-stories': 'Field Stories & Impact',
  press: 'Press Releases & News',
  graduations: 'Cohort Graduations',
  outreaches: 'Community Outreaches',
}

export type PostSummary = {
  id: number
  slug: string
  title: string
  excerpt: string
  category: string
  categoryLabel: string
  publishedAt?: string
  image?: string
}

export const getPublishedPosts = cmsReader('cms-posts', CMS_TAGS.posts, async (draft) => {
  const payload = await getPayloadClient()
  if (!payload) return [] as PostSummary[]
  try {
    const { docs } = await payload.find({
      collection: 'posts',
      sort: '-publishedAt',
      depth: 1,
      limit: 100,
      draft,
      overrideAccess: draft,
      ...(draft ? {} : { where: { _status: { equals: 'published' } } }),
    })
    return docs.map(
      (doc): PostSummary => ({
        id: doc.id,
        slug: doc.slug,
        title: doc.title,
        excerpt: doc.excerpt,
        category: doc.category,
        categoryLabel: POST_CATEGORY_LABELS[doc.category] ?? 'News',
        publishedAt: doc.publishedAt ?? undefined,
        image: mediaUrl(doc.coverImage),
      })
    )
  } catch (err) {
    console.warn('[cms] posts unavailable:', err)
    return [] as PostSummary[]
  }
})

/** One article with its approved comments; drafts only in preview. */
export async function getPostWithComments(slug: string) {
  const payload = await getPayloadClient()
  if (!payload) return null
  let draft = false
  try {
    draft = (await draftMode()).isEnabled
  } catch {}
  try {
    const { docs } = await payload.find({
      collection: 'posts',
      where: draft ? { slug: { equals: slug } } : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
      depth: 2,
      limit: 1,
      draft,
      overrideAccess: draft,
    })
    const post = docs[0]
    if (!post) return null
    const { docs: comments } = await payload.find({
      collection: 'comments',
      where: {
        and: [
          { status: { equals: 'approved' } },
          { 'relatedTo.relationTo': { equals: 'posts' } },
          { 'relatedTo.value': { equals: post.id } },
        ],
      },
      sort: 'createdAt',
      depth: 0,
      limit: 200,
      overrideAccess: false,
    })
    return {
      post,
      image: mediaUrl(post.coverImage),
      categoryLabel: POST_CATEGORY_LABELS[post.category] ?? 'News',
      authorName:
        post.author && typeof post.author === 'object' ? (post.author as { name?: string | null }).name || undefined : undefined,
      comments: comments.map((c) => ({
        id: c.id,
        authorName: c.authorName,
        content: c.content,
        adminResponse: c.adminResponse ?? undefined,
        createdAt: c.createdAt,
      })),
    }
  } catch (err) {
    console.warn(`[cms] post "${slug}" unavailable:`, err)
    return null
  }
}
