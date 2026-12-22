import path from 'path'
import type { CollectionConfig } from 'payload'

// Private upload collection for candidate resumes.
// Files are only served to logged-in admins via /api/resumes/file/<filename>.
export const Resumes: CollectionConfig = {
  slug: 'resumes',

  admin: {
    useAsTitle: 'filename',
    group: 'Careers',
  },

  access: {
    // public uploads happen only through the careers apply endpoint (overrideAccess)
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  upload: {
    staticDir: path.resolve(process.cwd(), 'uploads/resumes'),
    mimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
  },

  fields: [],
}
