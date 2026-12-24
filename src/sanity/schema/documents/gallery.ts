import { defineType, defineField, defineArrayMember } from 'sanity'

// Every shot carries the same details, whether it is a photo or a video.
const details = [
  defineField({
    name: 'caption',
    title: 'Name',
    type: 'string',
    description: 'What it shows, e.g. The Crooked Spire. Also read aloud to blind visitors.',
    validation: (rule) => rule.required().warning('Add a name so everyone knows what this shows.'),
  }),
  defineField({
    name: 'category',
    title: 'Category',
    type: 'string',
    description: 'Visitors can filter by this.',
    options: { list: ['Landscapes', 'Buildings', 'Nature', 'People', 'Film frames'], layout: 'radio' },
  }),
  defineField({ name: 'place', title: 'Place', type: 'string', description: 'Optional, e.g. Chesterfield.' }),
  defineField({ name: 'year', title: 'Year', type: 'string', description: 'Optional.' }),
]

export const gallery = defineType({
  name: 'gallery',
  title: 'Visual Expressions: Photos & Videos',
  type: 'document',
  fields: [
    defineField({
      name: 'shots',
      title: 'Photos and Videos',
      type: 'array',
      description:
        'Drag in as many photos and videos as you like at once. The order here is the order of the slideshow, so drag the best to the front. Click one to name it. Uploads are public and can carry their location, so remove it first for private places.',
      options: { layout: 'grid' },
      of: [
        defineArrayMember({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true }, fields: details }),
        defineArrayMember({
          name: 'video',
          title: 'Video',
          type: 'file',
          description: 'MP4 (H.264), under about 40 MB.',
          options: { accept: 'video/mp4' },
          fields: details,
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { select: { media: 'shots.0' }, prepare: ({ media }) => ({ title: 'All photos and videos', media }) },
})
