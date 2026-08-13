import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'drop',
  title: 'Drop (Editorial)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroMedia',
      title: 'Campaign Hero Media',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'campaignCopy',
      title: 'Campaign Copy',
      type: 'text',
    }),
    defineField({
      name: 'shopifyHandles',
      title: 'Shopify Product Handles',
      description: 'Comma separated handles (e.g. signal-tee-001, static-hoodie-002) mapping to the Shopify store.',
      type: 'string',
    }),
    defineField({
      name: 'status',
      title: 'Drop Status',
      type: 'string',
      options: {
        list: [
          { title: 'Upcoming', value: 'upcoming' },
          { title: 'Live', value: 'live' },
          { title: 'Archived', value: 'archived' },
        ],
      },
      initialValue: 'upcoming',
    }),
    defineField({
      name: 'featured',
      title: 'Featured Drop',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'status',
      media: 'heroMedia',
    },
  },
});
