import { defineType, defineField } from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'group',
      title: 'Where It Appears',
      type: 'string',
      options: {
        list: [
          { title: 'Full screen on the home page', value: 'feature' },
          { title: 'Also directed', value: 'directed' },
          { title: 'Shot', value: 'shot' },
          { title: 'Produced', value: 'produced' },
        ],
        layout: 'radio',
      },
      description: 'If empty, the role decides.',
    }),
    defineField({
      name: 'summary',
      title: 'Short Summary',
      type: 'text',
      rows: 2,
      description: 'One or two sentences for the home page and search results.',
      validation: (rule) => rule.max(160).warning('Search results cut longer summaries.'),
    }),
    defineField({
      name: 'credits',
      title: 'Credits',
      type: 'array',
      description: 'The full crew, in the order they appear on the film page.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'role', title: 'Credit', type: 'string', description: 'e.g. directed by', validation: (rule) => rule.required() }),
            defineField({ name: 'names', title: 'Names', type: 'string', validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'names', subtitle: 'role' } },
        },
      ],
    }),
    defineField({
      name: 'description',
      title: 'Project Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'format',
      title: 'Format',
      type: 'string',
      description: 'A visual piece stays out of the film list. Add its video to Visual Expressions instead.',
      options: { list: ['Short film', 'Music video', 'Documentary', 'Visual piece'] },
    }),
    defineField({
      name: 'minutes',
      title: 'Running Time (minutes)',
      type: 'number',
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL (mp4)',
      type: 'url',
      description: 'A direct link to an mp4 video file. e.g. a CDN link.',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'url',
      description: 'A direct link to a YouTube video. Used for full video preview.',
    }),
    defineField({
      name: 'videoFile',
      title: 'Video File',
      type: 'file',
      options: { accept: 'video/*' },
      description: 'Upload an mp4 video file directly.',
    }),
    defineField({
      name: 'trailerVideoUrl',
      title: 'Trailer Video URL (mp4)',
      type: 'url',
      description: 'A direct link to an mp4 trailer video file.',
    }),
    defineField({
      name: 'trailerYoutubeUrl',
      title: 'Trailer YouTube URL',
      type: 'url',
      description: 'A direct link to a YouTube trailer video.',
    }),
    defineField({
      name: 'trailerVideoFile',
      title: 'Trailer Video File',
      type: 'file',
      options: { accept: 'video/*' },
      description: 'Upload an mp4 trailer video file directly.',
    }),
    defineField({
      name: 'poster',
      title: 'Poster Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Shown in the work section and on the film page.',
    }),
    defineField({
      name: 'posterUrl',
      title: 'Poster Image URL',
      type: 'url',
      description: 'A direct link to an image. Used if no file is uploaded.',
    }),
    defineField({
      name: 'scriptFile',
      title: 'Script File (PDF)',
      type: 'file',
      options: { accept: 'application/pdf' },
      description: 'Upload a PDF script/screenplay.',
    }),
    defineField({
      name: 'scriptUrl',
      title: 'Script URL (PDF)',
      type: 'url',
      description: 'A direct link to a PDF script.',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      description: 'Lower numbers show up first in the gallery.',
      initialValue: 0,
    }),
    defineField({
      name: 'expandedGallery',
      title: 'Gallery & Behind the Scenes',
      type: 'array',
      description: 'Additional images or videos to display on the project detail page. Great for behind the scenes content!',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'mediaType',
              title: 'Media Type',
              type: 'string',
              options: { list: ['image', 'video'] },
              initialValue: 'image',
            }),
            defineField({
              name: 'imageFile',
              title: 'Image File',
              type: 'image',
              options: { hotspot: true },
              hidden: ({ parent }) => parent?.mediaType !== 'image',
            }),
            defineField({
              name: 'imageUrl',
              title: 'Image URL',
              type: 'url',
              hidden: ({ parent }) => parent?.mediaType !== 'image',
            }),
            defineField({
              name: 'videoFile',
              title: 'Video File',
              type: 'file',
              options: { accept: 'video/*' },
              hidden: ({ parent }) => parent?.mediaType !== 'video',
            }),
            defineField({
              name: 'videoUrl',
              title: 'Video URL',
              type: 'url',
              hidden: ({ parent }) => parent?.mediaType !== 'video',
            }),
          ]
        }
      ]
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'role',
      media: 'poster',
    },
  },
})
