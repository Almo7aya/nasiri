#!/usr/bin/env node
// Generates every page that repeats portfolio data, so portfolio.js is the only place to edit:
//   projects/<slug>.html and ar/projects/<slug>.html, one pair per project;
//   the static work cards and contact links in index.html and ar/index.html
//   (app.js redraws both on load; the static copies serve crawlers and no-JS visitors).
// Usage: node build.js           write the files
//        node build.js --check   list files that are out of date and exit 1, write nothing
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const ROOT = __dirname;
const SITE = 'https://nasiri.online';
const CHECK = process.argv.includes('--check');

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'portfolio.js'), 'utf8'), sandbox, { filename: 'portfolio.js' });
const data = sandbox.window.PORTFOLIO;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Same rules as ytId() in app.js.
function ytId(raw) {
  try {
    const u = new URL(raw), parts = u.pathname.split('/').filter(Boolean);
    if (u.protocol !== 'https:' || u.port || u.username || u.password) return '';
    const normal = ['www.youtube.com', 'youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(u.hostname);
    const id = u.hostname === 'youtu.be' ? parts[0] : normal ? (u.pathname === '/watch' ? u.searchParams.get('v') : ['shorts', 'embed', 'live'].includes(parts[0]) ? parts[1] : '') : '';
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? id : '';
  } catch { return ''; }
}
const ytImg = (id, size) => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
const isFacebook = raw => { try { return /(^|\.)(facebook\.com|fb\.watch)$/.test(new URL(raw).hostname); } catch { return false; } };
// Same rules as fbVideo() in app.js: the video's own address, which Facebook's embedded player can read.
function fbVideo(raw) {
  try {
    const u = new URL(raw), parts = u.pathname.split('/').filter(Boolean);
    if (u.protocol !== 'https:' || u.port || u.username || u.password || !['www.facebook.com', 'facebook.com', 'm.facebook.com', 'web.facebook.com'].includes(u.hostname)) return '';
    const id = ['watch', 'video.php'].includes(parts[0]) ? u.searchParams.get('v') : parts[0] === 'reel' ? parts[1] : parts[1] === 'videos' ? parts.at(-1) : '';
    return /^\d{5,20}$/.test(id || '') ? id : '';
  } catch { return ''; }
}
const isAbsolute = raw => /^https:\/\//.test(raw || '');

const T = {
  en: {
    htmlOpen: '<html lang="en">', siteName: 'Ahmed Alnasiri', locale: 'en_US', otherLocale: 'ar_AR',
    root: '../', home: '../', skip: 'Skip to content',
    wordmark: 'AHMED <span>ALNASIRI</span>', navLabel: 'Primary navigation',
    nav: [['work', 'Work'], ['about', 'About'], ['services', 'Services'], ['contact', 'Contact']],
    language: slug => `<a class="language" href="../ar/projects/${slug}" hreflang="ar" lang="ar" dir="rtl">العربية</a>`,
    back: 'Back to selected work', creditsLabel: 'Project credits',
    rows: { brand: 'Client / Brand', artist: 'Artist', company: 'Production Company', role: 'My Role', year: 'Year', category: 'Category' },
    still: 'PROJECT STILL', storyHeading: 'About the production', finalHeading: 'Final video or campaign',
    watchYouTube: 'Watch the final video on YouTube', watchFacebook: 'Watch the video on Facebook', watchOther: 'Watch the video',
    footer: '<span>AHMED ALNASIRI</span><span>Yemen <span class="slash">/</span> Portfolio</span>',
    preloadFont: true,
    describe: v => `${v.title}${v.brand ? `${v.category === 'music' ? ' by ' : ' for '}${v.brand}` : ''}${v.year ? ` (${v.year})` : ''}. Ahmed Alnasiri, ${v.role}.`,
    categories: { commercials: 'Commercials & Advertising Campaigns', music: 'Music Videos', brand: 'Brand Films', field: 'Events & Field Productions' },
    contact: { whatsapp: 'WhatsApp', email: 'Email', instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn' },
  },
  ar: {
    htmlOpen: '<html lang="ar" dir="rtl">', siteName: 'أحمد النصيري', locale: 'ar_AR', otherLocale: 'en_US',
    root: '../../', home: '../', skip: 'تجاوز إلى المحتوى',
    wordmark: 'أحمد <span>النصيري</span>', navLabel: 'التنقل الرئيسي',
    nav: [['work', 'الأعمال'], ['about', 'نبذة'], ['services', 'الخدمات'], ['contact', 'التواصل']],
    language: slug => `<a class="language" href="../../projects/${slug}" hreflang="en" lang="en" dir="ltr">English</a>`,
    back: 'العودة إلى الأعمال المختارة', creditsLabel: 'بيانات المشروع',
    rows: { brand: 'العميل أو العلامة التجارية', artist: 'الفنان', company: 'شركة الإنتاج', role: 'دوري في المشروع', year: 'سنة التنفيذ', category: 'التصنيف' },
    still: 'لقطة من المشروع', storyHeading: 'عن الإنتاج', finalHeading: 'الفيديو النهائي أو الحملة',
    watchYouTube: 'شاهد الفيديو النهائي على يوتيوب', watchFacebook: 'شاهد الفيديو على فيسبوك', watchOther: 'شاهد الفيديو',
    footer: '<span>أحمد النصيري</span><span>اليمن <span class="slash">/</span> معرض الأعمال</span>',
    preloadFont: false,
    describe: v => `${v.title}${v.brand ? `${v.category === 'music' ? ' للفنان ' : ' لصالح '}${v.brand}` : ''}${v.year ? ` (${v.year})` : ''}. أحمد النصيري، ${v.role}.`,
    categories: { commercials: 'الإعلانات والحملات الإعلانية', music: 'الفيديوهات الموسيقية', brand: 'أفلام العلامات التجارية', field: 'الفعاليات والإنتاج الميداني' },
    contact: { whatsapp: 'واتساب', email: 'البريد الإلكتروني', instagram: 'إنستغرام', facebook: 'فيسبوك', linkedin: 'لينكدإن' },
  },
};

// ---- Validation: fail loudly rather than publish a broken page. ----
const problems = [], seen = new Set();
for (const [i, p] of (data.projects || []).entries()) {
  const where = `projects[${i}]${p && p.slug ? ` (${p.slug})` : ''}`;
  if (!p || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug || '')) { problems.push(`${where}: slug must be lowercase words joined by hyphens`); continue; }
  if (seen.has(p.slug)) problems.push(`${where}: duplicate slug`);
  seen.add(p.slug);
  if (!p.title) problems.push(`${where}: missing title`);
  if (!p.ar || !p.ar.title) problems.push(`${where}: missing ar.title`);
  if (!T.en.categories[p.category]) problems.push(`${where}: unknown category "${p.category}"`);
  if (p.image && !isAbsolute(p.image) && !fs.existsSync(path.join(ROOT, p.image))) problems.push(`${where}: image "${p.image}" not found`);
  if (isFacebook(p.video) && !fbVideo(p.video)) problems.push(`${where}: "${p.video}" can't be embedded. Open it and use the address it lands on (…/videos/123…, /reel/123…, /watch/?v=123…)`);
}
if (problems.length) { console.error('portfolio.js has problems:\n  ' + problems.join('\n  ')); process.exit(1); }

// A project in one language: the English fields overlaid with its "ar" block. Names fall back to
// English, but a write-up never does: an English paragraph on the Arabic page would be worse than none.
const view = (p, lang) => (lang === 'ar' ? { ...p, ...(p.ar || {}), slug: p.slug, category: p.category, video: p.video, image: p.image, story: (p.ar || {}).story } : p);
// Image paths in portfolio.js are relative to the site root.
const assetHref = (raw, root) => (isAbsolute(raw) ? raw : root + raw);
const assetAbsolute = raw => (isAbsolute(raw) ? raw : `${SITE}/${raw}`);

function projectPage(p, lang) {
  const t = T[lang], v = view(p, lang), id = ytId(p.video);
  // Links omit ".html": the host serves projects/<slug>.html at projects/<slug> and redirects the .html form there.
  const enUrl = `${SITE}/projects/${p.slug}`, arUrl = `${SITE}/ar/projects/${p.slug}`, url = lang === 'ar' ? arUrl : enUrl;
  const title = `${v.title} | ${t.siteName}`, description = t.describe(v), category = t.categories[p.category];
  const og = p.image ? { src: assetAbsolute(p.image) } : id ? { src: ytImg(id, 'maxresdefault'), w: 1280, h: 720 } : { src: `${SITE}/assets/og-image.jpg`, w: 1200, h: 630 };
  const head = [
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    `<title>${esc(title)}</title><meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="ar" href="${arUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}">`,
    `<link rel="icon" href="${t.root}assets/favicon.svg" type="image/svg+xml">`,
    `<meta property="og:type" content="website"><meta property="og:site_name" content="${t.siteName}"><meta property="og:locale" content="${t.locale}"><meta property="og:locale:alternate" content="${t.otherLocale}">`,
    `<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:image" content="${esc(og.src)}">${og.w ? `<meta property="og:image:width" content="${og.w}"><meta property="og:image:height" content="${og.h}">` : ''}<meta name="twitter:card" content="summary_large_image">`,
    t.preloadFont ? `<link rel="preload" href="${t.root}assets/fonts/Inter-latin.woff2" as="font" type="font/woff2" crossorigin>` : '',
    `<link rel="stylesheet" href="${t.root}style.css"><script src="${t.root}portfolio.js" defer></script><script src="${t.root}app.js" defer></script>`,
  ].join('');
  const nav = t.nav.map(([anchor, label]) => `<a href="${t.home}#${anchor}">${label}</a>`).join('') + t.language(p.slug);
  const media = p.image ? `<img src="${esc(assetHref(p.image, t.root))}" alt="">`
    : id ? `<img src="${ytImg(id, 'maxresdefault')}" alt="">`
    : `<div class="sample-image"><span>${t.still}</span></div>`;
  // A music video's "brand" is its artist.
  const label = k => (k === 'brand' && p.category === 'music' ? t.rows.artist : t.rows[k]);
  const rows = ['brand', 'company', 'role', 'year'].filter(k => v[k]).map(k => `<div><dt>${label(k)}</dt><dd>${esc(v[k])}</dd></div>`).join('')
    + `<div><dt>${t.rows.category}</dt><dd>${esc(category)}</dd></div>`;
  // Write-ups keep their line breaks (.detail-story p uses white-space: pre-line).
  const story = v.story ? `<section><h2>${t.storyHeading}</h2><p>${esc(String(v.story).trim())}</p></section>` : '';
  const watch = id ? { href: `https://www.youtube.com/watch?v=${id}`, label: t.watchYouTube }
    : p.video ? { href: p.video, label: isFacebook(p.video) ? t.watchFacebook : t.watchOther } : null;
  const finalVideo = watch ? `<section class="final-video"><h2>${t.finalHeading}</h2><p id="final-placeholder"><a class="text-link" href="${esc(watch.href)}" target="_blank" rel="noopener noreferrer">${watch.label}</a></p><div id="final-player"></div></section>` : '';
  return `<!doctype html>${t.htmlOpen}<head>${head}</head><body data-project="${p.slug}"><a class="skip" href="#main">${t.skip}</a>`
    + `<header class="site-header"><div class="shell nav"><a class="wordmark" href="${t.home}">${t.wordmark}</a><nav aria-label="${t.navLabel}">${nav}</nav></div></header>`
    + `<main class="shell detail" id="main"><header><a class="text-link" href="${t.home}#work">${t.back}</a><p class="kicker" style="margin-top:1.5rem">${esc(category)}</p><h1>${esc(v.title)}</h1>${v.role ? `<p class="lede">${esc(v.role)}</p>` : ''}</header>`
    + `<div class="detail-media">${media}</div>`
    + `<div class="detail-content"><aside aria-label="${t.creditsLabel}"><p class="kicker">${t.creditsLabel}</p><dl class="detail-meta">${rows}</dl></aside><div class="detail-story">${story}</div></div>`
    + `${finalVideo}</main><footer class="shell footer">${t.footer}</footer></body></html>`;
}

function card(p, lang) {
  const t = T[lang], v = view(p, lang), id = ytId(p.video), root = lang === 'ar' ? '../' : './';
  const img = p.image ? `<img src="${esc(assetHref(p.image, root))}" alt="" loading="lazy">`
    : id ? `<img src="${ytImg(id, 'hqdefault')}" srcset="${ytImg(id, 'sddefault')} 640w, ${ytImg(id, 'maxresdefault')} 1280w" sizes="(max-width:660px) 100vw, 50vw" alt="" loading="lazy">`
    : `<span class="micro">${lang === 'ar' ? 'لقطة من المشروع' : 'Project still'}</span>`;
  return `<article class="work-card"><a href="./projects/${p.slug}"><div class="thumb">${img}</div><div class="summary"><p class="kicker">${esc(t.categories[p.category])}</p><h3>${esc(v.title)}</h3>`
    + `${v.brand ? `<p>${esc(v.brand)}</p>` : ''}${v.role ? `<p>${esc(v.role)}</p>` : ''}</div></a></article>`;
}

// Same validation as the contact list in app.js.
function contactLinks(lang) {
  const c = data.contact || {}, hosts = { instagram: ['instagram.com', 'www.instagram.com'], facebook: ['facebook.com', 'www.facebook.com', 'm.facebook.com'], linkedin: ['linkedin.com', 'www.linkedin.com'], whatsapp: ['wa.me', 'api.whatsapp.com'] };
  return Object.entries(T[lang].contact).map(([key, label]) => {
    if (key === 'email') return typeof c.email === 'string' && /^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(c.email) ? `<li><a href="mailto:${esc(c.email)}">${label}</a></li>` : '';
    try { const u = new URL(c[key]); return u.protocol === 'https:' && !u.username && !u.password && !u.port && hosts[key].includes(u.hostname) ? `<li><a href="${esc(u.href)}" target="_blank" rel="noopener noreferrer">${label}</a></li>` : ''; } catch { return ''; }
  }).join('');
}

function homePage(file, lang) {
  let html = fs.readFileSync(file, 'utf8');
  const nl = html.includes('\r\n') ? '\r\n' : '\n';
  const swap = (re, inner, label) => {
    if (!re.test(html)) throw new Error(`${path.relative(ROOT, file)}: could not find the ${label} block`);
    html = html.replace(re, (_, open, _old, close) => open + inner + close);
  };
  swap(/(<div id="works" class="work-grid">\r?\n)([\s\S]*?)(<\/div>\r?\n\r?\n<\/section>)/, data.projects.map(p => card(p, lang) + nl).join(''), 'work cards');
  swap(/(<ul class="contact-list" id="contact-list">)([\s\S]*?)(<\/ul>)/, contactLinks(lang), 'contact list');
  return html;
}

// ---- Write (or check) ----
const outputs = new Map();
for (const lang of ['en', 'ar']) {
  const dir = path.join(ROOT, lang === 'ar' ? 'ar/projects' : 'projects');
  for (const p of data.projects) outputs.set(path.join(dir, p.slug + '.html'), projectPage(p, lang));
  const home = path.join(ROOT, lang === 'ar' ? 'ar/index.html' : 'index.html');
  outputs.set(home, homePage(home, lang));
}
const stale = [...outputs].filter(([file, html]) => !fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html).map(([file]) => file);
// Project pages whose slug is no longer in portfolio.js.
const orphans = ['projects', 'ar/projects'].flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.html')).map(f => path.join(ROOT, d, f))).filter(f => !outputs.has(f));
const rel = f => path.relative(ROOT, f).replace(/\\/g, '/');

if (CHECK) {
  if (!stale.length && !orphans.length) { console.log('All generated pages are up to date.'); process.exit(0); }
  for (const f of stale) console.log('out of date: ' + rel(f));
  for (const f of orphans) console.log('no longer in portfolio.js: ' + rel(f));
  console.log('Run "node build.js" to regenerate.');
  process.exit(1);
}
for (const f of stale) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, outputs.get(f)); console.log('wrote ' + rel(f)); }
for (const f of orphans) { fs.unlinkSync(f); console.log('removed ' + rel(f)); }
console.log(stale.length || orphans.length ? `Done: ${stale.length} written, ${orphans.length} removed.` : 'Nothing to do: all pages are up to date.');
