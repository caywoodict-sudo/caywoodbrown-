// Shared by server and client code: no server-only imports here.

export type SiteSettings = {
  foundationName: string
  cacRegistration: string
  officialEmail: string
  secondaryEmail: string
  officialPhone: string
  abujaAddress: string
  portHarcourtAddress: string
  mission: string
  vision: string
  coreValues: string[]
  bankName: string
  accountName: string
  accountNumber: string
  donationInstructions: string
  social: { facebook?: string; twitter?: string; instagram?: string; linkedin?: string; youtube?: string }
}

// What the site displayed before the CMS was connected.
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  foundationName: 'Caywood Brown Foundation',
  cacRegistration: 'RC: 0022482',
  officialEmail: 'caywoodbrowndocs@gmail.com',
  secondaryEmail: 'caywoodbrownfoundation@gmail.com',
  officialPhone: '08038817059',
  abujaAddress: '883 Olu Awotesu Street, Jabi, Abuja, Nigeria',
  portHarcourtAddress: 'Close B, 1 IPIC Estate, off Akpajo Elelenwo, Port Harcourt, Rivers State',
  mission:
    'To improve lives & promote sustainable community development through impactful interventions in healthcare, education, agriculture, entrepreneurship & social empowerment.',
  vision:
    'To Build Healthy, Empowered, Educated And Economically Productive Communities Where Individuals Can Achieve Their Full Potential.',
  coreValues: ['Integrity', 'Accountability', 'Compassion', 'Excellence', 'Inclusivity', 'Innovation', 'Sustainability', 'Service to Humanity'],
  bankName: 'Union Bank',
  accountName: 'CAYWOOD BROWN FOUNDATION',
  accountNumber: '0056692414',
  donationInstructions:
    'After initiating a transfer, kindly email your payment confirmation or teller reference to caywoodbrowndocs@gmail.com for an official tax receipt.',
  social: {
    facebook: 'https://facebook.com/caywoodbrownfoundation',
    instagram: 'https://instagram.com/caywoodbrownfoundation',
    linkedin: 'https://linkedin.com/company/caywood-brown-foundation',
  },
}

/** "08038817059" -> { display: "(+234) 803 881 7059", tel: "+2348038817059" } */
export function formatNigerianPhone(raw: string) {
  const digits = raw.replace(/\D/g, '')
  const national = digits.startsWith('234') ? digits.slice(3) : digits.replace(/^0/, '')
  if (national.length !== 10) return { display: raw, tel: raw.replace(/[^\d+]/g, '') }
  return {
    display: `(+234) ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`,
    tel: `+234${national}`,
  }
}
