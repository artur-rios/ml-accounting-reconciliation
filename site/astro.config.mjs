// The presentation site of the TCC: Astro with the Starlight theme, a static site. Its pages are
// generated from the repository's docs/ by scripts/sync-docs.mjs (`npm run build` runs it first).
//
// The address comes from the deploy: the Dockerfile passes PUBLIC_HOST and PUBLIC_PATH, which yggdrasil's
// stack file takes from the catalog (docs.artur-rios.tech, /ml-accounting-reconciliation). Without them, as
// with `npm run dev`, the site builds for that same address.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

const host = process.env.PUBLIC_HOST || 'docs.artur-rios.tech';
const path = (process.env.PUBLIC_PATH ?? '/ml-accounting-reconciliation').replace(/\/$/, '');

export default defineConfig({
  site: `https://${host}`,
  base: path || '/',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: {
        'pt-BR': 'Conciliação contábil com ML',
        en: 'Accounting reconciliation with ML',
      },
      description: 'TCC: representação de dados e desempenho de algoritmos na conciliação contábil automatizada.',
      // Portuguese first: the defense was held in it. `/` sends a visitor to /pt-br/.
      defaultLocale: 'pt-br',
      locales: {
        'pt-br': { label: 'Português (Brasil)', lang: 'pt-BR' },
        en: { label: 'English', lang: 'en' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/artur-rios/ml-accounting-reconciliation' },
      ],
      // Search is Starlight's Pagefind, which indexes each language apart and answers with the section a match
      // is in, not only the page: on a long page (the questions, the concepts) that is what makes it useful.
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      lastUpdated: false,
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Projeto',
          translations: { en: 'Project' },
          items: [{ slug: 'project/overview' }, { slug: 'project/results' }],
        },
        {
          label: 'Aprofundamento',
          translations: { en: 'In depth' },
          items: [
            { slug: 'study/questions' },
            { slug: 'study/concepts' },
            { slug: 'study/quick-reference' },
            { slug: 'study/script' },
          ],
        },
        {
          label: 'Texto completo',
          translations: { en: 'Full text' },
          items: [{ slug: 'monograph' }],
        },
      ],
      plugins: [
        starlightLinksValidator({
          // The PDFs of public/files are files, not pages.
          exclude: ['**/files/*'],
        }),
      ],
    }),
  ],
});
