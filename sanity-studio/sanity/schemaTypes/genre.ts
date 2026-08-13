import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'genre',
  title: 'Genre',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'visualMode',
      title: 'Visual Mode',
      type: 'string',
      options: {
        list: [
          { title: 'Breathing', value: 'breathing' },
          { title: 'Grid', value: 'grid' },
          { title: 'Split', value: 'split' },
          { title: 'Distortion', value: 'distortion' },
          { title: 'Blur', value: 'blur' },
          { title: 'Vibration', value: 'vibration' },
          { title: 'Asymmetric', value: 'asymmetric' },
          { title: 'Radial', value: 'radial' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Curated Order',
      type: 'number',
    }),
    defineField({
      name: 'relatedGenres',
      title: 'Related Genres',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'genre' }] }],
    }),
  ],
  orderings: [
    {
      title: 'Curated Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'visualMode',
    },
  },
});
