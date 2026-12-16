import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://jonichrishannon-eng.github.io',
  base: '/JonathanHannon',
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Uses Sharp for responsive WebP/AVIF build-time optimization
    responsiveStyles: true,
  },
});