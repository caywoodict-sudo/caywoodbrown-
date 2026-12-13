/**
 * Branded, email-client-safe HTML templates (tables + inline styles, 600px wide).
 * Every template returns { subject, html, text }. All user-supplied values are escaped.
 */

export type Email = { subject: string; html: string; text: string }

const SITE = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://caywoodbrownfoundation.org').replace(/\/$/, '')
const LOGO = 'https://caywoodbrownfoundation.org/images/caywood-logo.png'

const C = {
  forest: '#00521a',
  deep: '#12291b',
  ink: '#173421',
  muted: '#5b6b60',
  cream: '#f4f1ea',
  line: '#e6e0d2',
  gold: '#f6ce40',
  leaf: '#eaf6dc',
  flame: '#f47e28',
}
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const SERIF = "Georgia,'Times New Roman',serif"

export const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

type Block =
  | { p: string } // trusted HTML paragraph (escape values before interpolating)
  | { details: [string, string | undefined | null][] }
  | { quote: string; by?: string }
  | { note: string; tone?: 'green' | 'gold' }

type Layout = {
  preheader: string
  kicker: string
  heading: string
  blocks: Block[]
  button?: { label: string; url: string }
  afterButton?: string
  footnote: string
}

function renderBlocks(blocks: Block[]) {
  return blocks
    .map((b) => {
      if ('p' in b)
        return `<p style="margin:0 0 16px;font:16px/1.65 ${FONT};color:${C.ink};">${b.p}</p>`
      if ('details' in b) {
        const rows = b.details
          .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
          .map(
            ([k, v], i) => `<tr>
  <td style="padding:11px 16px;${i ? `border-top:1px solid ${C.line};` : ''}font:600 12px/1.4 ${FONT};letter-spacing:.06em;text-transform:uppercase;color:${C.muted};width:38%;vertical-align:top;">${esc(k)}</td>
  <td style="padding:11px 16px;${i ? `border-top:1px solid ${C.line};` : ''}font:15px/1.5 ${FONT};color:${C.ink};vertical-align:top;">${esc(v)}</td>
</tr>`
          )
          .join('')
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 22px;border:1px solid ${C.line};border-radius:12px;border-collapse:separate;background:#fbfaf6;">${rows}</table>`
      }
      if ('quote' in b)
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 22px;"><tr><td style="border-left:4px solid ${C.gold};background:#fffaf0;border-radius:0 12px 12px 0;padding:16px 20px;">
  <p style="margin:0;font:italic 16px/1.6 ${SERIF};color:${C.ink};white-space:pre-line;">${esc(b.quote)}</p>
  ${b.by ? `<p style="margin:10px 0 0;font:600 13px/1.4 ${FONT};color:${C.muted};">${esc(b.by)}</p>` : ''}
</td></tr></table>`
      const bg = b.tone === 'gold' ? '#fff7d6' : C.leaf
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 22px;"><tr><td style="background:${bg};border-radius:12px;padding:14px 18px;font:14.5px/1.6 ${FONT};color:${C.ink};">${b.note}</td></tr></table>`
    })
    .join('\n')
}

function layout(l: Layout): string {
  const button = l.button
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;"><tr><td style="border-radius:999px;background:${C.forest};">
  <a href="${esc(l.button.url)}" style="display:inline-block;padding:14px 30px;font:700 15px/1 ${FONT};color:#ffffff;text-decoration:none;border-radius:999px;">${esc(l.button.label)} &rarr;</a>
</td></tr></table>${l.afterButton ? `<p style="margin:0 0 16px;font:13px/1.6 ${FONT};color:${C.muted};">${l.afterButton}</p>` : ''}`
    : ''

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(l.heading)}</title></head>
<body style="margin:0;padding:0;background:${C.cream};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(l.preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream};"><tr><td align="center" style="padding:32px 14px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
    <tr><td align="center" style="padding:0 0 22px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#ffffff;border-radius:16px;padding:10px 22px;box-shadow:0 4px 14px -8px rgba(18,41,27,.3);">
        <a href="${SITE}" style="text-decoration:none;"><img src="${LOGO}" width="120" alt="Caywood Brown Foundation" style="display:block;width:120px;height:auto;border:0;"></a>
      </td></tr></table>
    </td></tr>
    <tr><td style="background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 12px 32px -18px rgba(18,41,27,.35);">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="background:${C.deep};background-image:linear-gradient(135deg,${C.deep},${C.forest});padding:34px 40px 30px;">
          <p style="margin:0 0 10px;font:700 11px/1 ${FONT};letter-spacing:.16em;text-transform:uppercase;color:#c7ed9f;">${esc(l.kicker)}</p>
          <h1 style="margin:0;font:500 28px/1.2 ${SERIF};color:#ffffff;">${l.heading}</h1>
        </td></tr>
        <tr><td style="height:4px;background:${C.gold};font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:34px 40px 18px;">
          ${renderBlocks(l.blocks)}
          ${button}
        </td></tr>
      </table>
    </td></tr>
    <tr><td style="padding:26px 30px 0;text-align:center;">
      <p style="margin:0 0 8px;font:13px/1.6 ${FONT};color:${C.muted};">${l.footnote}</p>
      <p style="margin:0;font:12px/1.6 ${FONT};color:#8a968d;">
        Caywood Brown Foundation &middot; Preparing Leaders of Tomorrow &middot; Est. 2006<br>
        <a href="${SITE}" style="color:${C.forest};text-decoration:none;">caywoodbrownfoundation.org</a>
      </p>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`
}

function toText(l: Layout): string {
  const strip = (s: string) =>
    s.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&rarr;/g, '->').replace(/&middot;/g, '·').replace(/&nbsp;/g, ' ')
  const parts = [strip(l.heading), '']
  for (const b of l.blocks) {
    if ('p' in b) parts.push(strip(b.p), '')
    else if ('details' in b)
      parts.push(...b.details.filter(([, v]) => v != null && String(v).trim() !== '').map(([k, v]) => `${k}: ${v}`), '')
    else if ('quote' in b) parts.push(`"${b.quote}"${b.by ? ` (${b.by})` : ''}`, '')
    else parts.push(strip(b.note), '')
  }
  if (l.button) parts.push(`${l.button.label}: ${l.button.url}`, '')
  if (l.afterButton) parts.push(strip(l.afterButton), '')
  parts.push('--', strip(l.footnote), 'Caywood Brown Foundation · caywoodbrownfoundation.org')
  return parts.join('\n')
}

const build = (subject: string, l: Layout): Email => ({ subject, html: layout(l), text: toText(l) })
const first = (name?: string | null) => esc((name || '').trim().split(/\s+/)[0] || 'there')
const when = (iso?: string | null) =>
  iso
    ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Lagos' }).format(new Date(iso)) + ' (WAT)'
    : undefined

/* ------------------------------------------------------------------ */
/* Staff accounts                                                      */
/* ------------------------------------------------------------------ */

export function passwordResetEmail(p: { name?: string | null; url: string }): Email {
  return build('Reset your Caywood Brown admin password', {
    preheader: 'Use this link within the next hour to choose a new password.',
    kicker: 'Account security',
    heading: 'Reset your password',
    blocks: [
      { p: `Hi ${first(p.name)},` },
      { p: 'Someone (hopefully you) asked to reset the password for your Caywood Brown Foundation website account. Click the button below to choose a new one.' },
    ],
    button: { label: 'Choose a new password', url: p.url },
    afterButton: 'This link expires in one hour and can only be used once.',
    footnote: "If you didn't ask for this, you can ignore this email. Your password won't change.",
  })
}

export function welcomeStaffEmail(p: { name?: string | null; email: string; role: string }): Email {
  return build('Your Caywood Brown website account is ready', {
    preheader: `You now have ${p.role} access to the website admin.`,
    kicker: 'Welcome to the team',
    heading: `Welcome, ${first(p.name)}`,
    blocks: [
      { p: 'An administrator has created an account for you on the Caywood Brown Foundation website.' },
      { details: [['Sign-in email', p.email], ['Role', p.role], ['Admin address', `${SITE}/admin`]] },
      { note: "Your administrator will give you your first password. Change it after you sign in: profile icon &rarr; <strong>Account</strong>. Forgotten it? Use <strong>Forgot password</strong> on the sign-in page." },
    ],
    button: { label: 'Sign in to the admin', url: `${SITE}/admin` },
    footnote: "You're receiving this because a website account was created for this address.",
  })
}

/* ------------------------------------------------------------------ */
/* Volunteers                                                          */
/* ------------------------------------------------------------------ */

type Volunteer = {
  id?: string | number
  fullName?: string | null
  email?: string | null
  phone?: string | null
  volunteerId?: string | null
  assignedDepartment?: string | null
  interviewDate?: string | null
  supervisor?: string | null
}

export function volunteerReceivedEmail(v: Volunteer): Email {
  return build('We received your volunteer application', {
    preheader: `Thank you for applying. Your reference is ${v.volunteerId ?? 'on its way'}.`,
    kicker: 'Volunteer application',
    heading: `Thank you, ${first(v.fullName)}`,
    blocks: [
      { p: 'Thank you for offering your time and skills to the Caywood Brown Foundation. Your application has reached our volunteer team.' },
      { details: [['Reference', v.volunteerId], ['Name', v.fullName], ['Email', v.email], ['Phone', v.phone]] },
      { note: '<strong>What happens next:</strong> a volunteer coordinator reviews every application, usually within 5 working days. If your profile fits a current programme, we will contact you to arrange a short interview.' },
      { p: 'Please keep your reference number. You can quote it whenever you contact us about your application.' },
    ],
    button: { label: 'Explore our programmes', url: `${SITE}/programs` },
    footnote: 'You received this because you applied to volunteer at caywoodbrownfoundation.org.',
  })
}

export function volunteerStaffAlertEmail(v: Volunteer): Email {
  return build(`New volunteer application: ${v.fullName ?? 'Unnamed'}`, {
    preheader: `${v.fullName ?? 'Someone'} applied to volunteer (${v.volunteerId ?? 'no reference'}).`,
    kicker: 'Inbox · Volunteers',
    heading: 'New volunteer application',
    blocks: [
      { p: 'A new volunteer application has arrived through the website and is waiting for review.' },
      { details: [['Name', v.fullName], ['Reference', v.volunteerId], ['Email', v.email], ['Phone', v.phone]] },
    ],
    button: { label: 'Review the application', url: `${SITE}/admin/collections/volunteers/${v.id}` },
    footnote: "You're receiving this because you're a coordinator or administrator on the website.",
  })
}

export function volunteerInterviewEmail(v: Volunteer): Email {
  return build('Your volunteer interview with Caywood Brown Foundation', {
    preheader: `Interview: ${when(v.interviewDate) ?? 'details inside'}.`,
    kicker: 'Volunteer application',
    heading: "Let's meet",
    blocks: [
      { p: `Hi ${first(v.fullName)},` },
      { p: "Good news: we'd like to invite you to a short interview about volunteering with the Caywood Brown Foundation." },
      { details: [['Reference', v.volunteerId], ['Date & time', when(v.interviewDate) ?? 'We will confirm this with you shortly'], ['Department', v.assignedDepartment]] },
      { note: 'If the time doesn\'t work for you, just reply to this email and we\'ll find another slot.' },
    ],
    footnote: 'You received this because you applied to volunteer at caywoodbrownfoundation.org.',
  })
}

export function volunteerAcceptedEmail(v: Volunteer): Email {
  return build('Welcome aboard: your volunteer application was accepted', {
    preheader: 'You are now a Caywood Brown Foundation volunteer.',
    kicker: 'Volunteer application',
    heading: `Welcome aboard, ${first(v.fullName)}!`,
    blocks: [
      { p: "We're delighted to confirm that your application has been accepted. Thank you for choosing to help us prepare the leaders of tomorrow." },
      { details: [['Volunteer ID', v.volunteerId], ['Department', v.assignedDepartment], ['Supervisor', v.supervisor]] },
      { note: 'Your supervisor will be in touch with your start date, orientation details and what to bring on your first day.', tone: 'gold' },
    ],
    button: { label: 'See upcoming events', url: `${SITE}/events` },
    footnote: 'You received this because you applied to volunteer at caywoodbrownfoundation.org.',
  })
}

/* ------------------------------------------------------------------ */
/* Website forms (contact, partner, enrolment)                         */
/* ------------------------------------------------------------------ */

const FORM_LABELS: Record<string, string> = {
  volunteer: 'volunteer inquiry',
  enrollment: 'programme enrolment request',
  partner: 'partnership inquiry',
  contact: 'message',
}

type Submission = {
  id?: string | number
  formType?: string | null
  fullName?: string | null
  email?: string | null
  phone?: string | null
  programInterest?: string | null
  message?: string | null
}

export function submissionReceivedEmail(s: Submission): Email {
  const kind = FORM_LABELS[s.formType ?? ''] ?? 'message'
  return build(`We received your ${kind}`, {
    preheader: 'Thank you for reaching out. Our team will reply soon.',
    kicker: 'Caywood Brown Foundation',
    heading: `Thank you, ${first(s.fullName)}`,
    blocks: [
      { p: `Thank you for contacting the Caywood Brown Foundation. We've received your ${esc(kind)} and a member of our team will get back to you, usually within 2–3 working days.` },
      ...(s.message ? [{ quote: s.message, by: 'Your message' } as Block] : []),
      { p: 'If your request is urgent, simply reply to this email.' },
    ],
    footnote: 'You received this because you used a form on caywoodbrownfoundation.org.',
  })
}

export function submissionStaffAlertEmail(s: Submission): Email {
  const kind = FORM_LABELS[s.formType ?? ''] ?? 'message'
  return build(`New ${kind} from ${s.fullName ?? 'the website'}`, {
    preheader: (s.message ?? '').slice(0, 120),
    kicker: 'Inbox · Website forms',
    heading: `New ${esc(kind)}`,
    blocks: [
      { details: [['From', s.fullName], ['Email', s.email], ['Phone', s.phone], ['Programme', s.programInterest]] },
      ...(s.message ? [{ quote: s.message } as Block] : []),
      { p: 'Reply directly to this email to answer the sender.' },
    ],
    button: { label: 'Open in the admin', url: `${SITE}/admin/collections/submissions/${s.id}` },
    footnote: "You're receiving this because you're a coordinator or administrator on the website.",
  })
}

/* ------------------------------------------------------------------ */
/* Comments                                                            */
/* ------------------------------------------------------------------ */

type CommentInfo = {
  id?: string | number
  authorName?: string | null
  content?: string | null
  adminResponse?: string | null
  articleTitle?: string | null
  articleUrl?: string | null
}

export function commentStaffAlertEmail(c: CommentInfo): Email {
  return build(`New comment awaiting approval${c.articleTitle ? ` on "${c.articleTitle}"` : ''}`, {
    preheader: `${c.authorName ?? 'Someone'}: ${(c.content ?? '').slice(0, 100)}`,
    kicker: 'Inbox · Comments',
    heading: 'A comment is waiting for approval',
    blocks: [
      { p: `<strong>${esc(c.authorName ?? 'A visitor')}</strong> commented${c.articleTitle ? ` on <strong>${esc(c.articleTitle)}</strong>` : ''}. It stays hidden until someone approves it.` },
      { quote: c.content ?? '' },
    ],
    button: { label: 'Moderate the comment', url: `${SITE}/admin/collections/comments/${c.id}` },
    footnote: "You're receiving this because you can moderate comments on the website.",
  })
}

export function commentApprovedEmail(c: CommentInfo): Email {
  return build('Your comment is now live', {
    preheader: c.adminResponse ? 'The foundation has replied to your comment.' : 'Thank you for joining the conversation.',
    kicker: 'Your comment',
    heading: `Thanks for joining the conversation, ${first(c.authorName)}`,
    blocks: [
      { p: `Your comment${c.articleTitle ? ` on <strong>${esc(c.articleTitle)}</strong>` : ''} has been approved and is now visible on our website.` },
      { quote: c.content ?? '', by: 'Your comment' },
      ...(c.adminResponse ? [{ quote: c.adminResponse, by: 'Reply from the Caywood Brown Foundation' } as Block] : []),
    ],
    ...(c.articleUrl ? { button: { label: 'View it on the website', url: c.articleUrl } } : {}),
    footnote: 'You received this because you left a comment on caywoodbrownfoundation.org.',
  })
}
