import type { CollectionConfig } from 'payload'
import { CMS_TAGS, revalidateHook } from '@/lib/revalidate'
import { isAdmin, isContentEditor } from './hooks'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: {
    singular: 'Beneficiary Testimonial',
    plural: 'Beneficiary Testimonials',
  },
  admin: {
    useAsTitle: 'personName',
    group: 'Website Content',
    defaultColumns: ['personName', 'programLabel', 'featuredOnHome', 'isFeaturedStory', 'sortOrder'],
    description: 'Stories shown in the "Stories of Transformation" section of the home page.',
  },
  access: {
    read: () => true,
    create: isContentEditor,
    update: isContentEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateHook([CMS_TAGS.testimonials], () => ['/'])],
    afterDelete: [revalidateHook([CMS_TAGS.testimonials], () => ['/'])],
  },
  fields: [
    {
      name: 'personName',
      type: 'text',
      required: true,
      label: 'Name as shown (e.g. Blessing E., 22)',
    },
    {
      name: 'roleOrProgram',
      type: 'text',
      required: true,
      label: 'Role / Location (e.g. Office Assistant, Rivers State)',
    },
    {
      name: 'programLabel',
      type: 'text',
      label: 'Programme Label (e.g. Digital Literacy)',
    },
    {
      name: 'location',
      type: 'text',
      defaultValue: 'Port Harcourt, Rivers State',
    },
    {
      name: 'cohortYear',
      type: 'text',
      label: 'Cohort Year (e.g. 2024)',
    },
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      label: 'Testimonial Quote',
      admin: { description: 'Without quotation marks; the site adds them.' },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Without a photo the card shows initials.' },
    },
    {
      name: 'featuredOnHome',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show on the home page',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isFeaturedStory',
      type: 'checkbox',
      defaultValue: false,
      label: 'Use as the large featured story',
      admin: {
        position: 'sidebar',
        description: 'Only one story is featured; if several are ticked, the lowest display order wins.',
      },
    },
    {
      name: 'headline',
      type: 'text',
      label: 'Featured Story Headline',
      admin: { condition: (data) => Boolean(data?.isFeaturedStory) },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 100,
      label: 'Display Order',
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
