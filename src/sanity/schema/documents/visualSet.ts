import { defineType, defineField, defineArrayMember } from 'sanity'

const caption = defineField({
  name: 'caption',
  title: 'Caption',
  type: 'string',
  description: 'What it shows and where, e.g. The Crooked Spire, Chesterfield. Also read aloud to blind visitors.',
  validation: (rule) => rule.required().warning('Add a caption so everyone knows what this shows.'),
})

export const visualSet = defineType({
  name: 'visualSet',
  title: 'Visual Expressions: Photos & Videos',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'A subject or place, e.g. Landscapes, Buildings, Lagos.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Introduction',
      type: 'text',
      rows: 2,
      description: 'Optional. One or two sentences.',
    }),
    defineField({
      name: 'shots',
      title: 'Photos and Videos',
      type: 'array',
      description:
        'Drag in as many photos and videos as you like, then drag to reorder. Uploads are public and can carry their location, so remove it first for private places.',
      options: { layout: 'grid' },
      of: [
        defineArrayMember({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true }, fields: [caption] }),
        defineArrayMember({
          name: 'video',
          title: 'Video',
          type: 'file',
          description: 'MP4 (H.264), under about 40 MB. Add longer videos as a Project titled Visual Expressions Volume 2, 3 and so on.',
          options: { accept: 'video/mp4' },
          fields: [caption],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      description: 'Lower numbers show up first.',
      initialValue: 0,
    }),
  ],
  preview: { select: { title: 'title', media: 'shots.0' } },
})
