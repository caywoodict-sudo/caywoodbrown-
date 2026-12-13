/* eslint-disable @next/next/no-img-element */
// Login and create-first-user screen logo.
export function Logo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <img src="/images/caywood-logo-nav.png" alt="Caywood Brown Foundation" width={150} height={109} />
      <span style={{ fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7 }}>
        Website &amp; Volunteer Admin
      </span>
    </div>
  )
}
