import type { CollectionAfterChangeHook } from 'payload'
import { inBackground, sendEmail, staffRecipients } from './send'
import {
  commentApprovedEmail,
  commentStaffAlertEmail,
  submissionReceivedEmail,
  submissionStaffAlertEmail,
  volunteerAcceptedEmail,
  volunteerInterviewEmail,
  volunteerReceivedEmail,
  volunteerStaffAlertEmail,
  welcomeStaffEmail,
} from './templates'

// Seeds, migrations and imports pass context.disableEmail to stay silent.
const silent = (req: { context?: Record<string, unknown> }) => Boolean(req?.context?.disableEmail)

const SITE = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://caywoodbrownfoundation.org').replace(/\/$/, '')

const ROLE_LABELS: Record<string, string> = {
  admin: 'System Administrator',
  editor: 'Content Editor',
  coordinator: 'Volunteer Coordinator',
}

export const volunteerEmails: CollectionAfterChangeHook = ({ doc, previousDoc, operation, req }) => {
  if (silent(req)) return doc
  const { payload } = req
  inBackground(async () => {
    if (operation === 'create') {
      await sendEmail(payload, doc.email, volunteerReceivedEmail(doc))
      await sendEmail(payload, await staffRecipients(payload, ['admin', 'coordinator']), volunteerStaffAlertEmail(doc), {
        replyTo: doc.email,
      })
      return
    }
    if (operation === 'update' && previousDoc?.status !== doc.status) {
      if (doc.status === 'scheduled') await sendEmail(payload, doc.email, volunteerInterviewEmail(doc))
      if (doc.status === 'accepted') await sendEmail(payload, doc.email, volunteerAcceptedEmail(doc))
    }
  })
  return doc
}

export const submissionEmails: CollectionAfterChangeHook = ({ doc, operation, req }) => {
  if (silent(req) || operation !== 'create') return doc
  const { payload } = req
  inBackground(async () => {
    await sendEmail(payload, doc.email, submissionReceivedEmail(doc))
    await sendEmail(payload, await staffRecipients(payload, ['admin', 'coordinator']), submissionStaffAlertEmail(doc), {
      replyTo: doc.email,
    })
  })
  return doc
}

async function articleFor(payload: any, rel: any): Promise<{ title?: string; url?: string }> {
  if (!rel?.relationTo || !rel?.value) return {}
  try {
    const id = typeof rel.value === 'object' ? rel.value.id : rel.value
    const parent = await payload.findByID({ collection: rel.relationTo, id, depth: 0, overrideAccess: true })
    const base = rel.relationTo === 'posts' ? 'blog' : rel.relationTo
    return { title: parent?.title, url: parent?.slug ? `${SITE}/${base}/${parent.slug}` : undefined }
  } catch {
    return {}
  }
}

export const commentEmails: CollectionAfterChangeHook = ({ doc, previousDoc, operation, req }) => {
  if (silent(req)) return doc
  const { payload } = req
  const becameApproved = operation === 'update' && doc.status === 'approved' && previousDoc?.status !== 'approved'
  if (!(operation === 'create' && doc.status === 'pending') && !becameApproved) return doc
  inBackground(async () => {
    const article = await articleFor(payload, doc.relatedTo)
    const info = { ...doc, articleTitle: article.title, articleUrl: article.url }
    if (operation === 'create') {
      await sendEmail(payload, await staffRecipients(payload, ['admin', 'editor', 'coordinator']), commentStaffAlertEmail(info))
    } else {
      await sendEmail(payload, doc.authorEmail, commentApprovedEmail(info))
    }
  })
  return doc
}

export const welcomeUserEmail: CollectionAfterChangeHook = ({ doc, operation, req }) => {
  if (silent(req) || operation !== 'create' || String(doc.email).endsWith('.test')) return doc
  const { payload } = req
  inBackground(() =>
    sendEmail(payload, doc.email, welcomeStaffEmail({ name: doc.name, email: doc.email, role: ROLE_LABELS[doc.role] ?? 'Staff' }))
  )
  return doc
}
