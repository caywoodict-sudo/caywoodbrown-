import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { resendAdapter } from '@payloadcms/email-resend'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Programs } from './collections/Programs'
import { Events } from './collections/Events'
import { Posts } from './collections/Posts'
import { Comments } from './collections/Comments'
import { Testimonials } from './collections/Testimonials'
import { TeamMembers } from './collections/TeamMembers'
import { Submissions } from './collections/Submissions'
import { Volunteers } from './collections/Volunteers'
import { Media } from './collections/Media'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// The secret signs admin login tokens. A known fallback would let anyone forge a
// session, so production refuses to start without a real one.
const payloadSecret = process.env.PAYLOAD_SECRET
if (!payloadSecret && process.env.NODE_ENV === 'production') {
  throw new Error('PAYLOAD_SECRET must be set in production.')
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Caywood Brown Foundation',
      icons: [{ rel: 'icon', type: 'image/png', url: '/images/caywood-icon.png' }],
      robots: 'noindex, nofollow',
    },
    components: {
      graphics: {
        Logo: '@/components/admin/Logo#Logo',
        Icon: '@/components/admin/Icon#Icon',
      },
      beforeDashboard: ['@/components/admin/Dashboard#Dashboard'],
    },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 812 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  // Order sets the admin sidebar: content first, then inbox, media, settings.
  collections: [
    Programs,
    Events,
    Posts,
    Testimonials,
    TeamMembers,
    Volunteers,
    Submissions,
    Comments,
    Media,
    Users,
  ],
  globals: [
    SiteSettings,
  ],
  editor: lexicalEditor(),
  // Resend sends real email once RESEND_API_KEY is set; without it Payload logs
  // emails to the console (local development).
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          apiKey: process.env.RESEND_API_KEY,
          defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || 'hello@caywoodbrownfoundation.org',
          defaultFromName: process.env.EMAIL_FROM_NAME || 'Caywood Brown Foundation',
        }),
      }
    : {}),
  secret: payloadSecret || 'local-development-only-secret',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || process.env.DATABASE_URL || process.env.POSTGRES_URL || '',
      ssl: { rejectUnauthorized: false },
    },
    // Development auto-syncs the schema; production only changes through
    // reviewed migrations (pnpm payload migrate). PAYLOAD_DB_PUSH=false turns
    // auto-sync off locally too.
    push: process.env.NODE_ENV !== 'production' && process.env.PAYLOAD_DB_PUSH !== 'false',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
})

