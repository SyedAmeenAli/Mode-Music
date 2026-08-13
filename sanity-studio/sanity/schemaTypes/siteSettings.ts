import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Global Site Settings',
      readOnly: true,
    }),
    defineField({
      name: 'brandName',
      title: 'Brand Name',
      type: 'string',
      initialValue: 'MODE',
    }),
    defineField({
      name: 'primaryTagline',
      title: 'Primary Tagline',
      type: 'string',
      initialValue: 'INDIA IN THE MIX.',
    }),
    defineField({
      name: 'defaultSeoDescription',
      title: 'Default SEO Description',
      type: 'text',
    }),
    defineField({
      name: 'socialUrls',
      title: 'Social URLs',
      type: 'object',
      fields: [
        { name: 'instagram', type: 'url', title: 'Instagram' },
        { name: 'youtube', type: 'url', title: 'YouTube' },
        { name: 'soundcloud', type: 'url', title: 'SoundCloud' },
      ],
    }),
    defineField({
      name: 'submissionEnabled',
      title: 'Enable Mix Submissions',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'shopEnabled',
      title: 'Enable Shop',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'membershipEnabled',
      title: 'Enable Memberships',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
});
