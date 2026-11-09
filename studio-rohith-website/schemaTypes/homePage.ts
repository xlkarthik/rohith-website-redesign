import { defineField, defineType } from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroImageAlt',
      title: 'Hero Image Alt Text',
      type: 'string',
    }),
    defineField({
      name: 'imageBelowHero',
      title: 'Image Below Hero',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'imageBelowHeroAlt',
      title: 'Image Below Hero Alt Text',
      type: 'string',
    }),

    // Featured publication displayed as a slide in the homepage carousel.
    defineField({
      name: 'featuredPostTitle',
      title: 'Featured Publication Title',
      type: 'string',
    }),
    defineField({
      name: 'featuredPostImage',
      title: 'Featured Publication Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'featuredPostImageAlt',
      title: 'Featured Publication Image Alt Text',
      type: 'string',
    }),
    defineField({
      name: 'featuredPostDescription',
      title: 'Featured Publication Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'featuredPostUrl',
      title: 'Featured Publication URL',
      type: 'url',
    }),
  ],
})