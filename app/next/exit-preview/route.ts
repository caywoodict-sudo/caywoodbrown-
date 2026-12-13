import { draftMode } from 'next/headers'
import { NextResponse } from 'next/server'

// POST from the preview banner's form; turns draft mode off and returns home.
export async function POST(request: Request) {
  ;(await draftMode()).disable()
  const referer = request.headers.get('referer')
  let back = '/'
  if (referer) {
    try {
      const url = new URL(referer)
      if (url.origin === new URL(request.url).origin) back = url.pathname
    } catch {}
  }
  return NextResponse.redirect(new URL(back, request.url), 303)
}
