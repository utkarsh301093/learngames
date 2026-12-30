// Search and sharing tags for every listed game, plus sitemap.xml and robots.txt.
// Run from this folder after make-home.mjs: node make-seo.mjs
// It rewrites only the block between <!-- seo --> and <!-- /seo --> in each page's <head>
// (and the <title>), so running it again changes nothing unless game.json changed.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const SITE = 'https://learngames.app';
const has = f => fs.existsSync(f), read = f => fs.readFileSync(f, 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const lastmod = (p, fallback) => {
  try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', p], {encoding: 'utf8'}).trim() || fallback; }
  catch { return fallback; }
};
const players = p => p.length === 1 ? `${p[0]}` : `${p[0]} to ${p[p.length - 1]}`;

// The same rule make-home.mjs uses: a game is listed once it has game.json and recorded narration.
const games = fs.readdirSync('.').filter(d => has(`${d}/index.html`) && has(`${d}/game.json`)
  && has(`${d}/audio`) && fs.readdirSync(`${d}/audio`).some(f => f.endsWith('.mp3'))).sort()
  .map(id => ({id, ...JSON.parse(read(`${id}/game.json`))}));

// Replace the <title> and the seo block (or add the block right after the title).
const put = (file, title, block) => {
  let s = read(file);
  s = s.replace(/\n?<!-- seo -->[\s\S]*?<!-- \/seo -->/, '');
  s = s.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>\n<!-- seo -->\n${block}\n<!-- /seo -->`);
  fs.writeFileSync(file, s);
};

const publisher = {'@type': 'Organization', name: 'Learning Games', url: `${SITE}/`};

for (const g of games) {
  const url = `${SITE}/${g.id}/`;
  const long = `How to Play ${g.name}: Interactive Tutorial`;
  const title = long.length <= 60 ? long : `How to Play ${g.name}`;
  const desc = `${g.hook} Free interactive ${g.name} tutorial for ${players(g.players)} players. Play along, watch or read.`;
  const img = has(`covers/${g.id}.jpg`) ? `${SITE}/covers/${g.id}.jpg` : '';
  const ld = [
    {'@context': 'https://schema.org', '@type': 'LearningResource', name: `How to play ${g.name}`, description: desc, url,
      ...(img && {image: img}), inLanguage: 'en', isAccessibleForFree: true, learningResourceType: 'Interactive tutorial',
      timeRequired: 'PT5M', about: {'@type': 'Game', name: g.name, ...(g.aka?.length && {alternateName: g.aka}),
        numberOfPlayers: {'@type': 'QuantitativeValue', minValue: g.players[0], maxValue: g.players[g.players.length - 1]}},
      publisher},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Learning Games', item: `${SITE}/`},
      {'@type': 'ListItem', position: 2, name: g.name, item: url}]},
  ];
  put(`${g.id}/index.html`, title, [
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website"><meta property="og:site_name" content="Learning Games">`,
    `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">`,
    ...(img ? [`<meta property="og:image" content="${img}"><meta property="og:image:alt" content="${esc(`The first screen of the ${g.name} tutorial`)}">`,
      `<meta name="twitter:card" content="summary_large_image">`] : [`<meta name="twitter:card" content="summary">`]),
    `<script type="application/ld+json">${json(ld)}</script>`,
  ].join('\n'));
}

// Home page: keep its title and description, add the rest.
{
  const desc = (read('index.html').match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const ld = [
    {'@context': 'https://schema.org', '@type': 'WebSite', name: 'Learning Games', url: `${SITE}/`, description: desc, publisher},
    {'@context': 'https://schema.org', '@type': 'ItemList', name: 'Board and card game tutorials', numberOfItems: games.length,
      itemListElement: games.map((g, i) => ({'@type': 'ListItem', position: i + 1, name: g.name, url: `${SITE}/${g.id}/`}))},
  ];
  put('index.html', 'Learning Games', [
    `<link rel="canonical" href="${SITE}/">`,
    `<meta property="og:type" content="website"><meta property="og:site_name" content="Learning Games">`,
    `<meta property="og:title" content="Learning Games"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}/">`,
    `<meta name="twitter:card" content="summary">`,
    `<script type="application/ld+json">${json(ld)}</script>`,
  ].join('\n'));
}

// Google Analytics (GA4 property "learngames.app"): one tag at the top of every page's <head>,
// including unlisted games and rules pages. It loads only on learngames.app itself, so local
// copies, file:// tests and the cover photos taken by make-home.mjs send nothing.
const GA_ID = 'G-F4B5BNSJYN';
const gaTag = `<!-- ga --><script>(function(){if(location.hostname!=='learngames.app')return;`
  + `var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';`
  + `document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};`
  + `gtag('js',new Date());gtag('config','${GA_ID}')})()</script><!-- /ga -->`;
const pages = ['index.html', ...fs.readdirSync('.').flatMap(d => [`${d}/index.html`, `${d}/rules/index.html`]).filter(has)];
for (const f of pages) {
  let s = read(f).replace(/\n?<!-- ga -->[\s\S]*?<!-- \/ga -->/, '');
  s = /<meta charset[^>]*>/i.test(s) ? s.replace(/<meta charset[^>]*>/i, m => `${m}\n${gaTag}`) : s.replace(/<head[^>]*>/, m => `${m}\n${gaTag}`);
  fs.writeFileSync(f, s);
}

// sitemap.xml: home, every listed game, and any rules page a game has.
const today = new Date().toISOString().slice(0, 10);
const urls = [{loc: `${SITE}/`, mod: lastmod('index.html', today)}];
for (const g of games) {
  urls.push({loc: `${SITE}/${g.id}/`, mod: lastmod(`${g.id}/index.html`, g.added)});
  if (has(`${g.id}/rules/index.html`)) urls.push({loc: `${SITE}/${g.id}/rules/`, mod: lastmod(`${g.id}/rules/index.html`, today)});
}
fs.writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${u.mod}</lastmod></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${games.length} games tagged, ${urls.length} URLs in sitemap.xml, analytics on ${pages.length} pages`);
