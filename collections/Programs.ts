import type { CollectionConfig } from 'payload'
import { CMS_TAGS, revalidateHook } from '@/lib/revalidate'
import { formatSlug, isAdmin, isContentEditor, publishedOrStaff } from './hooks'
import { previewUrl } from './preview'

export const Programs: CollectionConfig = {
  slug: 'programs',
  labels: {
    singular: 'Program / Initiative',
    plural: 'Programs & Initiatives',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Website Content',
    defaultColumns: ['title', 'pillarLabel', 'status', '_status', 'sortOrder', 'updatedAt'],
    description: 'Programmes listed on /programs. Each programme also gets its own page at /programs/<slug>.',
    livePreview: { url: ({ data }) => previewUrl(`/programs/${data?.slug ?? ''}`) },
    preview: (doc) => previewUrl(`/programs/${doc?.slug ?? ''}`),
  },
  versions: {
    drafts: { autosave: { interval: 1500 } },
    maxPerDoc: 25,
  },
  access: {
    read: publishedOrStaff,
    create: isContentEditor,
    update: isContentEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateHook([CMS_TAGS.programs], (doc) => ['/programs', `/programs/${doc?.slug}`])],
    afterDelete: [revalidateHook([CMS_TAGS.programs], (doc) => ['/programs', `/programs/${doc?.slug}`])],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Program Title',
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
        description: 'Filled from the title if left empty. The page lives at /programs/<slug>.',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 100,
      label: 'Display Order',
      admin: { position: 'sidebar', description: 'Lower numbers appear first on /programs.' },
    },
    {
      name: 'thematicPillar',
      type: 'select',
      required: true,
      options: [
        { label: 'Healthcare Development', value: 'healthcare' },
        { label: 'Education & Human Development', value: 'education' },
        { label: 'SMEs & Economic Empowerment', value: 'smes-economic' },
        { label: 'Digital Economy & Computer Literacy', value: 'digital-economy' },
        { label: 'Creative Arts & Music Training', value: 'music' },
        { label: 'Youth Rehabilitation & Recovery', value: 'rehabilitation' },
        { label: 'Volunteerism Academy & Internships', value: 'volunteerism' },
        { label: 'Youth Health Awareness & Routine Immunization', value: 'health' },
        { label: 'Her Voice, Her Power (Girl Child Advocacy)', value: 'advocacy' },
      ],
      label: 'Thematic Intervention Pillar',
    },
    {
      name: 'pillarLabel',
      type: 'text',
      label: 'Card Badge Label',
      admin: { description: 'Short label on the programme card, e.g. "Digital Inclusion".' },
    },
    {
      name: 'status',
      type: 'select',
      // Drafts add a _status field whose type Payload names enum_programs_status,
      // the name this field used to have. Give this field its own type name.
      enumName: ({ tableName }) => `enum_${tableName}_cohort_status`,
      defaultValue: 'active',
      options: [
        { label: 'Enrollment Open', value: 'active' },
        { label: 'Upcoming Cohort', value: 'upcoming' },
        { label: 'In Progress / Ongoing', value: 'in-progress' },
        { label: 'Archived / Completed', value: 'archived' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Archived programmes are hidden from /programs.',
      },
      label: 'Cohort Status',
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      label: 'Executive Summary',
    },
    {
      name: 'highlights',
      type: 'array',
      label: 'Card Highlights',
      maxRows: 4,
      admin: { description: 'Up to four short bullet points shown on the programme card.' },
      fields: [{ name: 'text', type: 'text', required: true, label: 'Highlight' }],
    },
    {
      name: 'partner',
      type: 'text',
      label: 'Institutional Partner (e.g. Google, NLNG, Rivers State Govt, PHCCIMA)',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Featured Hero Photograph',
    },
    {
      name: 'modules',
      type: 'array',
      label: 'Curriculum Modules / Syllabus',
      fields: [
        {
          name: 'moduleNumber',
          type: 'text',
          required: true,
          label: 'Module Code (e.g. Module 01)',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Module Title',
        },
        {
          name: 'duration',
          type: 'text',
          label: 'Duration (e.g. Weeks 1 - 2)',
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
          label: 'Module Content Overview',
        },
        {
          name: 'learningOutcomes',
          type: 'array',
          label: 'Key Learning Outcomes',
          fields: [
            {
              name: 'outcome',
              type: 'text',
              label: 'Outcome Description',
            },
          ],
        },
      ],
    },
  ],
}
