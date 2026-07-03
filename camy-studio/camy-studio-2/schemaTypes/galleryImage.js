export default {
  name: 'gallery',
  title: 'Gallery Collection',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Collection Name',
      type: 'string',
      description: 'e.g., "Main Website Gallery"',
    },
    {
      name: 'images',
      title: 'Gallery Images',
      type: 'array', // This is the magic that allows multiple uploads!
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'altText',
              type: 'string',
              title: 'Alternative Text',
              description: 'Important for SEO and accessibility.',
            }
          ]
        }
      ],
      options: {
        layout: 'grid', // Makes the Sanity studio display them in a nice grid
      }
    }
  ]
}