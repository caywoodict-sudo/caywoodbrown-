import Link from 'next/link'
import type { ServerProps } from 'payload'

type Card = { label: string; count: number; href: string; hint: string; urgent?: boolean }

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrator',
  editor: 'Content Editor',
  coordinator: 'Volunteer Coordinator',
}

/** Overview shown above the collection list on the admin home page. */
export async function Dashboard({ payload, user }: ServerProps) {
  const role = (user as { role?: string } | undefined)?.role ?? ''
  const name = (user as { name?: string } | undefined)?.name?.split(' ')[0] ?? 'there'
  const handlesInbox = role === 'admin' || role === 'coordinator'
  const editsContent = role === 'admin' || role === 'editor'

  const count = async (collection: Parameters<typeof payload.count>[0]['collection'], where?: any) => {
    try {
      return (await payload.count({ collection, where, overrideAccess: true })).totalDocs
    } catch {
      return 0
    }
  }

  const cards: Card[] = []
  if (handlesInbox) {
    const [newVolunteers, newMessages, pendingComments] = await Promise.all([
      count('volunteers', { status: { equals: 'pending' } }),
      count('submissions', { status: { equals: 'new' } }),
      count('comments', { status: { equals: 'pending' } }),
    ])
    cards.push(
      {
        label: 'Volunteer applications to review',
        count: newVolunteers,
        href: '/admin/collections/volunteers?where[status][equals]=pending',
        hint: 'Pending review',
        urgent: newVolunteers > 0,
      },
      {
        label: 'New messages & inquiries',
        count: newMessages,
        href: '/admin/collections/submissions?where[status][equals]=new',
        hint: 'Contact, partner and enrolment forms',
        urgent: newMessages > 0,
      },
      {
        label: 'Comments awaiting approval',
        count: pendingComments,
        href: '/admin/collections/comments?where[status][equals]=pending',
        hint: 'Hidden until approved',
        urgent: pendingComments > 0,
      }
    )
  }
  if (editsContent) {
    const [drafts, events, programs] = await Promise.all([
      count('posts', { _status: { equals: 'draft' } }),
      count('events'),
      count('programs'),
    ])
    cards.push(
      { label: 'Draft articles', count: drafts, href: '/admin/collections/posts?where[_status][equals]=draft', hint: 'Not yet published' },
      { label: 'Events & outreaches', count: events, href: '/admin/collections/events', hint: 'Shown on /events' },
      { label: 'Programmes', count: programs, href: '/admin/collections/programs', hint: 'Shown on /programs' }
    )
  }

  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{ margin: '0 0 4px', fontSize: 26 }}>Welcome, {name}</h2>
      <p style={{ margin: '0 0 20px', opacity: 0.7 }}>
        Signed in as {ROLE_LABELS[role] ?? 'staff'}.{' '}
        <a href="/" target="_blank" rel="noreferrer">
          View the website ↗
        </a>
      </p>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            style={{
              display: 'block',
              padding: '18px 20px',
              borderRadius: 12,
              textDecoration: 'none',
              color: 'inherit',
              border: `1px solid ${card.urgent ? '#df6827' : 'var(--theme-elevation-150)'}`,
              background: card.urgent ? 'rgba(223,104,39,0.08)' : 'var(--theme-elevation-50)',
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.1, color: card.urgent ? '#df6827' : undefined }}>
              {card.count}
            </div>
            <div style={{ fontWeight: 600, marginTop: 6 }}>{card.label}</div>
            <div style={{ fontSize: 12, opacity: 0.6, marginTop: 2 }}>{card.hint}</div>
          </Link>
        ))}
      </div>
      {editsContent && (
        <p style={{ marginTop: 20, fontSize: 13, opacity: 0.7 }}>
          Tip: contact details, bank account and social links for the whole site live in{' '}
          <Link href="/admin/globals/site-settings">Settings → Site &amp; Organization Settings</Link>.
        </p>
      )}
    </section>
  )
}
