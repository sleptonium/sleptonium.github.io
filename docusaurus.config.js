// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Sleptonium',
  tagline: 'Tech, AI, Science, Financial Engineering and more',
  favicon: 'img/favicon.png',

  // User site: served at the domain root, so baseUrl is '/'.
  url: 'https://sleptonium.github.io',
  baseUrl: '/',

  // GitHub Pages deployment config.
  organizationName: 'sleptonium',
  projectName: 'sleptonium.github.io',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Mermaid
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/sleptonium/sleptonium.github.io/tree/main',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.png',
      navbar: {
        title: 'Sleptonium',
        logo: {
          alt: 'Sleptonium',
          src: 'img/logo.svg',
          srcDark: 'img/logo-dark.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'notes',
            position: 'left',
            label: 'Notes',
          },
          { to: '/about', label: 'About', position: 'right' },
          {
            href: 'https://github.com/sleptonium',
            label: 'GitHub',
            position: 'right',
            'aria-label': 'GitHub',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'More',
            items: [
              { label: 'Notes', to: '/docs' },
              { label: 'About', to: '/about' },
              {
                label: 'GitHub',
                href: 'https://github.com/sleptonium/sleptonium.github.io',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Sleptonium.`,
      },
      colorMode: {
        respectPrefersColorScheme: true,
      },
      docs: {
        sidebar: { hideable: true },
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
