import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'open-in-agent',
  description: 'React components, deep-link utilities, and hosted badges for opening tasks in AI coding agents',
  cleanUrls: true,

  head: [
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:title', content: 'open-in-agent' }],
    ['meta', { name: 'og:description', content: 'React components, deep-link utilities, and hosted badges for opening tasks in AI coding agents' }],
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'open-in-agent',

    nav: [
      { text: 'Guide', link: '/guide' },
      { text: 'Agents', link: '/agents' },
      { text: 'Compare', link: '/comparison' },
      { text: 'API', link: '/api' },
      { text: 'Builder', link: '/builder' },
      { text: 'Demo', link: '/demo' },
      { text: 'Help', link: '/help' },
      {
        text: 'npm',
        link: 'https://www.npmjs.com/package/open-in-agent',
      },
    ],

    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'What is open-in-agent?', link: '/guide' },
          { text: 'Installation', link: '/guide#installation' },
          { text: 'Quick start', link: '/guide#quick-start' },
        ],
      },
      {
        text: 'Usage',
        items: [
          { text: 'React component', link: '/guide#react-component' },
          { text: 'Vanilla JS', link: '/guide#vanilla-js' },
          { text: 'Component vs badges', link: '/comparison' },
          { text: 'Themes', link: '/guide#themes' },
          { text: 'Use cases', link: '/guide#use-cases' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'All agents', link: '/agents' },
          { text: 'Comparison', link: '/comparison' },
          { text: 'API reference', link: '/api' },
          { text: 'Builder', link: '/builder' },
          { text: 'Demo', link: '/demo' },
          { text: 'Help / builder', link: '/help' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/anxkhn/open-in-agent' },
    ],

    footer: {
      message: 'Released under the MIT License.',
    },

    editLink: {
      pattern: 'https://github.com/anxkhn/open-in-agent/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    search: {
      provider: 'local',
    },
  },
});
