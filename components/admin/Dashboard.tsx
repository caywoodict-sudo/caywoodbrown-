import Link from 'next/link'
import type { ServerProps } from 'payload'
import {
  ArrowUpRight,
  CalendarDays,
  FileText,
  GraduationCap,
  HandHeart,
  ImagePlus,
  Inbox,
  MessageSquare,
  PenLine,
  Printer,
  Settings,
  Sheet,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

type Stat = { label: string; count: number; href: string; hint: string; icon: LucideIcon; urgent?: boolean }
type Action = { label: string; href: string; icon: LucideIcon; external?: boolean }
type Activity = { title: string; meta: string; href: string; at: string; icon: LucideIcon; tone: 'green' | 'gold' | 'flame' }

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrator',
  editor: 'Content Editor',
  coordinator: 'Volunteer Coordinator',
}

const FORM_LABELS: Record<string, string> = {
  volunteer: 'Volunteer inquiry',
  enrollment: 'Cohort enrolment',
  partner: 'Partnership inquiry',
  contact: 'Contact form',
}

function timeAgo(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60) return 'just now'
  const units: [number, string][] = [
    [60 * 60 * 24 * 365, 'y'],
    [60 * 60 * 24 * 30, 'mo'],
    [60 * 60 * 24 * 7, 'w'],
    [60 * 60 * 24, 'd'],
    [60 * 60, 'h'],
    [60, 'm'],
  ]
  for (const [size, unit] of units) if (s >= size) return `${Math.floor(s / size)}${unit} ago`
  return 'just now'
}

function greeting() {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Africa/Lagos' }).format(new Date()))
  return hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
}

/** Overview shown above the section cards on the admin home page. */
export async function Dashboard({ payload, user }: ServerProps) {
  const role = (user as { role?: string } | undefined)?.role ?? ''
  const name = (user as { name?: string } | undefined)?.name?.split(' ')[0] ?? 'there'
  const handlesInbox = role === 'admin' || role === 'coordinator'
  const editsContent = role === 'admin' || role === 'editor'

  type Slug = Parameters<typeof payload.count>[0]['collection']
  const count = async (collection: Slug, where?: any) => {
    try {
      return (await payload.count({ collection, where, overrideAccess: true })).totalDocs
    } catch {
      return 0
    }
  }
  const latest = async (collection: Slug, sort = '-createdAt', limit = 5) => {
    try {
      return (await payload.find({ collection, sort, limit, depth: 0, overrideAccess: true })).docs as any[]
    } catch {
      return []
    }
  }

  const stats: Stat[] = []
  const actions: Action[] = []
  const activity: Activity[] = []

  if (handlesInbox) {
    const [newVolunteers, newMessages, pendingComments, volunteers, submissions, comments] = await Promise.all([
      count('volunteers', { status: { equals: 'pending' } }),
      count('submissions', { status: { equals: 'new' } }),
      count('comments', { status: { equals: 'pending' } }),
      latest('volunteers'),
      latest('submissions'),
      latest('comments'),
    ])
    stats.push(
      {
        label: 'Volunteer applications',
        count: newVolunteers,
        href: '/admin/collections/volunteers?where[status][equals]=pending',
        hint: 'Waiting for review',
        icon: HandHeart,
        urgent: newVolunteers > 0,
      },
      {
        label: 'Messages & inquiries',
        count: newMessages,
        href: '/admin/collections/submissions?where[status][equals]=new',
        hint: 'New from the website forms',
        icon: Inbox,
        urgent: newMessages > 0,
      },
      {
        label: 'Comments',
        count: pendingComments,
        href: '/admin/collections/comments?where[status][equals]=pending',
        hint: 'Hidden until approved',
        icon: MessageSquare,
        urgent: pendingComments > 0,
      }
    )
    actions.push(
      { label: 'Review volunteers', href: '/admin/collections/volunteers?where[status][equals]=pending', icon: HandHeart },
      { label: 'Download volunteer CSV', href: '/api/site/volunteers/export', icon: Sheet, external: true },
      { label: 'Printable register', href: '/volunteer/responses', icon: Printer, external: true }
    )
    for (const v of volunteers)
      activity.push({
        title: v.fullName || 'Volunteer application',
        meta: `Volunteer application${v.volunteerId ? ` · ${v.volunteerId}` : ''}`,
        href: `/admin/collections/volunteers/${v.id}`,
        at: v.createdAt,
        icon: HandHeart,
        tone: 'green',
      })
    for (const s of submissions)
      activity.push({
        title: s.fullName || 'Website message',
        meta: FORM_LABELS[s.formType] ?? 'Website message',
        href: `/admin/collections/submissions/${s.id}`,
        at: s.createdAt,
        icon: Inbox,
        tone: 'gold',
      })
    for (const c of comments)
      activity.push({
        title: c.authorName || 'Comment',
        meta: c.status === 'pending' ? 'Comment awaiting approval' : 'Comment',
        href: `/admin/collections/comments/${c.id}`,
        at: c.createdAt,
        icon: MessageSquare,
        tone: 'flame',
      })
  }

  if (editsContent) {
    const [drafts, events, programs, posts, recentPosts, recentEvents] = await Promise.all([
      count('posts', { _status: { equals: 'draft' } }),
      count('events'),
      count('programs'),
      count('posts', { _status: { equals: 'published' } }),
      latest('posts', '-updatedAt', 4),
      latest('events', '-updatedAt', 4),
    ])
    stats.push(
      { label: 'Published articles', count: posts, href: '/admin/collections/posts', hint: `${drafts} draft${drafts === 1 ? '' : 's'} in progress`, icon: FileText },
      { label: 'Events & outreaches', count: events, href: '/admin/collections/events', hint: 'Shown on /events', icon: CalendarDays },
      { label: 'Programmes', count: programs, href: '/admin/collections/programs', hint: 'Shown on /programs', icon: GraduationCap }
    )
    actions.unshift(
      { label: 'Write a blog post', href: '/admin/collections/posts/create', icon: PenLine },
      { label: 'Add an event', href: '/admin/collections/events/create', icon: CalendarDays },
      { label: 'Upload images', href: '/admin/collections/media/create', icon: ImagePlus },
      { label: 'Site settings', href: '/admin/globals/site-settings', icon: Settings }
    )
    for (const p of recentPosts)
      activity.push({
        title: p.title || 'Untitled article',
        meta: p._status === 'published' ? 'Article updated' : 'Draft article edited',
        href: `/admin/collections/posts/${p.id}`,
        at: p.updatedAt,
        icon: FileText,
        tone: 'green',
      })
    for (const e of recentEvents)
      activity.push({
        title: e.title || 'Event',
        meta: 'Event updated',
        href: `/admin/collections/events/${e.id}`,
        at: e.updatedAt,
        icon: CalendarDays,
        tone: 'gold',
      })
  }

  const feed = activity
    .filter((a) => a.at)
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 7)
  const waiting = stats.filter((s) => s.urgent).reduce((n, s) => n + s.count, 0)
  const today = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Lagos' }).format(new Date())

  return (
    <section className="cbf-dash">
      <header className="cbf-hero">
        <div className="cbf-hero__glow" aria-hidden />
        <div className="cbf-hero__text">
          <p className="cbf-hero__kicker">
            <Sparkles size={14} aria-hidden /> {today}
          </p>
          <h1 className="cbf-hero__title">
            {greeting()}, <span>{name}</span>
          </h1>
          <p className="cbf-hero__lede">
            {waiting > 0
              ? `${waiting} item${waiting === 1 ? ' needs' : 's need'} your attention today.`
              : handlesInbox
                ? 'Your inbox is clear. Nothing is waiting for review.'
                : 'Everything is up to date. Ready to share something new?'}
          </p>
        </div>
        <div className="cbf-hero__side">
          <span className="cbf-pill">{ROLE_LABELS[role] ?? 'Staff'}</span>
          <a className="cbf-hero__link" href="/" target="_blank" rel="noreferrer">
            View website <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </header>

      <div className="cbf-stats">
        {stats.map(({ icon: Icon, ...s }) => (
          <Link key={s.label} href={s.href} className={`cbf-stat${s.urgent ? ' cbf-stat--urgent' : ''}`}>
            <span className="cbf-stat__icon">
              <Icon size={18} aria-hidden />
            </span>
            <span className="cbf-stat__count">{s.count}</span>
            <span className="cbf-stat__label">{s.label}</span>
            <span className="cbf-stat__hint">
              {s.urgent && <i className="cbf-dot" aria-hidden />}
              {s.hint}
            </span>
          </Link>
        ))}
      </div>

      <div className="cbf-grid">
        <div className="cbf-panel">
          <div className="cbf-panel__head">
            <h2>Quick actions</h2>
          </div>
          <div className="cbf-actions">
            {actions.map(({ icon: Icon, ...a }) =>
              a.external ? (
                <a key={a.label} href={a.href} target="_blank" rel="noreferrer" className="cbf-action">
                  <span className="cbf-action__icon">
                    <Icon size={18} aria-hidden />
                  </span>
                  {a.label}
                  <ArrowUpRight size={14} className="cbf-action__arrow" aria-hidden />
                </a>
              ) : (
                <Link key={a.label} href={a.href} className="cbf-action">
                  <span className="cbf-action__icon">
                    <Icon size={18} aria-hidden />
                  </span>
                  {a.label}
                </Link>
              )
            )}
          </div>
        </div>

        <div className="cbf-panel">
          <div className="cbf-panel__head">
            <h2>Recent activity</h2>
          </div>
          {feed.length ? (
            <ul className="cbf-feed">
              {feed.map(({ icon: Icon, ...a }) => (
                <li key={a.href + a.at}>
                  <Link href={a.href} className="cbf-feed__item">
                    <span className={`cbf-feed__icon cbf-tone-${a.tone}`}>
                      <Icon size={15} aria-hidden />
                    </span>
                    <span className="cbf-feed__body">
                      <strong>{a.title}</strong>
                      <span>{a.meta}</span>
                    </span>
                    <time dateTime={a.at}>{timeAgo(a.at)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="cbf-empty">No activity yet. New applications, messages and edits will appear here.</p>
          )}
        </div>
      </div>

      <h2 className="cbf-section-title">All sections</h2>
    </section>
  )
}
