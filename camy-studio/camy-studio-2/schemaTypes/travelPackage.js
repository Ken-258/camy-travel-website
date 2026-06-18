export const travelPackage = {
  name: 'travelPackage',
  title: 'Travel Package',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'price',
      title: 'Current Price (MZN)',
      type: 'number',
      description: 'The final price the customer will pay (e.g., 180)',
    },
    {
      name: 'originalPrice',
      title: 'Original Price (MZN) - Optional',
      type: 'number',
      description: 'The old price. If you fill this in, the website will automatically calculate and show the % OFF badge.',
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., "8 Noites - 9 Dias"',
    }
  ],
}