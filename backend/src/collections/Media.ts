import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',

  admin: {
    useAsTitle: 'filePath',
    defaultColumns: ['filePath'],
  },

  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [
    {
      name: 'filePath',
      type: 'text',
      required: true,
      label: 'File Path',
      admin: {
        description:
          'Enter a path such as frontend/src/assets/casestudies/image.png.',
      },
    },
  ],
}
