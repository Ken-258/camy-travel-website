export const travelPackage = {
  name: 'travelPackage',
  title: 'Travel Package',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Package Title',
      type: 'string',
      description: 'e.g., Maputo City Tour',
    },
    {
      name: 'price',
      title: 'Price',
      type: 'string',
      description: 'e.g., 5000 MZN',
    },
    {
      name: 'description',
      title: 'Short Description',
      type: 'text',
    },
    {
      name: 'image',
      title: 'Package Image',
      type: 'image',
      options: {
        hotspot: true, 
      },
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., 8 Noites - 9 Dias',
    },
    {
      name: 'discountPercentage',
      title: 'Discount Percentage',
      type: 'number',
      description: 'Enter a number (e.g., 10). Leave blank if there is no discount.',
    },
    {
      name: 'originalPrice',
      title: 'Original Price (Before Discount)',
      type: 'number',
      description: 'Only required if there is a discount.',
    },
  ],
}