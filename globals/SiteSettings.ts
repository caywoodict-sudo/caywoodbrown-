import type { GlobalConfig } from 'payload'
import { CMS_TAGS, revalidateHook } from '@/lib/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site & Organization Settings',
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user && (user.role === 'admin' || user.role === 'editor')),
  },
  admin: {
    group: 'Settings',
    description: 'Contact details, bank account and social links shown in the footer, contact page and donate page.',
  },
  hooks: {
    // Contact details appear on every page, so refresh the whole site layout.
    afterChange: [revalidateHook([CMS_TAGS.settings], () => ['/'])],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General Information',
          fields: [
            {
              name: 'foundationName',
              type: 'text',
              defaultValue: 'Caywood Brown Foundation',
              required: true,
              label: 'Organization Name',
            },
            {
              name: 'cacRegistration',
              type: 'text',
              defaultValue: 'RC: 0022482',
              label: 'CAC Registration Number',
            },
            {
              name: 'officialEmail',
              type: 'email',
              defaultValue: 'caywoodbrowndocs@gmail.com',
              required: true,
              label: 'Official Documents & Secretariat Email',
            },
            {
              name: 'secondaryEmail',
              type: 'email',
              defaultValue: 'caywoodbrownfoundation@gmail.com',
              label: 'General Enquiries Email (shown on the contact page)',
            },
            {
              name: 'officialPhone',
              type: 'text',
              defaultValue: '08038817059',
              required: true,
              label: 'Primary Contact Phone',
            },
            {
              name: 'abujaAddress',
              type: 'textarea',
              defaultValue: '883 Olu Awotesu Street, Jabi, Abuja, Nigeria',
              required: true,
              label: 'Abuja Office Address',
            },
            {
              name: 'portHarcourtAddress',
              type: 'textarea',
              defaultValue: 'Close B, 1 IPIC Estate, off Akpajo Elelenwo, Port Harcourt, Rivers State',
              required: true,
              label: 'Port Harcourt HQ Address',
            },
          ],
        },
        {
          label: 'Mission, Vision & Core Values',
          fields: [
            {
              name: 'mission',
              type: 'textarea',
              defaultValue: 'To improve lives & promote sustainable community development through impactful interventions in healthcare, education, agriculture, entrepreneurship & social empowerment.',
              required: true,
              label: 'Official Mission Statement',
            },
            {
              name: 'vision',
              type: 'textarea',
              defaultValue: 'To Build Healthy, Empowered, Educated And Economically Productive Communities Where Individuals Can Achieve Their Full Potential.',
              required: true,
              label: 'Official Vision Statement',
            },
            {
              name: 'coreValues',
              type: 'array',
              label: 'Official Core Values (8 Pillars)',
              defaultValue: [
                { value: 'Integrity' },
                { value: 'Accountability' },
                { value: 'Compassion' },
                { value: 'Excellence' },
                { value: 'Inclusivity' },
                { value: 'Innovation' },
                { value: 'Sustainability' },
                { value: 'Service to Humanity' },
              ],
              fields: [
                {
                  name: 'value',
                  type: 'text',
                  required: true,
                  label: 'Value Name',
                },
              ],
            },
          ],
        },
        {
          label: 'Banking & Donations',
          fields: [
            {
              name: 'bankName',
              type: 'text',
              defaultValue: 'Union Bank',
              label: 'Primary Bank Name',
            },
            {
              name: 'accountName',
              type: 'text',
              defaultValue: 'CAYWOOD BROWN FOUNDATION',
              label: 'Account Name',
            },
            {
              name: 'accountNumber',
              type: 'text',
              defaultValue: '0056692414',
              label: 'NUBAN Account Number',
              admin: {
                description: 'Shown on the donate, home and FAQ pages. Double-check every digit before saving.',
              },
              validate: (value: string | null | undefined) =>
                !value || /^\d{10}$/.test(value) ? true : 'A NUBAN account number has exactly 10 digits.',
            },
            {
              name: 'donationInstructions',
              type: 'textarea',
              defaultValue: 'After initiating a transfer, kindly email your payment confirmation or teller reference to caywoodbrowndocs@gmail.com for an official tax receipt.',
              label: 'Donation Remittance Instructions',
            },
          ],
        },
        {
          label: 'Social Media & Links',
          fields: [
            {
              name: 'facebookUrl',
              type: 'text',
              defaultValue: 'https://facebook.com/caywoodbrownfoundation',
              label: 'Facebook Page URL',
            },
            {
              name: 'twitterUrl',
              type: 'text',
              label: 'X (Twitter) Profile URL',
            },
            {
              name: 'instagramUrl',
              type: 'text',
              defaultValue: 'https://instagram.com/caywoodbrownfoundation',
              label: 'Instagram Profile URL',
            },
            {
              name: 'linkedinUrl',
              type: 'text',
              defaultValue: 'https://linkedin.com/company/caywood-brown-foundation',
              label: 'LinkedIn Organization URL',
            },
            {
              name: 'youtubeUrl',
              type: 'text',
              label: 'YouTube Channel URL',
            },
          ],
        },
      ],
    },
  ],
}
