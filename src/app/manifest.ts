import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Gift Rush', short_name: 'Gift Rush',
    description: 'Catch the falling gifts in 60 seconds.',
    start_url: '/', display: 'standalone',
    background_color: '#06231b', theme_color: '#0b3d2e',
  };
}
