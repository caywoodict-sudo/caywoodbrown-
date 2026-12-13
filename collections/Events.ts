import type { CollectionConfig } from 'payload'
import { CMS_TAGS, revalidateHook } from '@/lib/revalidate'
import { formatSlug, isAdmin, isContentEditor, publishedOrStaff } from './hooks'
import { previewUrl } from './preview'

const eventPaths = (doc: { slug?: string } | undefined) => ['/', '/events', `/events/${doc?.slug ?? ''}`]

export const Events: CollectionConfig = {
  slug: 'events',
  labels: {
    singular: 'Event & Outreach',
    plural: 'Events & Outreaches',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Website Content',
    defaultColumns: ['title', 'category', 'eventDate', '_status', 'featuredOnHome'],
    description: 'Events and outreaches on /events. Each published event gets a page at /events/<slug>.',
    livePreview: { url: ({ data }) => previewUrl(`/events/${data?.slug ?? ''}`) },
    preview: (doc) => previewUrl(`/events/${doc?.slug ?? ''}`),
  },
  versions: {
    drafts: { autosave: { interval: 1500 } },
    maxPerDoc: 25,
  },
  hooks: {
    afterChange: [revalidateHook([CMS_TAGS.events], eventPaths)],
    afterDelete: [revalidateHook([CMS_TAGS.events], eventPaths)],
  },
  access: {
    read: publishedOrStaff,
    create: isContentEditor,
    update: isContentEditor,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Event Title',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'URL Slug',
      hooks: { beforeValidate: [formatSlug('title')] },
      admin: {
        position: 'sidebar',
        description: 'Filled from the title if left empty.',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Subtitle',
    },
    {
      name: 'badgeText',
      type: 'text',
      label: 'Badge Text (e.g. High-Level Policy Recap)',
      admin: { position: 'sidebar' },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Health Campaign & Immunization', value: 'health' },
        { label: 'Public Health Policy & Advocacy', value: 'advocacy' },
        { label: 'Humanitarian Relief & IDP Outreach', value: 'relief' },
        { label: 'Skills Camp & Bootcamps', value: 'skills' },
        { label: 'Community Outreaches', value: 'outreach' },
      ],
      label: 'Event Category',
    },
    {
      name: 'eventDate',
      type: 'date',
      required: true,
      label: 'Event Date',
    },
    {
      name: 'location',
      type: 'text',
      required: true,
      label: 'Location (e.g. Abuja Outreach, Port Harcourt HQ)',
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      label: 'Executive Summary',
    },
    {
      name: 'body',
      type: 'textarea',
      label: 'Full Recap',
      admin: { description: 'Separate paragraphs with a blank line.' },
    },
    {
      name: 'keyActivities',
      type: 'array',
      label: 'Key Activities / Highlights',
      fields: [{ name: 'text', type: 'text', required: true, label: 'Activity' }],
    },
    {
      name: 'collaborators',
      type: 'array',
      label: 'Collaborators & Partners',
      fields: [{ name: 'name', type: 'text', required: true, label: 'Organisation' }],
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Primary Cover Photograph',
    },
    {
      name: 'featuredOnHome',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
      label: 'Feature on Homepage',
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Event Photo Gallery',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Photograph',
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Photo Caption',
        },
      ],
    },
  ],
}
