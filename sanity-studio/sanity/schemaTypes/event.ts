import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'event',
  title: 'Event',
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
      name: 'city',
      title: 'City',
      type: 'reference',
      to: [{ type: 'city' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
    }),
    defineField({
      name: 'venueAddress',
      title: 'Venue Address',
      type: 'string',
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
      name: 'artists',
      title: 'Artists',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'artist' }] }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'genres',
      title: 'Genres',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'genre' }] }],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'poster',
      title: 'Poster Art',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'ticketUrl',
      title: 'Ticket URL',
      type: 'url',
    }),
    defineField({
      name: 'ticketStatus',
      title: 'Ticket Status',
      type: 'string',
      options: {
        list: [
          { title: 'Not Required', value: 'not-required' },
          { title: 'Coming Soon', value: 'coming-soon' },
          { title: 'Available', value: 'available' },
          { title: 'Sold Out', value: 'sold-out' },
        ],
      },
      initialValue: 'not-required',
    }),
    defineField({
      name: 'statusOverride',
      title: 'Status Override (Cancelled)',
      type: 'string',
      options: {
        list: [{ title: 'Cancelled', value: 'cancelled' }],
      },
    }),
    defineField({
      name: 'relatedSchedule',
      title: 'Related Schedule Entry',
      type: 'reference',
      to: [{ type: 'scheduleEntry' }],
    }),
    defineField({
      name: 'relatedSets',
      title: 'Related Sets (Archive)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'set' }] }],
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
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
