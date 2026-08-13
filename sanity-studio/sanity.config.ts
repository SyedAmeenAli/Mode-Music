import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './sanity/schemaTypes';

export default defineConfig({
  name: 'default',
  title: 'MODE Sanity Studio',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Programming')
              .child(
                S.list()
                  .title('Programming')
                  .items([
                    S.documentTypeListItem('scheduleEntry').title('Schedule'),
                    S.documentTypeListItem('broadcastConfig').title('Broadcast Config'),
                    S.documentTypeListItem('event').title('Events'),
                  ])
              ),
            S.listItem()
              .title('Archive')
              .child(
                S.list()
                  .title('Archive')
                  .items([
                    S.documentTypeListItem('set').title('Sets'),
                  ])
              ),
            S.listItem()
              .title('Culture')
              .child(
                S.list()
                  .title('Culture')
                  .items([
                    S.documentTypeListItem('artist').title('Artists'),
                    S.documentTypeListItem('genre').title('Genres'),
                    S.documentTypeListItem('city').title('Cities'),
                  ])
              ),
            S.listItem()
              .title('Commerce Editorial')
              .child(
                S.list()
                  .title('Commerce')
                  .items([
                    S.documentTypeListItem('drop').title('Drops'),
                  ])
              ),
            S.divider(),
            S.listItem()
              .title('Site Settings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
