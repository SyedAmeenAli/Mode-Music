import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'scheduleEntry',
  title: 'Schedule Entry',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'artists',
      title: 'Artists',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'artist' }] }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'reference',
      to: [{ type: 'city' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'genres',
      title: 'Genres',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'genre' }] }],
    }),
    defineField({
      name: 'startAt',
      title: 'Start Time',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'endAt',
      title: 'End Time',
      type: 'datetime',
    }),
    defineField({
      name: 'youtubeId',
      title: 'YouTube ID (For Live)',
      type: 'string',
    }),
    defineField({
      name: 'poster',
      title: 'Poster Art',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'statusOverride',
      title: 'Status Override',
      type: 'string',
      options: {
        list: [
          { title: 'Cancelled', value: 'cancelled' },
        ],
      },
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'note',
      title: 'Editorial Note',
      type: 'string',
    }),
    defineField({
      name: 'relatedEvent',
      title: 'Related Event',
      type: 'reference',
      to: [{ type: 'event' }],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'startAt',
      media: 'poster',
    },
  },
});
