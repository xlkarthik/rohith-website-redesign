import { defineType, defineField } from 'sanity';

// Defines the editable biography content for the artist's website.
export const biography = defineType({
  name: 'biography',
  title: 'Biography',
  type: 'document',

  fields: [
    // Short introduction displayed above the full biography.
    defineField({
      name: 'introduction',
      title: 'Introduction',
      type: 'text',
      rows: 3,
    }),

    // Full biography, with paragraphs managed in Sanity.
    defineField({
      name: 'fullBiography',
      title: 'Full Biography',
      type: 'text',
      rows: 12,
    }),

    // Main artist photograph displayed alongside the biography.
    defineField({
      name: 'artistImage',
      title: 'Artist Photograph',
      type: 'image',
      options: { hotspot: true },
    }),

    // Describes the photograph for accessibility.
    defineField({
      name: 'artistImageAlt',
      title: 'Artist Photograph Alt Text',
      type: 'string',
    }),
  ],
});