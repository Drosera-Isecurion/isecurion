import type { CollectionConfig } from 'payload'
import { applyForCareer, getAllCareers, getCareerBySlug } from '@/controller/careers.controller'

export const Careers: CollectionConfig = {
  slug: 'careers',

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'department', 'location', 'status', 'updatedAt'],
  },

  access: {
    read: ({ req }) => {
      if (req.user) {
        return true
      }

      return {
        status: {
          equals: 'published',
        },
      }
    },

    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [
    // card details (careers listing)
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Job Title',
      admin: {
        description: 'Example: Red Team Operator (Fresher)',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'URL id, e.g. red-team-operator-fresher. Leave empty to generate from the title; spaces and symbols are converted automatically.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            const source =
              typeof value === 'string' && value.trim()
                ? value
                : (data?.title as string | undefined)
            if (!source) return value
            return source
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-+|-+$/g, '')
          },
        ],
      },
    },
    {
      name: 'jobdescription',
      type: 'textarea',
      required: true,
      label: 'Job Description',
      admin: {
        description: 'Short summary shown on the careers listing card',
      },
    },
    {
      name: 'department',
      type: 'text',
      required: true,
      label: 'Department / Role Category',
      admin: {
        description: 'Example: SECURITY CONSULTANT',
      },
    },
    {
      name: 'location',
      type: 'text',
      required: true,
      admin: {
        description: 'Example: Pune, India',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'workMode',
          type: 'select',
          required: true,
          defaultValue: 'onsite',
          label: 'Work Mode',
          options: [
            { label: 'Onsite', value: 'onsite' },
            { label: 'Remote', value: 'remote' },
            { label: 'Hybrid', value: 'hybrid' },
          ],
        },
        {
          name: 'employmentType',
          type: 'select',
          required: true,
          defaultValue: 'full-time',
          label: 'Employment Type',
          options: [
            { label: 'Full Time', value: 'full-time' },
            { label: 'Part Time', value: 'part-time' },
            { label: 'Contract', value: 'contract' },
            { label: 'Internship', value: 'internship' },
          ],
        },
      ],
    },
    {
      name: 'experience',
      type: 'text',
      label: 'Experience Level',
      admin: {
        description: 'Example: Entry level (Fresher)',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      required: true,
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      label: 'Display Order',
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first',
      },
    },

    // job detail page

    {
      name: 'aboutRole',
      type: 'textarea',
      label: 'About the Role',
    },
    {
      name: 'responsibilities',
      type: 'array',
      label: 'Responsibilities',
      fields: [
        {
          name: 'item',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'requirements',
      type: 'array',
      label: 'Requirements',
      fields: [
        {
          name: 'item',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'niceToHave',
      type: 'array',
      label: 'Nice to Have',
      fields: [
        {
          name: 'item',
          type: 'text',
          required: true,
        },
      ],
    },
  ],

  endpoints: [
    {
      path: '/get-all',
      method: 'get',
      handler: getAllCareers,
    },
    {
      path: '/slug/:slug',
      method: 'get',
      handler: getCareerBySlug,
    },
    {
      path: '/slug/:slug/apply',
      method: 'post',
      handler: applyForCareer,
    },
  ],
}
