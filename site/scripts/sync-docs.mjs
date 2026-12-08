// Generates the site's content from the repository's Markdown, so the documents in docs/ stay the only source:
// a page edited there is the page the site shows after the next build. Run by `npm run build` and `npm run dev`
// (the `sync` script) before Astro, which reads what this writes:
//
//   src/content/docs/<locale>/...   every page: the hand-written ones of pages/<locale>/ and the documents of DOCS
//   src/assets/generated/           the images the pages show, for Astro to optimize
//   public/files/                   the PDFs offered for download
//
// All three are rebuilt from scratch on every run and are not versioned (site/.gitignore).
//
// What it does to a document: the first `# ` heading becomes the page's title (Starlight prints it), the study
// material is split in two pages at its Part I / Part II headings, and every link is rewritten for the site:
//   - a link to another document of DOCS, or to a heading of one (even one that moved to another page in a split),
//     becomes the page's address on the site, with the site's base path;
//   - a root-relative link of a hand-written page (/pt-br/study/questions/) gets the base path;
//   - any other relative link (a CSV of data/results, the LICENSE) points at the file on GitHub;
//   - an image is copied to src/assets/generated and linked relatively, so Astro processes it.
// A link to a heading that does not exist is left for starlight-links-validator, which fails the build on it.

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, posix, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = resolve(SITE, '..');
const CONTENT = join(SITE, 'src/content/docs');
const ASSETS = join(SITE, 'src/assets/generated');
const FILES = join(SITE, 'public/files');
const PAGES = join(SITE, 'pages');

const REPO_URL = 'https://github.com/artur-rios/ml-accounting-reconciliation';
// The same value astro.config.mjs gives Astro's `base`: the deploy passes PUBLIC_PATH, and the site's address on
// docs.artur-rios.tech is the default.
const BASE = (process.env.PUBLIC_PATH ?? '/ml-accounting-reconciliation').replace(/\/$/, '');

// The documents the site shows. `pieces` splits one document into several pages, each starting at the `# `
// heading `from` matches; without it, the whole document is one page. `title` overrides the heading as the
// page's title; `label` is the sidebar's text.
const DOCS = [
  { src: 'docs/presentation/roteiro.md', locale: 'pt-br', slug: 'study/script',
    title: 'Roteiro da apresentação', description: 'A apresentação da defesa, slide a slide.' },
  { src: 'docs/presentation/en/script.md', locale: 'en', slug: 'study/script',
    title: 'Presentation script', description: 'The defense presentation, slide by slide.' },
  { src: 'docs/presentation/perguntas-e-respostas.md', locale: 'pt-br', slug: 'study/questions',
    title: 'Perguntas sobre o projeto',
    description: 'Perguntas sobre o trabalho, da motivação às limitações, com as respostas do autor.' },
  { src: 'docs/presentation/en/questions-and-answers.md', locale: 'en', slug: 'study/questions',
    title: 'Questions about the project',
    description: "Questions about the work, from its motivation to its limitations, with the author's answers." },
  { src: 'docs/presentation/material-de-apoio.md', locale: 'pt-br', pieces: [
    { from: /^# Parte I\./, slug: 'study/quick-reference', title: 'Consulta rápida',
      description: 'O projeto em números, tabelas e pontos de precisão.' },
    { from: /^# Parte II\./, slug: 'study/concepts', title: 'Conceitos do projeto',
      description: 'Cada conceito, sigla e termo do trabalho, explicado com exemplos do projeto.' },
  ] },
  { src: 'docs/presentation/en/study-material.md', locale: 'en', pieces: [
    { from: /^# Part I\./, slug: 'study/quick-reference', title: 'Quick reference',
      description: 'The project in numbers, tables and points of precision.' },
    { from: /^# Part II\./, slug: 'study/concepts', title: 'Concepts of the project',
      description: 'Every concept, acronym and term of the work, explained with examples from the project.' },
  ] },
  { src: 'docs/monography/monografia.md', locale: 'pt-br', slug: 'monograph', label: 'Monografia',
    description: 'O texto completo do TCC.' },
  { src: 'docs/monography/monography.md', locale: 'en', slug: 'monograph', label: 'Monograph',
    description: 'The full text of the thesis, in English translation.' },
];

// PDFs copied to public/files/, linked from the home pages.
const DOWNLOADS = [
  { src: 'docs/presentation/Apresentação.pdf', as: 'apresentacao.pdf' },
  { src: 'docs/monography/TCC - Artur Rios da Silva Oliveira.pdf', as: 'tcc.pdf' },
];

const fail = (message) => {
  console.error(`sync-docs: ${message}`);
  process.exit(1);
};

// --- Markdown helpers -----------------------------------------------------------------------------------------

// Splits text into lines, marking those inside fenced code blocks, which are never rewritten.
function lines(text) {
  let fence = null;
  return text.split('\n').map((line) => {
    const opener = line.match(/^\s*(```+|~~~+)/);
    const inCode = fence !== null || opener !== null;
    if (opener) {
      if (fence === null) fence = opener[1][0];
      else if (opener[1][0] === fence) fence = null;
    }
    return { line, inCode };
  });
}

// The text a heading renders to, which is what Astro slugs: emphasis and code markers dropped, link text kept.
function headingText(raw) {
  const code = [];
  let text = raw.replace(/`([^`]*)`/g, (_, c) => `\u0000${code.push(c) - 1}\u0000`);
  text = text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\*+/g, '')
    .replace(/(^|\W)_+|_+(?=\W|$)/g, '$1');
  return text.replace(/\u0000(\d+)\u0000/g, (_, i) => code[Number(i)]).trim();
}

// The anchors of a run of lines, as Astro will make them (github-slugger, one slugger per page).
function anchorsOf(entries, slugger) {
  const anchors = new Set();
  for (const { line, inCode } of entries) {
    const h = !inCode && line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (h) anchors.add(slugger.slug(headingText(h[2])));
  }
  return anchors;
}

const pageUrl = (locale, slug) => `${BASE}/${locale}/${slug}/`;

// --- Build the page list --------------------------------------------------------------------------------------

const pages = []; // { locale, slug, title, description, label, body, src, anchors }
const bySource = new Map(); // repo-relative source path -> its pages, in order

for (const doc of DOCS) {
  const path = join(REPO, doc.src);
  if (!existsSync(path)) fail(`${doc.src} does not exist`);
  const entries = lines(readFileSync(path, 'utf8').replace(/\r\n/g, '\n'));
  const h1 = (i) => !entries[i].inCode && entries[i].line.match(/^# (.*)$/);

  const cuts = doc.pieces
    ? doc.pieces.map((piece) => {
        const at = entries.findIndex(({ line, inCode }) => !inCode && piece.from.test(line));
        if (at < 0) fail(`${doc.src}: no heading matches ${piece.from}`);
        return { ...piece, at };
      })
    : [{ ...doc, at: entries.findIndex((_, i) => h1(i)) }];
  if (cuts[0].at < 0) fail(`${doc.src} has no "# " title`);

  const docPages = cuts.map((cut, n) => {
    const end = n + 1 < cuts.length ? cuts[n + 1].at : entries.length;
    const heading = h1(cut.at)[1];
    const body = entries.slice(cut.at + 1, end);
    const slugger = new GithubSlugger();
    // The heading that starts the page becomes its title: a link to it lands on the page itself.
    const own = slugger.slug(headingText(heading));
    return {
      locale: doc.locale, slug: cut.slug, src: doc.src,
      title: cut.title ?? headingText(heading), description: cut.description, label: cut.label,
      body, own, anchors: anchorsOf(body, slugger),
    };
  });
  pages.push(...docPages);
  bySource.set(doc.src, docPages);
}

// --- Rewrite links --------------------------------------------------------------------------------------------

rmSync(CONTENT, { recursive: true, force: true });
rmSync(ASSETS, { recursive: true, force: true });
rmSync(FILES, { recursive: true, force: true });
mkdirSync(ASSETS, { recursive: true });
mkdirSync(FILES, { recursive: true });

const copiedImages = new Map(); // repo path -> generated file name

function imageTarget(repoPath, outFile) {
  if (!existsSync(join(REPO, repoPath))) fail(`image ${repoPath} does not exist`);
  let name = copiedImages.get(repoPath);
  if (!name) {
    name = repoPath.replace(/[\\/]/g, '__');
    copyFileSync(join(REPO, repoPath), join(ASSETS, name));
    copiedImages.set(repoPath, name);
  }
  return relative(dirname(outFile), join(ASSETS, name)).split('\\').join('/');
}

// Where a link of `fromSrc` (a repo-relative path) to `dest` goes on the site, or null to leave it as it is.
function rewrite(dest, fromSrc, page, outFile, isImage) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(dest) || dest.startsWith('//')) return null; // https:, mailto:
  if (dest.startsWith('/')) return BASE + dest; // a hand-written page's link into the site

  const [pathPart, fragment = ''] = dest.split('#');
  const decoded = decodeURIComponent(pathPart);
  const repoPath = pathPart === '' ? fromSrc : posix.normalize(posix.join(posix.dirname(fromSrc), decoded));

  if (isImage) return imageTarget(repoPath, outFile);

  const targets = bySource.get(repoPath);
  if (targets) {
    if (!fragment) return pageUrl(targets[0].locale, targets[0].slug);
    const hit = targets.find((p) => p.own === fragment) ?? targets.find((p) => p.anchors.has(fragment));
    if (!hit) return pathPart === '' ? `#${fragment}` : `${pageUrl(targets[0].locale, targets[0].slug)}#${fragment}`;
    if (hit.own === fragment) return pageUrl(hit.locale, hit.slug);
    if (hit === page) return `#${fragment}`;
    return `${pageUrl(hit.locale, hit.slug)}#${fragment}`;
  }
  if (pathPart === '') return null; // an anchor of a hand-written page

  // Anything else in the repository: its page on GitHub.
  if (!existsSync(join(REPO, repoPath))) fail(`${fromSrc} links to ${repoPath}, which does not exist`);
  const kind = statSync(join(REPO, repoPath)).isDirectory() ? 'tree' : 'blob';
  const encoded = repoPath.split('/').map(encodeURIComponent).join('/');
  return `${REPO_URL}/${kind}/main/${encoded}${fragment ? `#${fragment}` : ''}`;
}

const LINK = /(!?)\[((?:[^\[\]]|\[[^\]]*\])*)\]\(<?([^)\s>]+)>?(\s+"[^"]*")?\)/g;

function rewriteBody(entries, fromSrc, page, outFile) {
  return entries
    .map(({ line, inCode }) => {
      if (inCode) return line;
      // A link-like text inside a code span is not a link; a code span inside a link's text ([`file.md`](...))
      // is, so links are matched on the whole line and only those starting inside a code span are skipped.
      const spans = [...line.matchAll(/`[^`]*`/g)].map((m) => [m.index, m.index + m[0].length]);
      const inSpan = (at) => spans.some(([start, end]) => at > start && at < end);
      return line
        .replace(LINK, (all, bang, text, dest, title = '', at) => {
          if (inSpan(at)) return all;
          const to = rewrite(dest, fromSrc, page, outFile, bang === '!');
          return to === null ? all : `${bang}[${text}](${to}${title})`;
        })
        // A JSX attribute of a hand-written MDX page (LinkCard href="/pt-br/...").
        .replace(/\b(href|link)="(\/[^"]*)"/g, (_, attr, dest) => `${attr}="${BASE}${dest}"`)
        // A hero action's link in a splash page's front matter (link: /pt-br/...).
        .replace(/^(\s*link:\s*)(\/\S*)\s*$/, (_, key, dest) => `${key}${BASE}${dest}`);
    })
    .join('\n');
}

const frontmatter = (fields) =>
  `---\n${Object.entries(fields)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => (typeof v === 'object' ? `${k}:\n${Object.entries(v).map(([a, b]) => `  ${a}: ${JSON.stringify(b)}`).join('\n')}` : `${k}: ${JSON.stringify(v)}`))
    .join('\n')}\n---\n\n`;

for (const page of pages) {
  const outFile = join(CONTENT, page.locale, `${page.slug}.md`);
  mkdirSync(dirname(outFile), { recursive: true });
  const body = rewriteBody(page.body, page.src, page, outFile).replace(/^\n+/, '');
  const source = `${REPO_URL}/blob/main/${page.src.split('/').map(encodeURIComponent).join('/')}`;
  writeFileSync(
    outFile,
    frontmatter({
      title: page.title,
      description: page.description,
      sidebar: page.label ? { label: page.label } : undefined,
      editUrl: source,
    }) + body + '\n',
  );
}

// --- Hand-written pages ---------------------------------------------------------------------------------------

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

let handWritten = 0;
for (const path of walk(PAGES)) {
  if (!['.md', '.mdx'].includes(extname(path))) continue;
  const rel = relative(PAGES, path).split('\\').join('/');
  const outFile = join(CONTENT, rel);
  if (existsSync(outFile)) fail(`pages/${rel} and a document of DOCS both make ${rel}`);
  mkdirSync(dirname(outFile), { recursive: true });
  const fromSrc = relative(REPO, path).split('\\').join('/');
  const page = { anchors: new Set(), own: null };
  writeFileSync(outFile, rewriteBody(lines(readFileSync(path, 'utf8').replace(/\r\n/g, '\n')), fromSrc, page, outFile));
  handWritten++;
}

for (const { src, as } of DOWNLOADS) {
  if (!existsSync(join(REPO, src))) fail(`${src} does not exist`);
  copyFileSync(join(REPO, src), join(FILES, as));
}

console.log(
  `sync-docs: ${pages.length} pages from ${DOCS.length} documents, ${handWritten} hand-written, ` +
    `${copiedImages.size} images, ${DOWNLOADS.length} downloads (base ${BASE || '/'})`,
);
