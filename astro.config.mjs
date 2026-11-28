// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import prefixHeadingIds from './src/lib/prefix-heading-ids.mjs';

// https://astro.build/config
export default defineConfig({
  // Production URL (GitHub Pages user site). Change when moving to a custom domain.
  site: 'https://rruiqiu.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
  // Self-hosted fonts (files come from the @fontsource-variable packages). Astro preloads them and
  // generates metric-matched fallbacks, so text doesn't jump in size when the real font arrives.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'],
            weight: '100 800',
            style: 'normal',
          },
        ],
      },
    },
  ],
  markdown: {
    // Notes are rendered several to a page, so heading ids get a per-note prefix
    // to keep them from colliding with each other and with the section anchors.
    processor: satteri({ hastPlugins: [prefixHeadingIds] }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      // Notes use ```assembly fences; Shiki knows the language as "asm".
      langAlias: { assembly: 'asm' },
      defaultColor: false,
      wrap: false,
    },
  },
});
