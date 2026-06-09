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
  ],
}