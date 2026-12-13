import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'

// Opened by the admin's "Preview" button and live-preview pane. Only signed-in
// CMS users get draft mode; everyone else is turned away.
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path') ?? '/'

  // Same-site paths only, so this can't be used as an open redirect.
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) {
    return new Response('Invalid preview path', { status: 400 })
  }

  const payload = await getPayloadClient()
  if (!payload) return new Response('The CMS database is not connected.', { status: 503 })

  const { user } = await payload.auth({ headers: request.headers })
  if (!user) {
    redirect(`/admin/login?redirect=${encodeURIComponent(`/next/preview?path=${path}`)}`)
  }

  ;(await draftMode()).enable()
  redirect(path)
}
