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
      title: 'Current Price',
      type: 'number', // <-- Changed from 'string' to 'number'
      description: 'The final price (e.g., 5000). Do not type MZN here.',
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
    // We can remove discountPercentage from here since React calculates it automatically now
    {
      name: 'originalPrice',
      title: 'Original Price (Before Discount)',
      type: 'number',
      description: 'Only required if there is a discount. Website calculates the % OFF automatically.',
    },
  ],
}