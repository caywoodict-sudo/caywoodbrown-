import type { CollectionConfig } from 'payload'
import { cloudinary, isCloudinaryConfigured } from '@/lib/cloudinary'

const localImageSizes = [
  { name: 'thumbnail', width: 400, height: 300, position: 'centre' as const },
  { name: 'card', width: 768, height: 512, position: 'centre' as const },
  { name: 'feature', width: 1200, height: 800, position: 'centre' as const },
]

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Media Asset',
    plural: 'Media Library & Assets',
  },
  admin: {
    group: 'Media',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  // With Cloudinary configured (production), files live only on Cloudinary: the
  // server disk is read-only/ephemeral on Vercel, so nothing is written locally.
  // Without it (local dev), Payload stores files and resized copies in ./media.
  upload: {
    staticDir: 'media',
    disableLocalStorage: isCloudinaryConfigured,
    imageSizes: isCloudinaryConfigured ? [] : localImageSizes,
    adminThumbnail: ({ doc }) =>
      (doc.cloudinaryUrl as string) ||
      ((doc.sizes as { thumbnail?: { url?: string } } | undefined)?.thumbnail?.url ?? null) ||
      (doc.url as string) ||
      null,
    mimeTypes: ['image/*', 'application/pdf'],
  },
  hooks: {
    afterRead: [
      ({ doc }) => {
        // Point the file URL at Cloudinary so the site and admin load the CDN copy.
        if (doc?.cloudinaryUrl) doc.url = doc.cloudinaryUrl
        return doc
      },
    ],
    beforeChange: [
      async ({ req, data }) => {
        const file = (req as any).file
        if (file?.data && isCloudinaryConfigured) {
          try {
            const uploadResult: any = await new Promise((resolve, reject) => {
              const stream = cloudinary.uploader.upload_stream(
                {
                  folder: 'caywood-brown/media',
                  public_id: file.name ? file.name.replace(/\.[^/.]+$/, '') : undefined,
                  resource_type: 'auto',
                },
                (error, result) => {
                  if (error) reject(error)
                  else resolve(result)
                }
              )
              stream.end(file.data)
            })
            if (uploadResult?.secure_url) {
              data.url = uploadResult.secure_url
              data.cloudinaryUrl = uploadResult.secure_url
            }
          } catch (err) {
            console.error('[Cloudinary] Upload failed during media save:', err)
            // With local storage disabled the file would be lost, so stop the save
            // and show the error in the admin instead.
            if (isCloudinaryConfigured) {
              throw new Error('Uploading the file to Cloudinary failed. Please try again.')
            }
          }
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt Text (for accessibility)',
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Photo Caption / Credit',
    },
    {
      name: 'cloudinaryUrl',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
      label: 'Cloudinary CDN URL',
    },
  ],
}
