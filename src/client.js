import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  projectId: 'pmwns800', // Replace this with the ID from your sanity.config.js
  dataset: 'production',
  useCdn: true, 
  apiVersion: '2024-01-01', 
});

const builder = imageUrlBuilder(client);

// This function translates Sanity's image data into a readable URL
export const urlFor = (source) => builder.image(source);