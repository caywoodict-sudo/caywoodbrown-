import { getPayloadClient } from '@/lib/payload'
import { requireStaff } from '@/lib/staff-auth'

export const dynamic = 'force-dynamic'

const COLUMNS: [key: string, header: string][] = [
  ['volunteerId', 'Volunteer ID'],
  ['status', 'Status'],
  ['fullName', 'Full Name'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['alternativePhone', 'Alternative Phone'],
  ['gender', 'Gender'],
  ['dateOfBirth', 'Date of Birth'],
  ['stateOfOrigin', 'State of Origin'],
  ['lga', 'LGA'],
  ['city', 'City'],
  ['state', 'State'],
  ['residentialAddress', 'Address'],
  ['occupation', 'Occupation'],
  ['organization', 'Organisation'],
  ['highestQualification', 'Highest Qualification'],
  ['courseOfStudy', 'Course of Study'],
  ['institution', 'Institution'],
  ['areasOfInterest', 'Areas of Interest'],
  ['skills', 'Skills'],
  ['availableDays', 'Available Days'],
  ['preferredTime', 'Preferred Time'],
  ['assignedDepartment', 'Assigned Department'],
  ['supervisor', 'Supervisor'],
  ['interviewDate', 'Interview Date'],
  ['emergencyName', 'Emergency Contact'],
  ['emergencyPhone', 'Emergency Phone'],
  ['createdAt', 'Applied On'],
]

function cell(value: unknown): string {
  if (value === null || value === undefined) return ''
  let text = Array.isArray(value) ? value.join('; ') : typeof value === 'object' ? JSON.stringify(value) : String(value)
  // Stop spreadsheet apps from running a cell as a formula.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

/** CSV of volunteer applications for admins and coordinators. ?status= filters. */
export async function GET(req: Request) {
  const payload = await getPayloadClient()
  if (!payload) return new Response('The CMS database is not connected.', { status: 503 })
  const user = await requireStaff(payload, req)
  if (!user) return new Response('Sign in at /admin with an administrator or coordinator account.', { status: 401 })

  const status = new URL(req.url).searchParams.get('status')
  const { docs } = await payload.find({
    collection: 'volunteers',
    where: status ? { status: { equals: status } } : undefined,
    sort: '-createdAt',
    limit: 5000,
    depth: 0,
    pagination: false,
  })

  const lines = [COLUMNS.map(([, header]) => cell(header)).join(',')]
  for (const doc of docs as unknown as Record<string, unknown>[]) {
    lines.push(COLUMNS.map(([key]) => cell(doc[key])).join(','))
  }

  const date = new Date().toISOString().slice(0, 10)
  return new Response('\uFEFF' + lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="volunteers-${status || 'all'}-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
