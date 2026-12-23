// Page layouts. Text and images come from content/, never from here.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const join = (a, f = x => x) => a.map(f).join('');
const month = d => { const t = new Date(d + 'T12:00:00Z'); return /^\d{4}-\d\d-\d\d/.test(d || '') && !isNaN(t) ? t.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''; };
const latin = t => esc(t).replace('Citrullus lanatus', '<i>Citrullus lanatus</i>');

const NAMES = { studio: 'Studio', data: 'Data & AI', pharmacy: 'Pharmacy' };
const AREAS = {
  motion: ['studio', 'motion', 'Motion design'], graphic: ['studio', 'graphic', 'Graphic design'], brand: ['studio', 'brand', 'Brand design'], video: ['studio', 'video', 'Video editing'],
  analytics: ['data', 'analytics', 'Analytics'], automation: ['data', 'automation', 'AI automation'], 'ai-engineering': ['data', 'ai-engineering', 'AI engineering'],
  pharmacovigilance: ['pharmacy', 'pharmacovigilance', 'Pharmacovigilance'],
};
const CERT = { pharmacy: 'Pharmacy', pharmacovigilance: 'Pharmacovigilance', data: 'Data', ai: 'AI', design: 'Design', cms: 'CMS' };
const CERT_WORLD = { studio: ['design', 'cms'], data: ['data', 'ai'], pharmacy: ['pharmacy', 'pharmacovigilance'] };

// Drawn covers for projects that have no image yet.
const ART = {
  medicaid: `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="400" fill="#071B33"/><g fill="none" stroke="#2FC48D" stroke-width="3">${[...Array(24)].map((_, i) => `<rect x="${62 + (i % 8) * 66}" y="${52 + (i >> 3) * 104}" width="42" height="84" rx="21" opacity="${(.3 + (i % 5) * .15).toFixed(2)}"/>`).join('')}</g></svg>`,
  malaria: `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="400" fill="#0B7F58"/><g fill="none" stroke="#fff" stroke-width="2">${[...Array(13)].map((_, i) => `<circle cx="320" cy="200" r="${26 + i * 27}" opacity="${(1 - i * .07).toFixed(2)}" stroke-dasharray="${4 + i * 3} ${7 + i}"/>`).join('')}</g><circle cx="320" cy="200" r="13" fill="#fff"/></svg>`,
};

export function pages({ settings: S, projects, certificates, experience, publications, version }) {
  const out = [];
  const inWorld = w => projects.filter(p => p.worlds.includes(w));
  const real = ps => ps.filter(p => !p.demo);
  const contacts = [S.email && ['Email', 'mailto:' + S.email, S.email], S.whatsapp && ['WhatsApp', 'https://wa.me/' + String(S.whatsapp).replace(/\D/g, ''), '+' + String(S.whatsapp).replace(/\D/g, '')], S.linkedin && ['LinkedIn', S.linkedin], S.behance && ['Behance', S.behance], S.github && ['GitHub', S.github], S.youtube && ['YouTube', S.youtube]].filter(Boolean);
  const contact = (...names) => contacts.filter(c => names.includes(c[0]));

  function page({ path, world = 'home', css, js = [], title, desc, body, image, font, empty, plain }) {
    const r = path.endsWith('.html') ? (S.url ? new URL(S.url).pathname.replace(/\/?$/, '/') : '/') : '../'.repeat(path.split('/').filter(Boolean).length) || './';
    const full = path ? `${title}, ${S.name}` : S.name, canon = S.url && !plain ? `${S.url}/${path}` : '';
    const html = `<!doctype html>
<html lang="en" class="w-${world}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title><meta name="description" content="${esc(desc)}">${empty || plain ? '<meta name="robots" content="noindex">' : ''}
${canon ? `<link rel="canonical" href="${esc(canon)}"><meta property="og:url" content="${esc(canon)}">` : ''}<meta property="og:type" content="website"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}">${S.url && image ? `<meta property="og:image" content="${esc(S.url + '/' + image.src)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="icon" href="${r}assets/icon.svg?v=${version}" type="image/svg+xml">
${join([].concat(font || []), f => `<link rel="preload" href="${r}assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`)}
${join(['colors', 'base', ...css], c => `<link rel="stylesheet" href="${r}assets/css/${c}.css?v=${version}">`)}
${path === '' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: S.name, jobTitle: S.tagline, ...(S.url && { url: S.url }), sameAs: [S.linkedin, S.behance, S.github, S.youtube].filter(Boolean) }).replace(/</g, '\\u003c')}</script>` : ''}</head><body>
<a class="skip" href="#main">Skip to content</a>
${body(r)}
${join(js, f => `<script src="${r}assets/js/${f}.js?v=${version}"></script>`)}
</body></html>
`;
    out.push({ path, html, empty });
  }

  const pic = (r, i, alt, { sizes = '100vw', eager } = {}) => `<img src="${r}${i.src}" srcset="${r}${i.small} ${i.sw}w, ${r}${i.src} ${i.w}w" sizes="${sizes}" width="${i.w}" height="${i.h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
  const alt = (p, i = 0) => p.title + (p.role ? ', ' + p.role.toLowerCase() : '') + (i ? ` ${i + 1}` : '');
  const media = (r, p, o) => p.imgs[0] ? pic(r, p.imgs[0], alt(p), o) : p.vid ? `<img src="https://i.ytimg.com/vi/${p.vid}/hqdefault.jpg" alt="${esc(p.title)}" width="480" height="360" loading="lazy">` : ART[p.art] || `<span class="blank" aria-hidden="true">${esc(p.title)}</span>`;
  const video = (r, p) => p.vid ? `<div class="video"><button type="button" data-yt="${p.vid}" aria-label="Play ${esc(p.title)}">${media(r, p, { sizes: '(max-width:760px) 100vw, 60vw' })}<span aria-hidden="true"></span></button></div>` : '';
  // Practice pieces are labelled wherever they appear, so nobody mistakes them for client jobs.
  const line = p => [p.role, p.organisation, /^(Concept|Personal)/.test(p.kind || '') && p.kind.toLowerCase()].filter(Boolean).map(esc).join(', ') || esc(p.tools.join(', '));
  const json = d => `<script type="application/json" id="covers">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`;
  const nav = r => join(Object.keys(NAMES), w => `<a href="${r}${w}/">${esc(NAMES[w])}</a>`);
  const card = (r, p) => { const t = p.url ? 'a' : 'div'; return `<${t} class="card-p${p.demo ? ' demo' : ''}"${p.url ? ` href="${r}${p.url}"` : ''}><span class="m">${p.live ? `<canvas data-live="${esc(p.live)}" aria-hidden="true"></canvas>` : media(r, p, { sizes: '(max-width:760px) 100vw, 33vw' })}</span><b>${esc(p.title)}</b><span class="l">${line(p)}</span></${t}>`; };
  const certCard = (r, c) => { const href = c.href ? r + c.href : c.link, t = href ? 'a' : 'div'; return `<li class="cert${c.demo ? ' demo' : ''}" data-fields="${esc(c.fields.join(' '))}"><${t}${href ? ` href="${esc(href)}"` : ''}><span class="m">${c.img ? pic(r, c.img, `${c.title} certificate`, { sizes: '(max-width:760px) 50vw, 33vw' }) : `<span class="paper-c">${c.demo ? 'Add certificate' : c.href ? 'PDF' : 'Certificate'}</span>`}</span><b>${esc(c.title)}</b><span class="l">${[esc(c.issuer), month(c.date)].filter(Boolean).join(', ')}</span></${t}>${c.link && c.href ? `<a class="verify" href="${esc(c.link)}">Verify<span class="sr"> ${esc(c.title)}</span></a>` : ''}</li>`; };
  const certsFor = fields => certificates.filter(c => c.fields.some(f => fields.includes(f)));
  const certBlock = (r, w) => { const c = certsFor(CERT_WORLD[w]); return c.length ? `<section class="b certs" id="certificates"><h2>Certificates</h2><ul class="cg">${join(c, x => certCard(r, x))}</ul><p class="more"><a href="${r}certificates/">All certificates</a></p></section>` : ''; };
  const jobs = w => experience.filter(e => e.world === w);
  const expBlock = w => jobs(w).length ? `<section class="b" id="experience"><h2>Experience</h2><div class="spine" id="spine"><i></i>${join(jobs(w), e => `<div class="job"><h3>${esc(e.place)}</h3><span>${esc(e.role)}</span><span>${[e.start, e.end].filter(Boolean).map(esc).join(' to ')}</span>${(e.points || []).length ? `<ul>${join(e.points, x => `<li>${esc(x)}</li>`)}</ul>` : ''}</div>`)}</div></section>` : '';

  // Home
  const used = new Set();
  const take = (w, n) => { const ps = inWorld(w).filter(p => p.imgs.length), own = ps.filter(p => p.home === w || (w === 'pharmacy' && p.home !== 'data')), pool = [...own.map(p => p.imgs[0]), ...own.flatMap(p => p.imgs.slice(1))].filter(i => !used.has(i.src)).slice(0, n); pool.forEach(i => used.add(i.src)); return pool; };
  const byWorld = { pharmacy: take('pharmacy', 4), studio: take('studio', 4), data: take('data', 4) };
  page({
    path: '', css: ['home'], js: ['shared', 'home'], font: ['geist'], title: S.name, desc: S.tagline, image: byWorld.studio[0],
    body: r => `<nav class="top" aria-label="Main"><a href="${r}">${esc(S.name)}</a><div>${nav(r).replace(/<a /g, '<a class="x" ')}<a href="#contact">Contact</a></div></nav>
<main id="main"><section class="scene" id="scene"><div class="stage" id="stage"><h1>${esc(S.name)}</h1><p class="sub">${esc(S.tagline)}</p>
<a class="door s" href="studio/"><h2>Studio</h2><p>Motion, graphic, brand and video.</p><b>Enter studio</b></a>
<a class="door d" href="data/"><h2>Data &amp; AI</h2><p>Analytics, automation and AI engineering.</p><b>Explore the data</b></a>
<a class="door p" href="pharmacy/"><h2>Pharmacy<i>+</i></h2><p>Experience, certificates and projects.</p><b>See the practice</b></a></div></section>
<section class="end" id="contact"><h2>Contact</h2><ul>${join(contacts, ([n, u, t]) => `<li><a href="${esc(u)}">${n}</a><span>${esc(t || u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span></li>`)}<li><a href="certificates/">Certificates</a><span>All fields</span></li></ul></section></main>
${json(['studio', 'data', 'pharmacy'].map(w => byWorld[w].map(i => r + i.small).reverse()))}`,
  });

  // Studio
  const studio = inWorld('studio'), of = c => studio.filter(p => p.category === c);
  const graphic = studio.filter(p => !['motion', 'brand', 'video'].includes(p.category));
  const cases = graphic.filter(p => p.featured && p.imgs.length), rest = graphic.filter(p => !cases.includes(p));
  const fly = [...cases, ...studio.filter(p => !cases.includes(p) && p.category !== 'brand')].filter(p => p.imgs.length);
  const flyPool = [...new Set([...fly.map(p => p.imgs[0]), ...fly.flatMap(p => p.imgs.slice(1))])].slice(0, 7);
  const all = (r, a) => `<p class="more"><a href="${r}${AREAS[a][0]}/${AREAS[a][1]}/">All ${AREAS[a][2].toLowerCase().replace(/^ai /, 'AI ')}</a></p>`;
  page({
    path: 'studio/', world: 'studio', css: ['studio', 'cards'], js: ['shared', 'chrome', 'live', 'site', 'studio'], font: ['darker-grotesque'], title: 'Studio', desc: `Motion, graphic, brand and video work by ${S.name}.`, image: flyPool[0],
    body: r => `<header class="top"><a href="${r}">${esc(S.name)}</a>${S.behance ? `<a href="${esc(S.behance)}">Behance</a>` : ''}</header>
<nav class="dock" aria-label="Studio"><a href="#motion">Motion</a><a href="#graphic">Graphic</a><a href="#brand">Brand</a><a href="#video">Video</a><a href="#contact">Talk</a></nav>
<div class="back"><h1 class="words" id="words" aria-label="Studio: motion, graphic, brand, video"><span>Motion</span><span>Graphic</span><span>Brand</span><span>Video</span></h1><div class="rows" id="rows" aria-hidden="true">${'<span>motion motion motion motion</span>'.repeat(3)}</div></div>
<canvas id="gl" aria-hidden="true"></canvas>
<main id="main"><section class="scene" id="scene" aria-hidden="true"><div class="stage" id="fly"></div></section>
<section id="motion" aria-label="Motion design"><div class="gap" id="mspace"></div><div class="live">${join(of('motion'), p => p.demo ? `<figure><canvas data-live="${esc(p.live || 'flow')}" aria-hidden="true"></canvas><figcaption>${esc(p.title)}</figcaption></figure>` : `<figure><a href="${r}${p.url}">${media(r, p, { sizes: '(max-width:760px) 100vw, 60vw' })}<figcaption>${esc(p.title)}</figcaption></a></figure>`)}</div>${all(r, 'motion')}</section>
<div class="solid" id="solid"><section id="graphic" aria-label="Graphic design"><div>${join(cases, p => `<section class="case"><a class="shot" href="${r}${p.url}" aria-label="${esc(p.title)}">${join(p.imgs.slice(0, 5), i => pic(r, i, alt(p, p.imgs.indexOf(i)), { sizes: '(max-width:760px) 100vw, 55vw' }))}</a><div class="info"><p class="num" aria-hidden="true">${cases.indexOf(p) + 1}</p><div><h2><a href="${r}${p.url}">${esc(p.title)}</a></h2><p>${line(p)}</p></div></div></section>`)}</div>
${rest.length ? `<div class="sec tight"><div class="grid">${join(rest, p => card(r, p))}</div></div>` : ''}${all(r, 'graphic')}</section>
<section class="sec" id="brand"><h2>brand</h2>${join(of('brand'), p => `<a class="brand" href="${r}${p.url}"><div class="tiles n${Math.min(5, p.imgs.length)}">${join(p.imgs.slice(0, 5), i => pic(r, i, alt(p, p.imgs.indexOf(i)), { sizes: '(max-width:760px) 50vw, 40vw' }))}</div><p>${esc(p.title)}</p></a>`)}${all(r, 'brand')}</section></div>
<section class="sec" id="video"><h2>video</h2><div class="clip">${join(of('video'), p => p.vid ? `<div>${video(r, p)}<p><a href="${r}${p.url}">${esc(p.title)}</a></p></div>` : p.demo ? `<div><div class="slot">${esc(p.title)}</div></div>` : `<div>${card(r, p)}</div>`)}</div>${all(r, 'video')}</section>
<div class="solid">${expBlock('studio')}${certBlock(r, 'studio')}<section class="sec" id="contact"><h2>contact</h2><p class="links">${join(contact('Email', 'WhatsApp', 'Behance', 'YouTube', 'LinkedIn'), ([n, u]) => `<a href="${esc(u)}">${n}</a>`)}<a href="${r}data/">Data &amp; AI</a><a href="${r}pharmacy/">Pharmacy</a><a href="${r}">Home</a></p></section></div></main>
${json(flyPool.map(i => r + i.small))}`,
  });

  // Data and AI
  const data = inWorld('data'), work = data.filter(p => !['automation', 'ai-engineering'].includes(p.category));
  const shown = work.filter(p => p.imgs.length || p.art || p.featured || p.role !== 'Code'), code = work.filter(p => !shown.includes(p));
  const count = {}; work.filter(p => !p.demo).forEach(p => p.tools.forEach(t => count[t] = (count[t] || 0) + 1));
  const bars = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 6), top = bars[0]?.[1] || 1;
  const DEMO_ART = {
    automation: '<svg viewBox="0 0 520 220" fill="none" stroke="var(--blue)" stroke-width="2" aria-hidden="true"><path d="M90 110H190M330 110H430M260 75V40H380V75"/><g fill="var(--node)"><rect x="20" y="80" width="70" height="60" rx="16"/><rect x="190" y="75" width="140" height="70" rx="20" stroke="var(--mint)"/><rect x="430" y="80" width="70" height="60" rx="16"/></g></svg>',
    'ai-engineering': '<svg viewBox="0 0 520 220" stroke="var(--blue)" stroke-width="1.5" aria-hidden="true"><path fill="none" d="M90 50 260 35M90 50 260 110M90 50 260 185M90 110 260 35M90 110 260 110M90 110 260 185M90 170 260 35M90 170 260 110M90 170 260 185M260 35 430 80M260 110 430 80M260 185 430 80M260 35 430 145M260 110 430 145M260 185 430 145"/><g fill="var(--node)" stroke-width="2"><circle cx="90" cy="50" r="13"/><circle cx="90" cy="110" r="13"/><circle cx="90" cy="170" r="13"/><g stroke="var(--mint)"><circle cx="260" cy="35" r="13"/><circle cx="260" cy="110" r="13"/><circle cx="260" cy="185" r="13"/></g><circle cx="430" cy="80" r="13"/><circle cx="430" cy="145" r="13"/></g></svg>',
  };
  page({
    path: 'data/', world: 'data', css: ['data', 'cards'], js: ['shared', 'core', 'site', 'data'], font: ['geist'], title: 'Data & AI', desc: `Analytics, AI automation and AI engineering by ${S.name}.`, image: shown.find(p => p.imgs[0])?.imgs[0],
    body: r => `<nav class="bar-top glass" aria-label="Main"><a href="${r}">${esc(S.name)}</a><div><a class="x" href="#analytics">Analytics</a><a class="x" href="#ai">AI</a><a class="x" href="${r}studio/">Studio</a><a class="x" href="${r}pharmacy/">Pharmacy</a><a class="go" href="#contact">Let's talk</a></div></nav>
<main id="main"><section class="scene" id="scene"><div class="stage"><canvas id="c" aria-hidden="true"></canvas><div id="orbs" aria-hidden="true"></div>
<div class="say"><h1 aria-label="Data and AI"><span class="big">Data</span><span class="big r">&amp; AI</span></h1></div><div class="say"><p class="cap big">Analytics</p></div><div class="say"><p class="cap big">Health data</p></div><div class="say"><p class="cap big">AI systems</p></div></div></section>
<section class="b" id="analytics"><h2>Projects</h2><div class="rail" tabindex="0" role="region" aria-label="Data projects">${join(shown, p => `<a class="glass" href="${r}${p.url}"><span class="m">${media(r, p, { sizes: '(max-width:760px) 84vw, 680px' })}</span>${p.worlds.includes('pharmacy') ? '<b class="h">Health</b>' : ''}<span class="t">${esc(p.title)}<span>${esc(p.tools.join(', ') || p.role)}</span></span></a>`)}</div>${all(r, 'analytics')}</section>
<section class="b next"><div class="two">${bars.length ? `<div class="panel glass" id="bars"><h3>Projects by tool</h3>${join(bars, ([t, n]) => `<div class="bar"><p>${esc(t)}<b>${n}</b></p><i style="--v:${(n / top * 100).toFixed(1)}%"></i></div>`)}</div>` : ''}
${code.length ? `<div class="panel glass list"><h3>Code projects</h3>${join(code, p => `<a href="${r}${p.url}">${esc(p.title)}<span>${esc(p.tools.join(', '))}</span></a>`)}</div>` : ''}</div></section>
<section class="b next" id="ai"><h2>AI work</h2><div class="flow">${join(data.filter(p => ['automation', 'ai-engineering'].includes(p.category)), p => p.demo ? `<div class="panel glass">${DEMO_ART[p.category]}<h3>${esc(p.title)}</h3></div>` : `<a class="panel glass" href="${r}${p.url}"><span class="m">${media(r, p, { sizes: '(max-width:760px) 100vw, 50vw' })}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>`)}</div><p class="more"><a href="automation/">All AI automation</a><a href="ai-engineering/">All AI engineering</a></p></section>
${expBlock('data')}${certBlock(r, 'data')}
<section class="b wrap" id="contact"><h2>Contact</h2><div>${join(contact('Email', 'WhatsApp', 'LinkedIn', 'GitHub'), ([n, u], i) => `<a class="${n === 'Email' ? 'solid-b' : 'glass'}" href="${esc(u)}">${n}</a>`)}<a class="glass" href="${r}">Home</a></div></section></main>
${json([...shown.flatMap(p => p.imgs.slice(0, 1))].slice(0, 5).map(i => r + i.small))}`,
  });

  // Pharmacy
  const pharm = inWorld('pharmacy').sort((a, b) => (b.featured === true) - (a.featured === true));
  page({
    path: 'pharmacy/', world: 'pharmacy', css: ['pharmacy', 'cards'], js: ['shared', 'pharmacy'], font: ['hanken-grotesk'], title: 'Pharmacy', desc: `Pharmacy experience, research, certificates and projects. ${S.name}, ${S.degree}.`, image: pharm.find(p => p.imgs[0])?.imgs[0],
    body: r => `<header class="top"><a href="${r}">${esc(S.name)}</a><nav aria-label="Pharmacy"><a class="x" href="#experience">Experience</a><a href="#research">Research</a><a href="#certificates">Certificates</a><a href="#projects">Projects</a></nav></header>
<main id="main"><section class="hero"><canvas id="c" aria-hidden="true"></canvas><h1>Pharmacist</h1><p>${esc(S.degree)}</p></section>
${expBlock('pharmacy')}
${publications.length ? `<section class="b next" id="research"><h2>Research</h2>${join(publications, p => `<${p.link ? `a href="${esc(p.link)}"` : 'div'} class="paper"><h3>${latin(p.title)}</h3><p>${[p.role, p.journal].filter(Boolean).map(esc).concat(month(p.date) || []).join('<br>')}</p>${p.link ? '<b>Read the article</b>' : ''}</${p.link ? 'a' : 'div'}>`)}</section>` : ''}
${certBlock(r, 'pharmacy')}
<section class="b" id="projects"><h2>Projects</h2><div class="grid">${join(pharm, p => p.featured && p.imgs[0] ? `<a class="f" href="${r}${p.url}"><div class="m">${pic(r, p.imgs[0], alt(p), { sizes: '(max-width:760px) 100vw, 45vw' })}</div><div><h3>${esc(p.title)}</h3><p>${line(p)}</p>${p.stats.length ? `<div class="nums">${join(p.stats, s => `<div><b>${esc(s.number)}</b>${esc(s.label)}</div>`)}</div>` : ''}</div></a>` : card(r, p))}</div></section></main>
<footer id="contact"><h2>Contact</h2><div>${join(contact('Email', 'WhatsApp', 'LinkedIn'), ([n, u]) => `<a class="${n === 'Email' ? 'k' : ''}" href="${esc(u)}">${n}</a>`)}<a href="${r}studio/">Studio</a><a href="${r}data/">Data &amp; AI</a><a href="${r}">Home</a></div></footer>`,
  });

  const FONT = { studio: 'darker-grotesque', data: 'geist', pharmacy: 'hanken-grotesk', home: 'geist' };
  const head = (r, w, links) => `<header class="in-top"><a href="${r}">${esc(S.name)}</a><nav aria-label="Main">${links}</nav></header>`;
  const foot = r => `<footer class="in-foot" id="contact"><h2>Contact</h2><p>${join(contacts, ([n, u]) => `<a href="${esc(u)}">${n}</a>`)}</p></footer>`;

  // One shareable page per area
  for (const [key, [w, slug, name]] of Object.entries(AREAS)) {
    const ps = w === 'studio' && key === 'graphic' ? graphic : projects.filter(p => p.category === key), cs = key === 'pharmacovigilance' ? certsFor([key]) : [];
    const has = real(ps).length || cs.some(c => !c.demo);
    page({
      path: `${w}/${slug}/`, world: w, css: ['inner', 'cards'], js: ['shared', 'live', 'site'], font: [FONT[w]], title: name, desc: `${name} by ${S.name}.`, image: ps.find(p => p.imgs[0])?.imgs[0], empty: !has,
      body: r => `${head(r, w, `<a href="${r}${w}/">${esc(NAMES[w])}</a>` + join(Object.entries(AREAS).filter(([k, a]) => a[0] === w && k !== key), ([, a]) => `<a class="x" href="${r}${a[0]}/${a[1]}/">${a[2]}</a>`))}
<main id="main"><h1>${name}</h1>${key === 'video' ? `<div class="clip">${join(ps, p => p.vid ? `<div>${video(r, p)}<p><a href="${r}${p.url}">${esc(p.title)}</a></p></div>` : p.demo ? `<div><div class="slot">${esc(p.title)}</div></div>` : `<div>${card(r, p)}</div>`)}</div>` : ps.length ? `<div class="grid">${join(ps, p => card(r, p))}</div>` : ''}${cs.length ? `<ul class="cg">${join(cs, c => certCard(r, c))}</ul>` : ''}</main>${foot(r)}`,
    });
  }

  // One page per project
  const list = real(projects);
  for (const p of list) {
    const w = p.home, sib = list.filter(x => x.home === w), nxt = sib[(sib.indexOf(p) + 1) % sib.length], area = AREAS[p.category];
    const facts = [['Role', p.role], ['For', p.organisation], ['Type', p.kind], ['Date', month(p.date)], ['Tools', p.tools.join(', ')]].filter(f => f[1]);
    page({
      path: p.url, world: w, css: ['inner', 'cards'], js: ['shared', 'site'], font: [FONT[w]], title: p.title, desc: p.summary || [p.title, p.role, p.tools.join(', ')].filter(Boolean).join('. ') + '.', image: p.imgs[0],
      body: r => `${head(r, w, `<a href="${r}${w}/">${esc(NAMES[w])}</a>${area ? `<a href="${r}${area[0]}/${area[1]}/">${area[2]}</a>` : ''}`)}
<main id="main" class="project"><h1>${esc(p.title)}</h1><div class="lead${p.summary ? '' : ' solo'}">${p.summary ? `<p>${esc(p.summary)}</p>` : ''}<dl>${join(facts, ([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`)}</dl>
${p.link || p.file ? `<p class="acts">${p.link ? `<a href="${esc(p.link)}">${/github\.com/.test(p.link) ? 'View the code' : 'Open the project'}</a>` : ''}${p.file ? `<a href="${r}${esc(encodeURI(p.file))}">Open the PDF</a>` : ''}</p>` : ''}</div>
${p.stats.length ? `<div class="nums">${join(p.stats, s => `<div><b>${esc(s.number)}</b>${esc(s.label)}</div>`)}</div>` : ''}${video(r, p)}
<div class="shots n${p.imgs.length}">${join(p.vid ? p.imgs.slice(1) : p.imgs, i => pic(r, i, alt(p, p.imgs.indexOf(i)), { sizes: p.imgs.length === 1 ? '(max-width:760px) 100vw, 70vw' : '(max-width:760px) 100vw, 50vw', eager: i === p.imgs[0] }))}</div>
${nxt && nxt !== p ? `<a class="nextp" href="${r}${nxt.url}"><span>Next</span><b>${esc(nxt.title)}</b></a>` : ''}</main>${foot(r)}`,
    });
  }

  // Certificates, filtered by field
  const present = Object.keys(CERT).filter(f => certificates.some(c => c.fields.includes(f)));
  page({
    path: 'certificates/', css: ['inner', 'cards'], js: ['shared', 'site'], font: ['geist'], title: 'Certificates', desc: `Certificates held by ${S.name}.`, empty: !certificates.some(c => !c.demo),
    body: r => `${head(r, 'home', nav(r))}
<main id="main"><h1>Certificates</h1><div class="filter" role="group" aria-label="Filter by field"><button type="button" data-f="" aria-pressed="true">All</button>${join(present, f => `<button type="button" data-f="${f}" aria-pressed="false">${CERT[f]}</button>`)}</div><p class="sr" id="shown" aria-live="polite"></p><ul class="cg" id="certs">${join(certificates, c => certCard(r, c))}</ul></main>${foot(r)}`,
  });

  page({ path: '404.html', plain: true, css: ['inner', 'cards'], font: ['geist'], title: 'Page not found', desc: 'Page not found.', body: r => `${head(r, 'home', nav(r))}<main id="main"><h1>Page not found</h1><p class="lead"><a href="${r}"><u>Go to the homepage</u></a></p></main>` });
  return out;
}
