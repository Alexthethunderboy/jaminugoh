import { defineType, defineField } from 'sanity'

export const audioTrack = defineType({
  name: 'audioTrack',
  title: 'Audio Track',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'e.g., Film Score, Experimental',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
    }),
    defineField({
      name: 'cover',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., 03:42',
    }),
    defineField({
      name: 'audioFile',
      title: 'Audio File',
      type: 'file',
      options: { accept: 'audio/mpeg,audio/mp4' },
      description: 'MP3 or M4A. The track plays on the site.',
    }),
    defineField({
      name: 'listenUrl',
      title: 'Listen Link',
      type: 'url',
      description: 'Optional. The track on Spotify, Apple Music, YouTube or similar.',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
})
