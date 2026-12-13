# Caywood Brown Foundation website: developer handbook

For whoever maintains or extends the site. You should be comfortable with TypeScript, React and the command line. Editors who don't write code should read [`EDITOR-GUIDE.md`](./EDITOR-GUIDE.md) instead.

---

## Contents

1. [The system at a glance](#1-the-system-at-a-glance)
2. [Accounts and who owns what](#2-accounts-and-who-owns-what)
3. [Local setup](#3-local-setup)
4. [Project map](#4-project-map)
5. [How content gets from the admin to a page](#5-how-content-gets-from-the-admin-to-a-page)
6. [Tutorial A: add a hand-coded page](#6-tutorial-a-add-a-hand-coded-page)
7. [Tutorial B: add a field to existing content](#7-tutorial-b-add-a-field-to-existing-content)
8. [Tutorial C: add a new CMS-driven section](#8-tutorial-c-add-a-new-cms-driven-section)
9. [Database and migrations: the rules](#9-database-and-migrations-the-rules)
10. [Deploying, checking and rolling back](#10-deploying-checking-and-rolling-back)
11. [Environment variables](#11-environment-variables)
12. [Security basics](#12-security-basics)
13. [Troubleshooting](#13-troubleshooting)
14. [Known gaps and backlog](#14-known-gaps-and-backlog)
15. [Training plan and exercises](#15-training-plan-and-exercises)
16. [Handover checklist](#16-handover-checklist)

---

## 1. The system at a glance

| Piece | What | Where |
|---|---|---|
| Website and admin | One Next.js 16 app (React 19, Tailwind 3) with Payload CMS 3 built in | This repo |
| Hosting | Hostinger, "Node.js Web App" in hPanel, Node 22 | `caywoodbrownfoundation.org` |
| Database | PostgreSQL on Neon. `main` branch = live data | Neon console |
| Images | Cloudinary (Payload uploads go straight there) | Cloudinary console |
| Code | GitHub, branch `main` | `caywoodict-sudo/caywoodbrown-` |
| Package manager | pnpm 10 | |

**Deploys are automatic:** a push to `main` makes Hostinger run `pnpm build:deploy` (database migrations, then `next build`) and restart the app. Vercel was used before and is now disconnected.

> **This is not the Next.js you remember.** Version 16 changed APIs and conventions. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (see `AGENTS.md`). The project runs webpack mode (`--webpack`), not Turbopack.

---

## 2. Accounts and who owns what

Fill this in and keep it current. Use organisation-owned accounts, never someone's personal account.

| Service | Used for | Owner account | Backup person |
|---|---|---|---|
| GitHub | Code, triggers deploys | | |
| Hostinger | Hosting, domain DNS, env vars | | |
| Neon | Database | | |
| Cloudinary | Image storage | | |
| Domain registrar | `caywoodbrownfoundation.org` | | |
| Payload admin | Site content | (System Administrator accounts) | |

---

## 3. Local setup

### 3.1 Install

You need Node 22 or 24, pnpm 10 and Git. On Windows, Git Bash works for every command in this handbook.

```bash
git clone https://github.com/caywoodict-sudo/caywoodbrown-.git foundation-website
cd foundation-website
pnpm install
cp .env.example .env
```

### 3.2 Get your own database branch

**Never point your local site at the live database.** A local dev server can change its schema and data.

1. In the Neon console, open the project → **Branches** → **Create branch**, parent `main`. Name it after yourself (for example `dev-ada`). It's a full copy of live content that you can break freely.
2. Copy that branch's **pooled** connection string.
3. In `.env` set:

```ini
DATABASE_URI=postgresql://...your dev branch...
PAYLOAD_DB_PUSH=false
PAYLOAD_SECRET=any-long-random-string-for-local-use
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

Ask the owner for the Cloudinary values (`CLOUDINARY_URL`, `CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`), or leave them empty: uploads then go to the local disk.

### 3.3 Create a local admin and start

Your branch has a copy of the real admin accounts, whose passwords you shouldn't know. Make your own:

```ini
# in .env
DEV_ADMIN_EMAIL=you@caywood.test
DEV_ADMIN_PASSWORD=at-least-16-characters-long
```

```bash
pnpm payload run scripts/create-dev-admin.ts   # creates or resets that admin; refuses in production
pnpm migrate                                   # brings your branch up to the current schema
pnpm dev                                       # http://localhost:3000, admin at /admin
```

If the dev server runs out of memory on a small machine:

```bash
NODE_OPTIONS=--max-old-space-size=3072 pnpm dev
```

### 3.4 Everyday commands

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server with hot reload |
| `pnpm typecheck` | TypeScript check. Run before every push. |
| `pnpm build` | Production build. Run before pushing anything big. |
| `pnpm generate:types` | Regenerates `payload-types.ts` after changing a collection |
| `pnpm generate:importmap` | Regenerates the admin import map after adding a custom admin component |
| `pnpm payload migrate:create <name>` | Writes a migration for your schema changes |
| `pnpm migrate` / `pnpm migrate:status` | Applies / lists migrations on the database in `DATABASE_URI` |

---

## 4. Project map

```
app/
  (frontend)/            Public site. Each folder = a URL.
    layout.tsx           Header, footer, preview bar, site-settings provider
    page.tsx             Home page
    programs/            /programs and the hand-built programme pages
      [slug]/page.tsx    Page for any programme created in the CMS
    events/[id]/         Event pages (hand-written six + CMS events)
    blog/                Blog list and posts with comments
  (payload)/             Payload admin (/admin) and REST API (/api/*). Generated; rarely edited.
    custom.css           Admin brand colours
  api/site/              Our own JSON endpoints (events, programs, volunteers + CSV export)
  actions/               Server actions for the public forms and comments
  next/preview, next/exit-preview   Turn draft preview on and off
  sitemap.ts, robots.ts  SEO
collections/             Payload content types (one file each)
  hooks.ts               Access helpers (isStaff, isAdmin, isContentEditor, isCoordinator), slug helpers
  preview.ts             Builds preview URLs
globals/SiteSettings.ts  Single "settings" document (contacts, bank, social links)
components/              React components. components/admin/ = admin dashboard, logo, export bar
lib/
  cms.ts                 Every read of CMS content for the public site
  fallback-content.ts    Content shown if the database is empty or down
  revalidate.ts          Cache tags + the hook that refreshes pages after a save
  site-settings.ts       Default settings and phone formatting
  staff-auth.ts          requireStaff() for API routes
  payload.ts             getPayloadClient()
migrations/              Database schema changes, applied in order
payload.config.ts        Registers collections, admin branding, database adapter
payload-types.ts         Generated types. Don't edit by hand.
scripts/                 One-off tools (backups, dev admin, schema diff, Cloudinary uploads)
docs/                    These guides
```

Collections registered in `payload.config.ts`: `programs`, `events`, `posts`, `testimonials`, `team-members`, `volunteers`, `submissions`, `comments`, `media`, `users`, plus the `site-settings` global.

---

## 5. How content gets from the admin to a page

```
Editor clicks Publish in /admin
  → Payload saves to Postgres
  → the collection's afterChange hook calls revalidateHook(...)   (lib/revalidate.ts)
      → revalidateTag('cms:team') + revalidatePath('/team')
  → the next visitor to /team triggers a fresh read via getTeamMembers()   (lib/cms.ts)
      → cached again under the 'cms:team' tag (for up to an hour)
```

Three things to know:

1. **Pages never call Payload directly.** They call a reader in `lib/cms.ts`. Each reader is cached with a tag and falls back to `lib/fallback-content.ts` if the database is empty or unreachable, so the site never shows an error page because of the CMS.
2. **Drafts and preview.** When an editor previews, `/next/preview` checks their Payload session and turns on Next.js draft mode. Readers built with `cmsReader()` then skip the cache and include drafts. Public reads always use `publishedOnly` from `collections/hooks.ts`.
3. **Access control is enforced by Payload, not the UI.** The `access` block on each collection decides who can read or write over the REST API (`/api/<slug>`) and in the admin. Public users can read published content only; inbox collections are staff-only.

---

## 6. Tutorial A: add a hand-coded page

Use this for pages whose text rarely changes and doesn't need editors: an "About"-style page, a campaign landing page.

**Goal:** a page at `/our-history`.

1. Create `app/(frontend)/our-history/page.tsx`:

```tsx
import { getSiteSettings } from "@/lib/cms"

export const metadata = {
  title: "Our History",
  description: "How the Caywood Brown Foundation started and grew.",
}

export default async function OurHistoryPage() {
  const settings = await getSiteSettings()   // reuse contact details instead of hard-coding them
  return (
    <main className="home-page min-h-screen px-6 pb-24 pt-36 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="home-label mb-4">About us</p>
        <h1 className="font-serif text-5xl font-medium">Our history</h1>
        <p className="mt-6 text-lg leading-relaxed">…</p>
        <p className="mt-10 text-sm">Questions? Email {settings.officialEmail}.</p>
      </div>
    </main>
  )
}
```

2. It's already live in dev at http://localhost:3000/our-history. Copy the look of an existing page (for example `app/(frontend)/team/page.tsx`) so it matches the site.
3. **Link it:** add it to `navSections` in `components/header.tsx`, and to the footer in `components/footer.tsx` if it belongs there.
4. **SEO:** add it to the `routes` list in `app/sitemap.ts`.
5. Check it on a phone-sized window, run `pnpm typecheck`, commit and push.

Rules of thumb:
- Never hard-code phone numbers, emails, addresses or bank details. Read them from `getSiteSettings()` (server components) or `useSiteSettings()` (client components).
- Pages are server components by default. Add `"use client"` only to the small piece that needs state or browser events.
- Images: use `next/image`.

---

## 7. Tutorial B: add a field to existing content

The most common change. **Goal:** add an optional "Registration link" to events.

1. **Add the field** in `collections/Events.ts`, inside `fields`:

```ts
{
  name: 'registrationUrl',
  type: 'text',
  label: 'Registration Link (optional)',
  admin: { description: 'Full https:// address of the sign-up form.' },
},
```

2. **Regenerate types:** `pnpm generate:types`.
3. **Write a migration** against your dev branch:

```bash
pnpm payload migrate:create event_registration_url
```

   Open the new file in `migrations/` and read the SQL. For this change it should be roughly an `ALTER TABLE "events" ADD COLUMN "registration_url" varchar` plus the same on `_events_v` (the drafts/versions table). If you see anything you didn't intend (drops, renames), stop and investigate.
4. **Apply it to your dev branch:** `pnpm migrate`.
5. **Use it on the page:** map the field in `getEventDetail()` in `lib/cms.ts` (add it to the `EventDetail` type too) and render it in `app/(frontend)/events/[id]/page.tsx`. Show nothing when it's empty.
6. **Test in the admin:** fill it in on a draft event, preview, publish, check the page.
7. `pnpm typecheck`, commit the collection, `payload-types.ts`, the migration files and the page together, then push. The deploy runs the migration on the live database before the new code goes live.

---

## 8. Tutorial C: add a new CMS-driven section

The full loop, end to end. **Goal:** a "Partners" collection (name, logo, website) shown on a new `/our-partners` page that editors manage. `collections/TeamMembers.ts` + `getTeamMembers()` + `app/(frontend)/team/page.tsx` is the simplest real example to copy from.

### Step 1: the collection

Create `collections/Partners.ts`:

```ts
import type { CollectionConfig } from 'payload'
import { CMS_TAGS, revalidateHook } from '@/lib/revalidate'
import { isAdmin, isContentEditor } from './hooks'

export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: 'Partner', plural: 'Partners & Sponsors' },
  admin: {
    useAsTitle: 'name',
    group: 'Website Content',
    defaultColumns: ['name', 'visible', 'sortOrder'],
  },
  access: {
    read: ({ req: { user } }) => (user ? true : { visible: { equals: true } }),
    create: isContentEditor,
    update: isContentEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateHook([CMS_TAGS.partners], () => ['/our-partners'])],
    afterDelete: [revalidateHook([CMS_TAGS.partners], () => ['/our-partners'])],
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Organisation Name' },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo' },
    { name: 'website', type: 'text', label: 'Website (https://…)' },
    { name: 'visible', type: 'checkbox', defaultValue: true, label: 'Show on the site', admin: { position: 'sidebar' } },
    { name: 'sortOrder', type: 'number', defaultValue: 100, label: 'Display Order', admin: { position: 'sidebar' } },
  ],
}
```

Think about access first: who may read, create, update, delete. Copy the helpers from `collections/hooks.ts`; never leave `create` open to the public unless it's a form submission going through a server action with validation.

### Step 2: register it and add a cache tag

- `payload.config.ts`: import `Partners` and add it to `collections` (the order is the admin menu order).
- `lib/revalidate.ts`: add `partners: 'cms:partners'` to `CMS_TAGS`.

### Step 3: types and migration

```bash
pnpm generate:types
pnpm payload migrate:create partners
# read the generated SQL: it should only CREATE the partners table and its indexes
pnpm migrate
```

Restart `pnpm dev`. "Partners & Sponsors" now appears in the admin. Add two test partners.

### Step 4: a reader in `lib/cms.ts`

```ts
export type PartnerItem = { name: string; logo?: string; website?: string }

export const getPartners = cmsReader('cms-partners', CMS_TAGS.partners, async () => {
  const payload = await getPayloadClient()
  if (!payload) return [] as PartnerItem[]
  try {
    const { docs } = await payload.find({
      collection: 'partners',
      where: { visible: { equals: true } },
      sort: ['sortOrder', 'name'],
      depth: 1,          // so `logo` comes back as a media object, not an id
      limit: 100,
    })
    return docs.map((d): PartnerItem => ({
      name: d.name,
      logo: mediaUrl(d.logo),
      website: d.website ?? undefined,
    }))
  } catch (err) {
    console.warn('[cms] partners unavailable:', err)
    return []
  }
})
```

(If the collection has drafts, take the `draft` argument that `cmsReader` passes in and forward it as `draft` and `overrideAccess: draft` to `payload.find`, exactly as `getPrograms` does. Signed-out visitors then only ever get published versions.)

### Step 5: the page

`app/(frontend)/our-partners/page.tsx`:

```tsx
import Image from "next/image"
import { getPartners } from "@/lib/cms"

export const metadata = { title: "Our Partners" }

export default async function OurPartnersPage() {
  const partners = await getPartners()
  return (
    <main className="home-page min-h-screen px-6 pb-24 pt-36 sm:px-8">
      <h1 className="mx-auto max-w-5xl font-serif text-5xl font-medium">Our partners</h1>
      <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-8 sm:grid-cols-4">
        {partners.map((p) => (
          <li key={p.name} className="flex flex-col items-center gap-3 text-center">
            {p.logo && <Image src={p.logo} alt={`${p.name} logo`} width={160} height={80} className="h-20 w-auto object-contain" />}
            {p.website ? <a href={p.website} rel="noopener noreferrer" target="_blank">{p.name}</a> : <span>{p.name}</span>}
          </li>
        ))}
      </ul>
    </main>
  )
}
```

Cloudinary images are already allowed in `next.config.mjs` (`remotePatterns`). Images from any other host need adding there.

### Step 6: check the loop, then ship

1. Edit a partner in the admin, save, reload `/our-partners`: the change shows (that proves the revalidate hook works).
2. Untick "Show on the site": it disappears. Sign out and open `http://localhost:3000/api/partners`: hidden partners must not appear (that proves access control).
3. Add nav and sitemap links (Tutorial A, steps 3–4).
4. `pnpm typecheck && pnpm build`, then commit the collection, config, `payload-types.ts`, migration, reader and page together and push.

### Optional: drafts and live preview

To give editors drafts like programmes have, copy from `collections/Programs.ts`: `versions: { drafts: { autosave: { interval: 1500 } } }`, the `admin.livePreview` and `admin.preview` settings using `previewUrl()` from `collections/preview.ts`, and `publishedOrStaff` for `read`. Existing rows need publishing after the migration (see `migrations/20261213_120000_backfill_versions.ts` for how that was done).

---

## 9. Database and migrations: the rules

1. **The live database changes only through migrations.** Never edit tables by hand on the Neon `main` branch, and never run `pnpm dev` against it.
2. **Every migration is created and tested on a dev branch first**, then committed. The deploy applies it to live (`build:deploy` = `payload migrate && next build`).
3. **Read every generated migration.** Payload can generate drops or renames you didn't intend. Anything that deletes a column or table needs a second person to review it and a backup first.
4. **Back up before risky migrations:**

```bash
# the argument is the NAME of a variable in .env holding the connection string (default DATABASE_URI);
# read-only; writes backups/<host>-<time>/
node scripts/backup-database.mjs PRODUCTION_DATABASE_URI
```

   `backups/` contains personal data and password hashes. It's git-ignored; never commit or share it.
5. **Keep `PAYLOAD_DB_PUSH=false`.** "Push" mode silently syncs the schema from the code and asks interactive questions that hang in non-interactive shells. Production never pushes (`payload.config.ts` disables it when `NODE_ENV=production`).
6. **Fresh dev branch:** recreate it from `main` in Neon whenever yours drifts. It costs nothing.
7. **Check what would change** without applying anything: `PAYLOAD_DB_PUSH=false pnpm payload run scripts/preview-schema-diff.ts` prints the SQL needed to match the code.

**Known trap:** a collection with drafts gets a `_status` column whose Postgres enum is named `enum_<table>_status`. A select field you name `status` on the same collection collides with it. Give your field a custom `enumName` (see the `status` field in `collections/Programs.ts`) or name it something else.

---

## 10. Deploying, checking and rolling back

### Deploy

1. `pnpm typecheck` and `pnpm build` pass locally.
2. Push to `main`. Hostinger starts a build within a minute (about 2–3 minutes total).
3. Hostinger build settings (hPanel → the Node.js app's settings): Node 22, package manager pnpm, build script `build:deploy`, output directory `.next`. Don't change these without a reason.

For anything risky, work on a branch and open a pull request so someone reviews it before it reaches `main`.

### Check after every deploy

- The build log in hPanel shows `payload migrate` finishing (`Done.`) and the Next.js route table at the end.
- Home page, `/programs`, `/events`, one event page and `/admin/login` load.
- Signed out, `https://caywoodbrownfoundation.org/api/volunteers` returns 403 (inbox data stays private).

### Roll back

- **Bad code:** `git revert <commit>` and push. Hostinger rebuilds the previous behaviour. Prefer this over force-pushing.
- **Bad migration:** migrations have a `down` function, but undoing schema changes on live data is risky. Restore from the backup or a Neon point-in-time restore (Neon console → branch → Restore) after talking it through with the owner.
- **Bad content:** editors can restore an earlier version from the document's **Versions** tab. No code needed.

---

## 11. Environment variables

Set on Hostinger (hPanel → Node.js app → environment variables) and in your local `.env`. `.env.example` lists them with placeholders.

| Variable | Purpose | Notes |
|---|---|---|
| `DATABASE_URI` | Postgres connection string | Live: Neon `main` pooled URL. Local: your dev branch. |
| `PAYLOAD_SECRET` | Signs admin sessions | Long random string. Changing it signs everyone out. |
| `NEXT_PUBLIC_SERVER_URL` | Site's own URL | `https://caywoodbrownfoundation.org` live, `http://localhost:3000` local. Used for preview links. |
| `PAYLOAD_DB_PUSH` | Disable schema push | Always `false` |
| `CLOUDINARY_URL`, `CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Image storage | Without them uploads go to local disk (lost on redeploy). |
| `SEED_SECRET`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | `/api/seed` and the seed script | Leave empty on live: the seed route is disabled without `SEED_SECRET`. |
| `DEV_ADMIN_EMAIL`, `DEV_ADMIN_PASSWORD` | Local test admin | Dev only. |

Changing a `NEXT_PUBLIC_*` value needs a rebuild, because it's baked into the browser code. Others need a restart.

---

## 12. Security basics

- **Secrets live only in `.env` (git-ignored) and Hostinger's settings.** Never in code, commits, screenshots, chat messages or tickets. If a secret leaks, rotate it at the provider, then update Hostinger and `.env`.
- **Least privilege:** give staff the Content Editor or Volunteer Coordinator role; keep System Administrators to two or three people.
- **Personal data:** volunteer applications, inquiries and comments contain names, phones, addresses and dates of birth. Don't copy production data to your laptop except through the backup script, and delete exports when done.
- **New collections:** decide `access` before anything else. Public form submissions go through a server action (see `app/actions/submit-comment.ts`: validation, honeypot, checks) rather than opening `create` on the REST API.
- **API routes** that return private data must call `requireStaff()` from `lib/staff-auth.ts` (see `app/api/site/volunteers/export/route.ts`).
- **Leaving staff:** remove their admin account the same day; rotate any secret they had.

---

## 13. Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| `pnpm dev` asks "Is X column created or renamed?" or hangs | Schema push is on. Set `PAYLOAD_DB_PUSH=false`, then create and run a migration. |
| `payload migrate` asks whether to continue because of a "dev" migration | The database was once synced with push, leaving a `payload_migrations` row with `batch = -1`. On a dev branch, delete that row and rerun. |
| `invalid input value for enum ..._status` | The enum collision trap in [section 9](#9-database-and-migrations-the-rules). |
| Admin list empty after enabling drafts | Existing rows have no versions yet. Publish them once (see the backfill migration). |
| A change in the admin doesn't appear on the site | The collection's `afterChange` hook doesn't revalidate the right tag or path, or the editor saved a draft without publishing. |
| Page shows old/default content | The reader in `lib/cms.ts` fell back. Check the server log for `[cms] ... unavailable`. Usually a wrong `DATABASE_URI` or a missing migration. |
| Build fails with `ENOTFOUND` for the database host | A stray `.env.production.local` or wrong env var. Check which `.env*` files exist. |
| Dev server crashes with "Jest worker encountered child process exceptions" | Out of memory, or another dev server still holds port 3000. Stop old `node` processes; start with `NODE_OPTIONS=--max-old-space-size=3072`. Also check disk space. |
| Admin shows a blank screen after adding a custom admin component | Run `pnpm generate:importmap` and restart. |
| In Git Bash, arguments like `/api/...` turn into `C:/Program Files/Git/api/...` | Prefix the command with `MSYS_NO_PATHCONV=1`. |
| `curl` errors on URLs with `where[...]` | Use `curl -g`. |

---

## 14. Known gaps and backlog

Things editors can't do yet. Each is a good first project.

1. **Password-reset emails:** no email adapter is configured, so "Forgot password" only logs to the server console. Add Payload's email adapter (for example SMTP via Hostinger mail or Resend) and set `email` in `payload.config.ts`.
2. **The six original events** have hand-written detail content in `eventDetails` in `app/(frontend)/events/[id]/page.tsx` (two also have their own folders under `app/(frontend)/events/`). That code wins over the CMS. Move their text into the CMS records, then delete the hard-coded entries.
3. **The original programmes** have hand-built folders under `app/(frontend)/programs/`; those pages ignore the CMS. Same approach: move the content into fields, then render through `programs/[slug]`.
4. **Mission, vision and core values** in Site Settings are read by `getSiteSettings()` but no page displays them yet. Wire them into the About page.
5. **Navigation** is hard-coded in `components/header.tsx` and `components/footer.tsx`. A "Navigation" global would let editors change it.
6. **The seed route** `app/api/seed` must stay disabled on live: never set `SEED_SECRET` on Hostinger.

---

## 15. Training plan and exercises

Run these with trainees on their own Neon branches and local admin accounts.

| Session | Goal | Exercise |
|---|---|---|
| 1. Orientation (1 hr) | Can run the site and find their way | Local setup ([section 3](#3-local-setup)); sign in to the local admin; walk the [project map](#4-project-map); trace one save through [section 5](#5-how-content-gets-from-the-admin-to-a-page) |
| 2. Hand-coded page (1–2 hrs) | Can add and link a page | [Tutorial A](#6-tutorial-a-add-a-hand-coded-page): build `/our-history`, add it to the nav and sitemap, open a pull request |
| 3. New field (1–2 hrs) | Understands migrations | [Tutorial B](#7-tutorial-b-add-a-field-to-existing-content): add `registrationUrl` to events, read the generated SQL aloud, render it |
| 4. New section (half day) | Can do the whole loop | [Tutorial C](#8-tutorial-c-add-a-new-cms-driven-section): build Partners end to end, then prove caching and access with the checks in step 6 |
| 5. Deploy drill (1 hr) | Can ship and recover | Merge a small change, watch the Hostinger build log, run the post-deploy checks, then practise `git revert` |

A trainee who finishes session 4 has touched every part of the system: collection, access, migration, types, reader, cache, page.

**Graduation task:** pick one item from [section 14](#14-known-gaps-and-backlog) and ship it through a reviewed pull request.

---

## 16. Handover checklist

When responsibility moves to someone new:

- [ ] Ownership of GitHub, Hostinger, Neon, Cloudinary and the domain is on organisation accounts, with two people able to sign in to each.
- [ ] The table in [section 2](#2-accounts-and-who-owns-what) is filled in.
- [ ] The new maintainer has done the training exercises on their own branch.
- [ ] Every secret the previous maintainer knew has been rotated: Neon database password, `PAYLOAD_SECRET`, Cloudinary API secret, Hostinger API tokens. Update Hostinger env vars and redeploy.
- [ ] Old admin accounts are removed; each person has their own named account with the right role.
- [ ] A recent database backup exists and someone has tested restoring it to a dev branch.
- [ ] The previous maintainer's local `.env`, `backups/` and any exports are deleted.
