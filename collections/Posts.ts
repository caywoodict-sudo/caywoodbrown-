import type { CollectionConfig } from 'payload'
import { CMS_TAGS, revalidateHook } from '@/lib/revalidate'
import { formatSlug, isAdmin, isContentEditor, publishedOrStaff } from './hooks'
import { previewUrl } from './preview'

const postPaths = (doc: { slug?: string } | undefined) => ['/blog', `/blog/${doc?.slug ?? ''}`]

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Blog Post & Press Release',
    plural: 'Blog Posts & News',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Website Content',
    defaultColumns: ['title', 'category', '_status', 'publishedAt'],
    description: 'Articles on /blog. Use "Save Draft" to work privately and "Publish" to go live.',
    livePreview: { url: ({ data }) => previewUrl(`/blog/${data?.slug ?? ''}`) },
    preview: (doc) => previewUrl(`/blog/${doc?.slug ?? ''}`),
  },
  versions: {
    drafts: { autosave: { interval: 1500 }, schedulePublish: false },
    maxPerDoc: 25,
  },
  access: {
    read: publishedOrStaff,
    create: isContentEditor,
    update: isContentEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        // Stamp the first publish date and the author automatically.
        if (data._status === 'published' && !data.publishedAt) data.publishedAt = new Date().toISOString()
        if (operation === 'create' && !data.author && req.user) data.author = req.user.id
        return data
      },
    ],
    afterChange: [revalidateHook([CMS_TAGS.posts], postPaths)],
    afterDelete: [revalidateHook([CMS_TAGS.posts], postPaths)],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Article Title',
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
        description: 'Filled from the title if left empty. The article lives at /blog/<slug>.',
      },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Field Stories & Impact', value: 'impact-stories' },
        { label: 'Press Releases & News', value: 'press' },
        { label: 'Cohort Graduations', value: 'graduations' },
        { label: 'Community Outreaches', value: 'outreaches' },
      ],
      label: 'Category',
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        description: 'Set automatically on first publish; change it to back-date an article.',
      },
      label: 'Publish Date',
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
      },
      label: 'Author',
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      label: 'Short Excerpt / Teaser',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Header Photograph',
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Full Article Content',
    },
    {
      name: 'allowComments',
      type: 'checkbox',
      defaultValue: true,
      label: 'Allow public comments on this article',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
