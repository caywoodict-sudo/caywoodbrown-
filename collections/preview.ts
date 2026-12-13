/**
 * URL the admin opens for "Preview" and live preview. /next/preview checks the
 * editor's admin session, turns on Next.js draft mode and redirects to `path`,
 * so the page renders unpublished changes.
 */
export function previewUrl(path: string) {
  const base = (process.env.NEXT_PUBLIC_SERVER_URL || '').replace(/\/$/, '')
  return `${base}/next/preview?path=${encodeURIComponent(path)}`
}
