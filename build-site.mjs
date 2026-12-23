// Builds the website into dist/: the designed pages in redesign/, plus one page per article in src/data/blogsData.json.
// The weekly article bot only adds to that JSON file, so new articles appear here by themselves.
import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';

const SRC = 'redesign/', OUT = 'dist/', B = 'https://craftdesignstudio.in/';
const posts = JSON.parse(fs.readFileSync('src/data/blogsData.json', 'utf8'));
const read = (f) => fs.readFileSync(SRC + f, 'utf8');
const write = (f, s) => { fs.mkdirSync(path.dirname(OUT + f), { recursive: true }); fs.writeFileSync(OUT + f, s); };
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

/* ---------- addresses ---------- */
const files = fs.readdirSync(SRC).filter((f) => f.endsWith('.html') && !f.startsWith('_') && f !== '404.html');
const url = {}; // file name without .html -> address
for (const f of files) {
  const n = f.slice(0, -5), c = read(f).match(/rel="canonical" href="https:\/\/craftdesignstudio\.in\/([^"]*)"/);
  url[n] = '/' + (c ? c[1] : { index: '', 'gu-index': 'gu/', 'hi-index': 'hi/' }[n]);
}
// a changed style or script gets a new address, so nobody sees new pages with old styles
const ver = Object.fromEntries(['site.css', 'site.js', 'extras.css', 'extras.js', 'room3d.js'].map((f) => [f, createHash('sha1').update(read(f)).digest('hex').slice(0, 8)]));
const slugs = new Set(posts.map((p) => p.slug));
function relink(s, from) {
  return s
    .replace(/`((?:gu-|hi-)?)project-\$\{r\.slug\}\.html`/g, (m, l) => '`/' + (l ? l.slice(0, 2) + '/' : '') + 'project/${r.slug}/`')
    .replace(/href="([a-z0-9-]+)\.html(#[^"]*)?"/g, (m, n, h = '') => {
      if (n.startsWith('blog-') && slugs.has(n.slice(5))) return `href="/blog/${n.slice(5)}/${h}"`;
      if (!(n in url)) throw new Error(`${from}: link to a page that does not exist: ${n}.html`);
      return `href="${url[n]}${h}"`;
    })
    .replace(/(["'(`\s,])(img|film)\//g, '$1/$2/')
    .replace(/(["'(])((?:site|extras|room3d)\.(?:js|css))(["')])/g, (m, a, f, b) => `${a}/${f}?v=${ver[f]}${b}`);
}

/* ---------- things every page carries ---------- */
const HEAD = `<link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="Craft Design Studio Journal" href="${B}rss.xml">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YB2K2ZCCG5"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}if(location.hostname==='craftdesignstudio.in'){gtag('js',new Date());gtag('config','G-YB2K2ZCCG5')}</script>`;
const ROBOTS = '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">';
const place = (street, city, code) => ({ '@type': 'PostalAddress', streetAddress: street, addressLocality: city, addressRegion: 'Gujarat', postalCode: code, addressCountry: 'IN' });
const STUDIO = {
  alternateName: 'Craft The Design Studio', image: B + 'og-image.png', telephone: ['+918758395671', '+918320695380'], email: 'hello@craftdesignstudio.in', priceRange: '$$',
  founder: [{ '@type': 'Person', name: 'Vishvarajsinh Zala', jobTitle: 'Co-Founder & Design Director' }, { '@type': 'Person', name: 'Yash Gharvaliya', jobTitle: 'Co-Founder & Visualization Lead' }],
  address: [place('1st Floor, Shreeji Arcade, opposite VI Store, Sanala Road', 'Morbi', '363641'), place('Kataria Chowkdi, Near Housing', 'Rajkot', '360004')],
  geo: { '@type': 'GeoCoordinates', latitude: '22.8133765', longitude: '70.8297183' },
  hasMap: 'https://www.google.com/maps?cid=17039764175334688423',
  sameAs: ['https://instagram.com/craft_design_studio1', 'https://www.google.com/maps?cid=17039764175334688423'],
};
const ldTag = (graph) => '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/<\//g, '<\\/') + '</script>';
const studioLd = (s) => s.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, j) => {
  const g = JSON.parse(j)['@graph']; Object.assign(g[0], STUDIO); return ldTag(g);
});
const tags = (title, desc, u, image = B + 'og-image.png', type = 'website') => `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="${type}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${u}"><meta property="og:site_name" content="Craft Design Studio"><meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="${esc(image)}">`;

/* ---------- designed pages ---------- */
// The home and Rajkot pages keep the titles and descriptions Google already knows.
const META = {
  index: ['Interior Designer in Morbi | Craft Design Studio', 'Home, office and ceramic showroom interior designer in Morbi. 3D design to turnkey execution. Visit our Sanala Road studio or call +91 87583 95671.'],
  rajkot: ['Interior Designer in Rajkot | Craft Design Studio', 'Home, penthouse, and office interior designer in Rajkot. 3D visualization to turnkey execution across Kalawad Road & 150ft Ring Road. Call +91 87583 95671.'],
  'gu-index': ['મોરબીમાં ઇન્ટિરિયર ડિઝાઇનર | Craft Design Studio', 'મોરબીમાં ઘર, ઓફિસ અને સિરામિક શોરૂમના ઇન્ટિરિયર ડિઝાઇનર. સનાળા રોડ પરના અમારા સ્ટુડિયોની મુલાકાત લો અથવા +91 87583 95671 પર ફોન કરો.'],
  'hi-index': ['मोरबी में इंटीरियर डिज़ाइनर | Craft Design Studio', 'मोरबी में घर, ऑफिस और सिरेमिक शोरूम के इंटीरियर डिज़ाइनर। सनाला रोड पर हमारे स्टूडियो में आइए या +91 87583 95671 पर फ़ोन कीजिए।'],
};
function home(s, n) { // the design file keeps its tags in the body; put them in a proper head
  const [head, body] = s.split(/<\/head>\s*<body>/), cut = body.indexOf('\n', body.indexOf('hreflang="x-default"'));
  if (cut < 0) throw new Error(n + ': no language tags found');
  const own = body.slice(0, cut).replace(/<title>.*?<\/title>/, '').replace(/<meta name="claude:[^>]*>\n?/g, '');
  const h1 = body.match(/<h1>[\s\S]*?<\/h1>/)[0];
  return head.replace(/<meta charset=utf8>/, '<meta charset="utf-8">') + tags(...META[n], B + url[n].slice(1)) + own + '\n</head><body>' +
    body.slice(cut).replace('<div id="rooms"></div>', `<div id="rooms"><div class="say g in">${h1}</div></div>`); // the heading is there before the script runs
}
const when = (p) => { const d = new Date(p.date + ' UTC'); if (isNaN(d)) throw new Error(`${p.slug}: unreadable date ${p.date}`); return d; };
const iso = (p) => when(p).toISOString().slice(0, 10);
const nice = (p) => when(p).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
posts.forEach((p, i) => (p.i = i));
posts.sort((a, b) => when(b) - when(a) || a.i - b.i);
function topic(p) {
  const t = (p.title + ' ' + p.slug).toLowerCase(), has = (...k) => k.some((x) => t.includes(x));
  if (has('showroom', 'office', 'hospitality', 'ceramic-experience', 'experience center', 'workspace', 'commercial interior') && !has('walkthrough', 'render')) return 'work';
  return p.category.startsWith('3D') ? '3d' : 'home';
}
const link = (p) => `/blog/${p.slug}/`;

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync('public', OUT, { recursive: true });
fs.cpSync(SRC, OUT, { recursive: true, filter: (f) => !f.endsWith('.html') && !f.endsWith('.DS_Store') });
for (const f of ['site.css', 'site.js', 'extras.css', 'extras.js', 'room3d.js']) write(f, relink(read(f), f));
const finish = (s, robots = ROBOTS) => studioLd(s).replace('</head>', () => robots + '\n' + HEAD + '\n</head>');

for (const f of files) {
  const n = f.slice(0, -5);
  let s = read(f);
  if (n.endsWith('index')) s = home(s, n);
  else if (META[n]) s = s.replace(/<title>[\s\S]*?<meta name="twitter:card"[^>]*>/, () => tags(...META[n], B + url[n].slice(1)));
  else if (!s.includes('og:image')) s = s.replace('<meta name="twitter:card"', `<meta property="og:image" content="${B}og-image.png"><meta name="twitter:card"`);
  if (n === 'blog') s = s.replace('{{count}}', posts.length).replace('{{list}}', () => posts.map((p) => `<a class="post row" data-t="${topic(p)}" href="${link(p)}">${esc(p.title)}<span class="soft">${nice(p)}</span></a>`).join(''));
  write(url[n].slice(1) + 'index.html', finish(relink(s, f)));
}
write('404.html', finish(relink(read('404.html'), '404.html'), ''));

/* ---------- articles ---------- */
const PIC = { '/Sthapatya/ELEVATION 5.webp': ['sthapatya', 1440, 1800], '/Silver Heights/FL LV ELE 4.webp': ['silver-a', 1800, 1800], '/Silver Heights/FL LV ELE 2.webp': ['silver-b', 1800, 1800], '/Golden Heights/GH MB ELE 1.webp': ['golden', 1800, 1800], '/Flora 11/F11 LV ELE 04.webp': ['flora', 1440, 1800], '/Office Design/N.OFFICE ELE 05.webp': ['office-a', 1440, 1800], '/Twin Tower/L4.webp': ['twin', 1800, 1800], '/Office Design/N.OFFICE ELE 02.webp': ['office-b', 1440, 1800] };
function balance(c) { // closes tags an article left open
  const out = [], st = [];
  for (const x of c.split(/(<[^>]+>)/)) {
    const m = x.match(/^<(\/?)(\w+)/);
    if (!m || ['br', 'img', 'hr'].includes(m[2])) { out.push(x); continue; }
    const t = m[2];
    if (!m[1]) {
      if (['h2', 'h3', 'blockquote'].includes(t)) while (st.length) out.push(`</${st.pop()}>`);
      st.push(t); out.push(x);
    } else if (st.includes(t) && !(t === 'p' && st.slice(st.indexOf('p')).includes('li'))) {
      while (st.at(-1) !== t) out.push(`</${st.pop()}>`);
      st.pop(); out.push(x);
    }
  }
  while (st.length) out.push(`</${st.pop()}>`);
  return out.join('');
}
function clean(c) {
  c = c.replace(/<(script|style|iframe)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<(?=[\d\s=])/g, '&lt;').replace(/&(?!#?\w+;)/g, '&amp;')
    .replace(/\*\*([^*\n<]+)\*\*/g, '<strong>$1</strong>').replace(/(?<![\w*])\*([^*\n<]{2,80})\*(?![\w*])/g, '<em>$1</em>')
    .replace(/<(\w+)([^>]*)>/g, (m, t, a) => '<' + t + (a.match(/(?:href|colspan|rowspan)="[^"]*"/g) || []).map((y) => ' ' + y).join('') + '>') // drops old classes and inline styles
    .replace(/<a href="#">([\s\S]*?)<\/a>/g, '$1')
    .replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<h1>/g, '<h2>').replace(/<\/h1>/g, '</h2>');
  const toc = [];
  c = balance(c).replace(/<h2>([\s\S]*?)<\/h2>/g, (m, h) => { const i = 's' + (toc.length + 1); toc.push([i, h.replace(/<[^>]+>/g, '').trim()]); return `<h2 id="${i}">${h}</h2>`; });
  return [c, toc];
}
const tpl = relink(read('_article.html'), '_article.html');
const words = (t) => new Set(t.toLowerCase().match(/[\p{L}\p{N}_]{5,}/gu) || []);
const base = JSON.parse(read('about.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'][0];
for (const p of posts) {
  const [body, toc] = clean(p.content), [im, w, h] = PIC[p.banner] || PIC['/Sthapatya/ELEVATION 5.webp'], u = B + 'blog/' + p.slug + '/', pic = `${B}img/journal-${im}.jpg`;
  const mine = words(p.title), near = (q) => [...words(q.title)].filter((x) => mine.has(x)).length;
  const same = posts.filter((q) => q !== p && topic(q) === topic(p)).map((q) => [near(q), q]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  // the closest matches are often rewrites of the same subject, so take one of those and two recent others
  const recent = new Set(posts.slice(0, 40)), rel = [...same.slice(0, 1), ...same.slice(1).filter((q) => recent.has(q)).slice(-2)];
  const [svc, name] = topic(p) === '3d' ? [url['service-3d-interiors'], '3D interior visualization'] : [url['service-interior-design'], 'interior design'];
  const i = p.title.indexOf(': '), head = i < 0 ? esc(p.title) : `${esc(p.title.slice(0, i))}<small>${esc(p.title.slice(i + 2))}</small>`;
  const main = `<section class="hero art"><img src="/img/journal-${im}.jpg" alt="" width="${w}" height="${h}" fetchpriority="high">
<div class="say g in"><div><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><a href="/blog/">Journal</a></nav><h1><span class="ln"><span>${head}</span></span></h1></div></div></section>
<article class="g sec read"><aside><dl class="meta"><div><dt>Written by</dt><dd>${esc(p.author)}</dd></div><div><dt>Published</dt><dd><time datetime="${iso(p)}">${nice(p)}</time></dd></div><div><dt>Reading</dt><dd>${esc(p.readTime.replace(' min read', ' minutes'))}</dd></div></dl>
<nav class="toc" aria-label="In this article">${toc.map(([k, t]) => `<a href="#${k}">${t}</a>`).join('')}</nav></aside>
<div class="text"><p class="lead sm">${esc(p.excerpt)}</p>
${body}
<p class="ask">Planning something similar? <a href="tel:${p.author.startsWith('Vish') ? '+918758395671' : '+918320695380'}">Call ${esc(p.author.split(' ')[0])}</a>, or read about our <a href="${svc}">${name}</a> work.</p></div></article>
<section class="g sec split"><div class="up"><h2>Read next</h2></div><div>${rel.map((q) => `<a class="post" href="${link(q)}">${esc(q.title)}<span class="soft">${nice(q)}</span></a>`).join('')}<a class="go more" href="/blog/">All articles</a></div></section>
<section class="cta"><a class="g" href="${url.contact}"><span class="up"><span>Show us your space</span></span><span class="go">Start a project</span></a></section>`;
  const crumb = [['Home', B], ['Journal', B + 'blog/'], [p.title, u]].map(([n, item], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item }));
  const desc = p.metaDescription || p.excerpt;
  const ld = ldTag([structuredClone(base), { '@type': 'BreadcrumbList', itemListElement: crumb }, { '@type': 'BlogPosting', headline: p.title, description: desc, image: pic, datePublished: iso(p), dateModified: iso(p), inLanguage: 'en-IN', author: { '@type': 'Person', name: p.author }, publisher: { '@id': B + '#studio' }, mainEntityOfPage: u, keywords: (p.tags || []).join(', ') }]);
  const parts = { head: tags(p.metaTitle || p.title, desc, u, pic, 'article'), ld, main };
  write(`blog/${p.slug}/index.html`, finish(tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => parts[k])));
}

/* ---------- feed and sitemap ---------- */
write('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Craft Design Studio | Journal</title>
    <link>${B}blog/</link>
    <description>Notes on rooms, renders and materials from Craft Design Studio in Morbi and Rajkot, Gujarat.</description>
    <language>en-in</language>
    <atom:link href="${B}rss.xml" rel="self" type="application/rss+xml" />
${posts.map((p) => `    <item><title>${esc(p.title)}</title><link>${B}blog/${p.slug}/</link><guid isPermaLink="true">${B}blog/${p.slug}/</guid><description>${esc(p.metaDescription || p.excerpt)}</description><pubDate>${when(p).toUTCString()}</pubDate><category>${esc(p.category)}</category></item>`).join('\n')}
  </channel>
</rss>`);
const EDITED = '2026-12-23'; // last time the designed pages changed
const rows = [...files.map((f) => [url[f.slice(0, -5)], EDITED]), ...posts.map((p) => [link(p), iso(p) > EDITED ? iso(p) : EDITED])].sort((a, b) => (a[0].startsWith('/blog/') - b[0].startsWith('/blog/')) || (a[0] < b[0] ? -1 : 1));
const map = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.map(([u, d]) => `  <url><loc>${B}${u.slice(1)}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync('public/sitemap.xml', map); write('sitemap.xml', map); // the bot commits public/sitemap.xml
console.log(`Built ${files.length} pages and ${posts.length} articles.`);
