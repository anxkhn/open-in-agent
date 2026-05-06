import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'open-in-agent',
  description: 'React buttons that open tasks in AI coding agents via deep links',
  cleanUrls: true,

  head: [
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:title', content: 'open-in-agent' }],
    ['meta', { name: 'og:description', content: 'React buttons that open tasks in AI coding agents via deep links' }],
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'open-in-agent',

    nav: [
      { text: 'Guide', link: '/guide' },
      { text: 'Agents', link: '/agents' },
      { text: 'API', link: '/api' },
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
          { text: 'Themes', link: '/guide#themes' },
          { text: 'Use cases', link: '/guide#use-cases' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'All agents', link: '/agents' },
          { text: 'API reference', link: '/api' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/anaskhan/open-in-agent' },
    ],

    footer: {
      message: 'Released under the MIT License.',
    },

    editLink: {
      pattern: 'https://github.com/anaskhan/open-in-agent/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    search: {
      provider: 'local',
    },
  },
});
