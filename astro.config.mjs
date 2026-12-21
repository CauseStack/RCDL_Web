// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  // Set this to the confirmed public RCDL production URL before launch.
  site: 'https://www.example.com',
  output: 'static',
  // React powers the interactive islands (menus, toggles, marquees, scroll effects).
  integrations: [react()],
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
