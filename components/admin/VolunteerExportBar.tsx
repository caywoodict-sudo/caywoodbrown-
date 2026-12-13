'use client'

import { useSearchParams } from 'next/navigation'

// Shown above the volunteer list: download the (filtered) list as CSV, or open
// a print-friendly register.
export function VolunteerExportBar() {
  const params = useSearchParams()
  const status = params.get('where[status][equals]') ?? ''
  const query = status ? `?status=${encodeURIComponent(status)}` : ''
  const button: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 14px',
    borderRadius: 8,
    border: '1px solid var(--theme-elevation-200)',
    background: 'var(--theme-elevation-50)',
    color: 'inherit',
    textDecoration: 'none',
    fontSize: 13,
    fontWeight: 600,
  }
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '0 0 16px' }}>
      <a href={`/api/site/volunteers/export${query}`} style={button}>
        Download CSV{status ? ` (${status})` : ''}
      </a>
      <a href={`/volunteer/responses${query}`} target="_blank" rel="noreferrer" style={button}>
        Open printable register ↗
      </a>
    </div>
  )
}
