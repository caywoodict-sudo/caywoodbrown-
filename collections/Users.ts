import type { CollectionConfig } from 'payload'
import { welcomeUserEmail } from '@/lib/email/hooks'
import { passwordResetEmail } from '@/lib/email/templates'

const SITE = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://caywoodbrownfoundation.org').replace(/\/$/, '')

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'name',
    group: 'Settings',
    defaultColumns: ['name', 'email', 'role', 'createdAt'],
  },
  auth: {
    // Lock an account for 10 minutes after 5 wrong passwords.
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    forgotPassword: {
      generateEmailSubject: () => passwordResetEmail({ url: '' }).subject,
      generateEmailHTML: (args) =>
        passwordResetEmail({ name: (args?.user as any)?.name, url: `${SITE}/admin/reset/${args?.token}` }).html,
    },
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => user?.role === 'admin',
    // Admins can edit anyone; everyone else only their own account.
    update: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return { id: { equals: user.id } }
    },
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  hooks: {
    afterChange: [welcomeUserEmail],
    beforeChange: [
      async ({ data, operation, req }) => {
        // The very first account (Payload's create-first-user screen) must be an
        // admin, or nobody could ever add staff.
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Staff / Admin Name',
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      options: [
        { label: 'System Administrator (Full Access)', value: 'admin' },
        { label: 'Content Editor (website pages, news, events)', value: 'editor' },
        { label: 'Volunteer Coordinator (volunteers, inquiries, comments)', value: 'coordinator' },
      ],
      required: true,
      access: {
        update: ({ req: { user } }) => user?.role === 'admin',
      },
      label: 'Administrative Role',
    },
  ],
}
