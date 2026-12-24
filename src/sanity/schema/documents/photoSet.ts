import { defineType, defineField, defineArrayMember } from 'sanity'

const caption = defineField({
  name: 'caption',
  title: 'Caption',
  type: 'string',
  description: 'What it shows and where, e.g. The Crooked Spire, Chesterfield. Also read aloud to blind visitors.',
  validation: (rule) => rule.required().warning('Add a caption so everyone knows what this shows.'),
})

export const photoSet = defineType({
  name: 'photoSet',
  title: 'Visual Expressions: Photos & Clips',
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
      title: 'Photos and Clips',
      type: 'array',
      description:
        'Drag in as many photos at once as you like, then drag to reorder. Uploads are public, and photos can carry their location, so remove it first for private places.',
      options: { layout: 'grid' },
      of: [
        defineArrayMember({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true }, fields: [caption] }),
        defineArrayMember({
          name: 'clip',
          title: 'Clip',
          type: 'file',
          description: 'MP4 works in every browser. Keep clips under about 40 MB.',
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
