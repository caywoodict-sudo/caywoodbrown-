import type { CollectionConfig } from 'payload'
import { CMS_TAGS, revalidateCms } from '@/lib/revalidate'
import { commentEmails } from '@/lib/email/hooks'

// When a comment changes, refresh the article or event page it belongs to.
const revalidateComment = async ({ doc, req }: { doc: any; req: any }) => {
  if (req?.context?.disableRevalidate) return doc
  const rel = doc?.relatedTo
  const paths: string[] = []
  if (rel?.relationTo === 'posts' || rel?.relationTo === 'events') {
    try {
      const id = typeof rel.value === 'object' ? rel.value?.id : rel.value
      const parent: any = await req.payload.findByID({ collection: rel.relationTo, id, depth: 0, req })
      if (parent?.slug) paths.push(`/${rel.relationTo === 'posts' ? 'blog' : 'events'}/${parent.slug}`)
    } catch {}
  }
  revalidateCms([CMS_TAGS.comments], paths)
  return doc
}

export const Comments: CollectionConfig = {
  slug: 'comments',
  labels: {
    singular: 'User Comment',
    plural: 'User Comments & Moderation',
  },
  admin: {
    useAsTitle: 'authorName',
    group: 'Inbox',
    defaultColumns: ['authorName', 'status', 'relatedTo', 'createdAt'],
    description: 'Public comments wait here as Pending until a staff member approves them.',
  },
  hooks: {
    afterChange: [revalidateComment, commentEmails],
    afterDelete: [revalidateComment],
  },
  access: {
    // Staff see everything; the public only sees approved comments.
    read: ({ req: { user } }) => (user ? true : { status: { equals: 'approved' } }),
    // Visitors comment through the site's server action (validated, always
    // pending), not through this API.
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'authorName',
      type: 'text',
      required: true,
      label: 'Author Name',
    },
    {
      name: 'authorEmail',
      type: 'email',
      required: true,
      label: 'Author Email',
      access: {
        // Commenters' emails are private; only signed-in staff can read them.
        read: ({ req: { user } }) => Boolean(user),
      },
    },
    {
      name: 'content',
      type: 'textarea',
      required: true,
      label: 'Comment Text',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      required: true,
      options: [
        { label: 'Pending Moderation', value: 'pending' },
        { label: 'Approved (Visible Publicly)', value: 'approved' },
        { label: 'Spam / Hidden', value: 'spam' },
        { label: 'Trash', value: 'trash' },
      ],
      access: {
        // Visitors can't approve their own comment; new ones stay "pending".
        create: ({ req: { user } }) => Boolean(user),
        update: ({ req: { user } }) => Boolean(user),
      },
      admin: {
        position: 'sidebar',
      },
      label: 'Moderation Status',
    },
    {
      name: 'relatedTo',
      type: 'relationship',
      relationTo: ['posts', 'events', 'programs'],
      label: 'Associated Article, Event or Program',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'adminResponse',
      type: 'textarea',
      label: 'Official Foundation Response (Optional)',
      admin: {
        description: 'If filled, this response will display publicly beneath the user comment as an official CBF reply.',
      },
    },
  ],
}
