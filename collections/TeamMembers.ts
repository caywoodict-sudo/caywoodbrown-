import type { CollectionConfig } from 'payload'
import { CMS_TAGS, revalidateHook } from '@/lib/revalidate'
import { isAdmin, isContentEditor } from './hooks'

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: {
    singular: 'Team Member',
    plural: 'Leadership & Team',
  },
  admin: {
    useAsTitle: 'name',
    group: 'Website Content',
    defaultColumns: ['name', 'role', 'visible', 'sortOrder'],
    description: 'People shown on the /team page.',
  },
  access: {
    read: ({ req: { user } }) => (user ? true : { visible: { equals: true } }),
    create: isContentEditor,
    update: isContentEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateHook([CMS_TAGS.team], () => ['/team'])],
    afterDelete: [revalidateHook([CMS_TAGS.team], () => ['/team'])],
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Full Name' },
    { name: 'role', type: 'text', required: true, label: 'Role / Title' },
    { name: 'bio', type: 'textarea', label: 'Short Bio' },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Portrait photo (3:4 works best). Without one, initials are shown.' },
    },
    {
      name: 'email',
      type: 'email',
      label: 'Contact Email',
      admin: { description: 'Used for the "Contact Office" link. Leave empty to use the official email.' },
    },
    { name: 'location', type: 'text', defaultValue: 'Rivers State, NG' },
    {
      name: 'visible',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show on the team page',
      admin: { position: 'sidebar' },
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
