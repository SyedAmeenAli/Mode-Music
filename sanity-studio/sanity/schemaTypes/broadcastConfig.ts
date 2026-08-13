import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'broadcastConfig',
  title: 'Broadcast Configuration',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Main Station Settings',
      readOnly: true,
    }),
    defineField({
      name: 'primaryScheduledTransmission',
      title: 'Currently Active Schedule Entry',
      description: 'Points to the Schedule Entry that is currently acting as the Live Broadcast.',
      type: 'reference',
      to: [{ type: 'scheduleEntry' }],
    }),
    defineField({
      name: 'manualStatusOverride',
      title: 'Manual Status Override',
      type: 'string',
      options: {
        list: [
          { title: 'Auto (Based on Schedule)', value: 'auto' },
          { title: 'Force LIVE', value: 'live' },
          { title: 'Force OFFLINE', value: 'offline' },
        ],
      },
      initialValue: 'auto',
    }),
    defineField({
      name: 'youtubeLiveIdOverride',
      title: 'YouTube Live ID Override',
      description: 'Overrides the YouTube ID from the schedule entry if needed immediately.',
      type: 'string',
    }),
    defineField({
      name: 'offlinePoster',
      title: 'Offline / Standby Poster',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'offlineMessage',
      title: 'Offline Message',
      type: 'string',
      initialValue: 'NO SIGNAL.',
    }),
    defineField({
      name: 'emergencyMessage',
      title: 'Emergency Ticker Message',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
});
