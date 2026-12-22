import type { CollectionConfig } from 'payload'

export const JobApplications: CollectionConfig = {
  slug: 'job-applications',

  admin: {
    useAsTitle: 'fullname',
    defaultColumns: ['fullname', 'job', 'email', 'status', 'createdAt'],
    group: 'Careers',
  },

  access: {
    // applications are created only through the careers apply endpoint
    read: ({ req }) => Boolean(req.user),
    create: () => false,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [
    {
      name: 'job',
      type: 'relationship',
      relationTo: 'careers',
      required: true,
    },
    {
      name: 'fullname',
      type: 'text',
      required: true,
      label: 'Full Name',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phonenumber',
      type: 'text',
      required: true,
      label: 'Phone Number',
    },
    {
      name: 'experience',
      type: 'text',
      required: true,
      label: 'Years of Experience',
    },
    {
      name: 'currentCtc',
      type: 'text',
      label: 'Current CTC',
    },
    {
      name: 'expectedCtc',
      type: 'text',
      required: true,
      label: 'Expected CTC',
    },
    {
      name: 'noticePeriod',
      type: 'text',
      required: true,
      label: 'Notice Period',
    },
    {
      name: 'address',
      type: 'text',
      label: 'Current Address',
    },
    {
      name: 'linkedin',
      type: 'text',
      label: 'LinkedIn / Portfolio URL',
    },
    {
      name: 'coverLetter',
      type: 'textarea',
      label: 'About Yourself',
    },
    {
      name: 'resume',
      type: 'upload',
      relationTo: 'resumes',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      required: true,
      options: [
        { label: 'New', value: 'new' },
        { label: 'Reviewing', value: 'reviewing' },
        { label: 'Shortlisted', value: 'shortlisted' },
        { label: 'Rejected', value: 'rejected' },
        { label: 'Hired', value: 'hired' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Internal Notes',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
