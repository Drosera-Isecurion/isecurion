import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',

  admin: {
    useAsTitle: 'filename',
    defaultColumns: ['alt', 'filename', 'mimeType'],
  },

  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  upload: {
    staticDir: '/var/lib/isecurion/payload-media',
    mimeTypes: ['image/*'],

  },

  hooks: {
    beforeValidate: [
      async ({ data, req, originalDoc }) => {
        if (!data?.filename) return data

        const existingMedia = await req.payload.find({
          collection: 'media',
          where: {
            filename: {
              equals: data.filename,
            },
          },
          limit: 1,
          depth: 0,
          overrideAccess: true,
        })

        const duplicate = existingMedia.docs.find(
          (media) => media.id !== originalDoc?.id,
        )

        if (duplicate) {
          throw new Error(
            `An image with filename "${data.filename}" already exists.`,
          )
        }

        return data
      },
    ],
  },

  fields: [
    {
      name: 'alt',
      type: 'text',
    }
  ]
}
