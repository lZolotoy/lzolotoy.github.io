// HTML for the cards and panels. All texts come from data/content.js.
export const ICONS = {
  github: '<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  mail: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>',
  phone: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11.5 11.5 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z"/></svg>',
  play: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/></svg>',
  link: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg>',
  download: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',
  pin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  sun: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
  moon: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>'
};


ICONS.home = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 11.500 12 4l8.500 7.500M6 9.500V20h12V9.500M10 20v-6h4v6"/></svg>';
ICONS.flip = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14.5-2.5L20 8M20 4v4h-4M20 15a8 8 0 0 1-14.5 2.5L4 16M4 20v-4h4"/></svg>';
ICONS.image = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="m4 17 5-5 4 4 2.500-2.500L20 17"/><circle cx="15.500" cy="9.500" r="1.400"/></svg>';
ICONS.pad = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 7h9a5 5 0 0 1 4.900 4l.9 4.500a2.500 2.500 0 0 1-4.400 2L16 15H8l-1.900 2.500a2.500 2.500 0 0 1-4.400-2L2.600 11a5 5 0 0 1 4.900-4ZM8 9.500v3M6.500 11h3M15.500 11h.01M17.500 11h.01"/></svg>';
const w = (d) => `<svg viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
export const WORLD_ICONS = {
  archive: w('<path d="M4 9.500A2.500 2.500 0 0 1 6.500 7H12l3 3.500h10.500A2.500 2.500 0 0 1 28 13v11a2.500 2.500 0 0 1-2.500 2.500h-19A2.500 2.500 0 0 1 4 24z"/><path d="M21 10.500v2.200M21 15v2.200M19.500 19.500h3v3h-3z"/>'),
  skills: w('<path d="M10.500 19.500a7 7 0 1 1 9.500 1.500"/><path d="M10 14.500c-4 3-6 6-5.200 7.400 1.300 2.200 8.300.6 14.200-3s9.500-8.200 8.200-10.300c-.8-1.300-3.200-1.300-6.200-.2"/>'),
  about: w('<circle cx="16" cy="10.500" r="5.500"/><path d="M5 27.500c1-6.500 5.500-9.500 11-9.500s10 3 11 9.500"/>'),
  contact: w('<rect x="4" y="7" width="24" height="18" rx="3"/><path d="m5 9 11 9 11-9"/>'),
  section: w('<path d="M7 4.500h18v23H7zM11.500 11h9M11.500 16h9M11.500 21h5"/>'),
  room: w('<path d="M4.500 15 16 5l11.500 10M8 12.500V27h16V12.500M13 27v-8h6v8"/>'),
  tower: w('<path d="M5 27h22M8 27v-6h6v-6h6V9h5v18M22 9V4l4 1.500L22 7"/>'),
  battle: w('<rect x="4.500" y="9" width="11" height="16" rx="2" transform="rotate(-14 10 17)"/><rect x="16.500" y="9" width="11" height="16" rx="2" transform="rotate(14 22 17)"/><rect x="10.500" y="6" width="11" height="16" rx="2" fill="var(--c)"/><path d="m16 10.500 2.500 3.500-2.500 3.500-2.500-3.500z"/>'),
  cinema: w('<rect x="4.500" y="12" width="23" height="14" rx="2"/><path d="m4.500 12 22-6M11 10.200l2.500-4M17.500 8.500 20 4.600M13.500 16.500v5l4.500-2.500z"/>'),
  hardware: w('<rect x="9" y="9" width="14" height="14" rx="2"/><rect x="13" y="13" width="6" height="6"/><path d="M12 9V5M16 9V5M20 9V5M12 27v-4M16 27v-4M20 27v-4M9 12H5M9 16H5M9 20H5M27 12h-4M27 16h-4M27 20h-4"/>'),
  platformer: w('<path d="M3.500 27h25M3.500 14h9M19.500 14h9M12.500 6v21M19.500 6v21M12.500 9.500h7M12.500 14h7M12.500 18.500h7M12.500 23h7"/>'),
  gym: w('<path d="M11 16h10M8 9.500v13M11 7.500v17M24 9.500v13M21 7.500v17M5 13v6M27 13v6"/>'),
  mobile: w('<rect x="9.500" y="4" width="13" height="24" rx="3"/><path d="M14.500 24.500h3"/>'), web: w('<rect x="4" y="6" width="24" height="20" rx="2.500"/><path d="M4 12h24"/>'), desktop: w('<rect x="4" y="5" width="24" height="16" rx="2"/><path d="M11 27h10M16 21v6"/>'), backend: w('<ellipse cx="16" cy="8" rx="10" ry="3.500"/><path d="M6 8v16c0 2 4.500 3.500 10 3.500S26 26 26 24V8M6 16c0 2 4.500 3.500 10 3.500S26 18 26 16"/>'), game: w('<path d="M10 10h12a6 6 0 0 1 6 6l1 6a3.200 3.200 0 0 1-6 1.500L21 20H11l-2 3.500A3.200 3.200 0 0 1 3 22l1-6a6 6 0 0 1 6-6ZM11 13v4M9 15h4M21 15h.01"/>')
};
export const $ = (s, r) => (r || document).querySelector(s);
export const list = (x) => (Array.isArray(x) ? x : x ? [x] : []);
export const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const safeUrl = (u) => { const s = String(u == null ? '' : u).trim(); return /^(javascript|data|vbscript):/i.test(s) ? '#' : s; };
export const isExternal = (u) => /^https?:\/\//i.test(u);
export const fmt = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, x, u) => { const l = safeUrl(u); return `<a href="${l}"${isExternal(l) ? ' target="_blank" rel="noopener"' : ''}>${x}</a>`; });
export const slug = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
export const catKeys = (p) => list(p.category);
export const linkIcon = (u) => /github\.com/i.test(u) ? ICONS.github : /^mailto:/i.test(u) ? ICONS.mail : /\.(pdf|docx?)$/i.test(u) ? ICONS.download : ICONS.link;
const ext = (u) => (isExternal(u) ? ' target="_blank" rel="noopener"' : '');
const btn = (u, label, icon, cls = '') => `<a class="btn ${cls}" href="${esc(safeUrl(u))}"${ext(safeUrl(u))}>${icon || linkIcon(u)}<span>${esc(label)}</span></a>`;

function contactButtons(P, email) {
  let h = ''; list(P.resumes).forEach((r) => { if (r && r.file) h += `<a class="btn btn--main" href="${esc(safeUrl(r.file))}" download>${ICONS.download}<span>${esc(r.label || 'Download CV')}</span></a>`; });
  if (email && P.email) h += btn('mailto:' + P.email, 'Email me', ICONS.mail, h ? '' : 'btn--main');
  list(P.links).forEach((l) => { if (l && l.url) h += btn(l.url, l.label || l.url); }); return h;
}
// worlds as icons on the desktop of the monitor; also used at the end of every world
const worldLink = (s, cls) => `<a class="${cls}" href="#${esc(s.id)}" data-world="${esc(s.id)}" style="--c:${esc(s.color)}"><span class="${cls}__tile">${WORLD_ICONS[s.icon] || WORLD_ICONS.desktop}</span><span class="${cls}__name">${esc(s.title)}</span></a>`;
const pageLink = (s, cls) => `<a class="${cls} ${cls}--small${s.icon === 'archive' ? ` ${cls}--zip` : ''}" href="#${esc(s.id)}"><span class="${cls}__tile">${WORLD_ICONS[s.icon]}</span><span class="${cls}__name">${esc(s.nav)}</span></a>`;
export const deskHtml = (S, pages) => { const row = pages.map((s) => pageLink(s, 'dicon')); return `<div class="desk" id="desk"><nav class="desk__icons" style="--n:${S.length < 5 ? S.length : Math.ceil(S.length / 2)}" aria-label="Worlds">${S.map((s) => worldLink(s, 'dicon')).join('')}</nav><nav class="desk__icons desk__icons--small" style="--n:${row.length < 5 ? row.length : Math.ceil(row.length / 2)}" aria-label="Sections">${row.join('')}</nav><p class="desk__bar" aria-hidden="true"><time id="desk-time"></time></p></div>`; };
const roomBtn = () => `<a class="btn btn--room" href="#top">${ICONS.home}<span>Back to the room</span></a>`;
export const panelGates = (S, pages) => `<div class="panel panel--gates"><h2>${S.length > 1 ? 'Next worlds' : 'Next world'}</h2><div class="gates">${S.map((s) => worldLink(s, 'gate')).join('')}</div><nav class="btns" aria-label="Sections">${pages.map((s) => `<a class="btn" href="#${esc(s.id)}"><span class="btn__icon">${WORLD_ICONS[s.icon]}</span><span>${esc(s.nav)}</span></a>`).join('')}</nav>${roomBtn()}</div>`;
// SVG with its own colours, for drawing on a canvas
export const iconSvg = (icon, c) => (WORLD_ICONS[icon] || WORLD_ICONS.desktop).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="368" height="368" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" `).replace('var(--c)', c);

export function heroHtml(P, S, pages) {
  const first = String(P.name || '').split(' ');
  return `<div class="shade" aria-hidden="true"></div><div class="hero"><h1 class="hero__name">${first.map((x) => `<span>${esc(x)}</span>`).join(' ')}</h1>${P.role ? `<p class="hero__role">${esc(P.role)}</p>` : ''}${P.headline ? `<p class="hero__line">${fmt(P.headline)}</p>` : ''}<div class="btns">${contactButtons(P, true)}</div></div>${S.length ? deskHtml(S, pages) : ''}<p class="cue" aria-hidden="true"><span class="cue__w"></span><span>${S.length > 1 ? 'Choose a world on the screen or scroll to enter' : 'Scroll to enter'} <b id="cue-world"></b></span></p>`;
}

// numbers about a project, shown next to its links or instead of them
function statsHtml(s) {
  const items = list(s && s.items).filter((x) => x && x.value != null && x.value !== ''); if (!items.length) return '';
  return `<div class="stats"><ul aria-label="Project statistics">${items.map((x) => `<li><b>${esc(x.value)}</b> <span>${esc(x.label || '')}</span></li>`).join('')}</ul>${s.note ? `<p>${fmt(s.note)}</p>` : ''}</div>`;
}
const galleries = {}; const src = (g) => (typeof g === 'string' ? g : (g && g.src) || '');
export function projectCard(p, CATS) {
  const id = p.id || slug(p.title), keys = catKeys(p), c = (CATS[keys[0]] || {}).color || '#6B4EFF', imgs = [];
  if (p.cover) imgs.push({ src: p.cover, caption: p.coverCaption || p.title }); list(p.gallery).forEach((g) => { if (src(g)) imgs.push({ src: src(g), caption: g.caption || '' }); }); galleries[id] = { title: p.title, imgs };
  const facts = [p.role, p.team, p.period].filter(Boolean), hl = list(p.highlights), tech = list(p.tech), team = list(p.teamTech), back = hl.length || team.length || p.note;
  let act = ''; if (p.world === 'platformer') act += `<button class="btn btn--main gl-only" type="button" data-play>${ICONS.pad}<span>Play a mini-level</span></button>`;
  list(p.demos).forEach((d) => { if (d && d.url) act += `<button class="btn btn--demo" type="button" data-label="${esc(d.label || '')}" data-video="${esc(safeUrl(d.url))}" data-title="${esc(p.title + ': ' + (d.label || 'Demo'))}">${ICONS.play}<span>${esc(d.label || 'Watch demo')}</span></button>`; });
  if (imgs.length) act += `<button class="btn" type="button" data-gallery="${esc(id)}" data-index="0">${ICONS.image}<span>Screenshots</span></button>`;
  list(p.links).forEach((l) => { if (l && l.url) act += btn(l.url, l.label || 'Link'); });
  return `<article class="pcard" style="--c:${esc(c)}"><div class="pcard__in">
    <div class="pcard__side pcard__front"><header class="pcard__head"><h2>${esc(p.title)}</h2></header><div class="pcard__body"><div class="pcard__scroll">
      <p class="pcard__type"><span>${esc(keys.map((k) => (CATS[k] || {}).label || k).join(' / '))}</span>${p.status ? `<strong>${esc(p.status)}</strong>` : ''}</p>
      ${p.cover ? `<button class="pcard__cover" type="button" data-gallery="${esc(id)}" data-index="0" aria-label="Open images of ${esc(p.title)}"><img src="${esc(safeUrl(p.cover))}" alt="" loading="lazy" onerror="this.parentNode.remove()"></button>` : ''}
      ${p.summary ? `<p class="pcard__text">${fmt(p.summary)}</p>` : ''}${facts.length ? `<p class="pcard__facts">${facts.map(esc).join('<br>')}</p>` : ''}${statsHtml(p.stats)}
      ${tech.length ? `<ul class="chips" aria-label="Technologies">${tech.map((t) => `<li data-tech="${esc(t)}">${esc(t)}</li>`).join('')}</ul>` : ''}</div><div class="btns">${act}</div></div>${back ? `<button class="flip" type="button" data-flip>${ICONS.flip}What I built</button>` : ''}</div>
    <div class="pcard__side pcard__back"><header class="pcard__head"><h3>What I built</h3></header><div class="pcard__body" tabindex="-1">
      ${p.subtitle ? `<p class="pcard__sub">${fmt(p.subtitle)}</p>` : ''}${hl.length ? `<ul class="hl">${hl.map((t) => `<li>${fmt(t)}</li>`).join('')}</ul>` : ''}${p.note ? `<p class="pcard__note">${fmt(p.note)}</p>` : ''}
      ${team.length ? `<p class="pcard__note">Built by the rest of the team</p><ul class="chips chips--soft">${team.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>
      <button class="flip" type="button" data-flip>${ICONS.flip}Turn back</button></div></div></article>`;
}
export const panelSkills = (gs) => `<div class="panel"><h2>Skills</h2><dl class="skills">${gs.map((g, i) => `<div data-group="${i}"><dt>${esc(g.group)}</dt><dd>${list(g.items).map((t) => typeof t === 'string' ? `<b>${esc(t)}</b>` : `<span>${esc(t.name)}${t.level ? ` <i>${esc(t.level)}</i>` : ''}</span>`).join(', ')}</dd></div>`).join('')}</dl>${roomBtn()}</div>`;
export const panelAbout = (P, D) => `<div class="panel"><h2>About</h2>${list(P.about).map((t) => `<p>${fmt(t)}</p>`).join('')}${list(D.education).length ? `<h3>Education</h3>${list(D.education).map((e) => `<p>${[e.degree && `<strong>${fmt(e.degree)}</strong>`, fmt(e.place || ''), fmt(e.period || ''), fmt(e.text || '')].filter(Boolean).join('<br>')}</p>`).join('')}` : ''}${list(D.languages).length ? `<h3>Languages</h3><dl class="langs">${list(D.languages).map((l) => `<div><dt>${esc(l.name)}</dt><dd>${esc(l.level)}</dd></div>`).join('')}</dl>` : ''}${roomBtn()}</div>`;
export function panelSection(s) {
  const items = list(s.items).map((t) => (typeof t === 'string' ? (s.type === 'text' ? { text: t } : { title: t }) : t));
  return `<div class="panel"><h2>${esc(s.title || '')}</h2>${s.intro ? `<p>${fmt(s.intro)}</p>` : ''}<div class="items">${items.map((t) => `<div class="item">${t.image ? `<img src="${esc(safeUrl(t.image))}" alt="${esc(t.title || '')}" loading="lazy">` : ''}${t.title ? `<h3>${fmt(t.title)}</h3>` : ''}${t.subtitle || t.date ? `<p class="item__meta">${[t.subtitle, t.date].filter(Boolean).map(fmt).join(', ')}</p>` : ''}${t.text ? `<p>${fmt(t.text)}</p>` : ''}${list(t.tags).length ? `<ul class="chips">${list(t.tags).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${t.link ? `<a href="${esc(safeUrl(t.link))}"${ext(safeUrl(t.link))}>${esc(t.linkLabel || 'Open')}</a>` : ''}</div>`).join('')}</div>${roomBtn()}</div>`;
}
export const panelContact = (P) => `<div class="panel panel--contact"><h2>Contact</h2>${P.email ? `<a class="mail" href="mailto:${esc(P.email)}">${esc(P.email)}</a>` : ''}${P.phone ? `<p><a href="tel:${esc(String(P.phone).replace(/[^+\d]/g, ''))}">${esc(P.phone)}</a></p>` : ''}${P.location ? `<p>${esc(P.location)}</p>` : ''}<div class="btns">${contactButtons(P, false)}</div>${roomBtn()}</div>`;

/* ---------- media viewer ---------- */
function embed(u) { u = String(u); let m = u.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i); if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview'; m = u.match(/(?:youtube\.com\/watch\?[^#]*v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/i); if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1]; m = u.match(/vimeo\.com\/(\d+)/i); return m ? 'https://player.vimeo.com/video/' + m[1] : null; }
const host = (u) => /drive\.google/i.test(u) ? 'Google Drive' : /youtu/i.test(u) ? 'YouTube' : /vimeo/i.test(u) ? 'Vimeo' : 'the original site';
// every project as a fan of cards, one group per world
// Projects.zip: every project once, with its first picture (three pictures side by side when they are phone screens)
export const picsOf = (p) => [p.cover, ...list(p.gallery).map(src)].filter(Boolean).slice(0, 3).map(safeUrl);
export const panelFiles = (files) => `<div class="panel panel--files"><div class="files__bar"><span class="files__icon" aria-hidden="true">${WORLD_ICONS.archive}</span><h2>Projects.zip</h2>${roomBtn()}</div><div class="files">${files.map(({ p, id, color, icon, worlds }, i) => `<a class="file" href="#${esc(id)}" data-file="${i}" style="--c:${esc(color)}"><span class="file__pic" aria-hidden="true"><span class="file__icon">${icon}</span>${picsOf(p).map((s) => `<img src="${esc(s)}" alt="" loading="lazy">`).join('')}</span><span class="file__text"><strong>${esc(p.title)}</strong><span class="file__worlds">${worlds.map((w) => `<span style="--w:${esc(w.color)}">${esc(w.title)}</span>`).join('')}</span></span></a>`).join('')}</div></div>`;

export function setupViewer(D, onToggle) {
  const dlg = $('#viewer'), stage = $('#viewer-stage'), title = $('#viewer-title'), cap = $('#viewer-caption'), prev = $('#viewer-prev'), next = $('#viewer-next'); let cur = null, last = null;
  const open = () => { if (dlg.open) return; last = document.activeElement; dlg.showModal(); onToggle(true); }, close = () => { stage.innerHTML = ''; cur = null; if (dlg.open) dlg.close(); onToggle(false); if (last) last.focus({ preventScroll: true }); };
  const image = (id, i) => { const g = galleries[id]; if (!g || !g.imgs.length) return; i = (i + g.imgs.length) % g.imgs.length; cur = { id, i }; const m = document.createElement('img'); m.alt = g.imgs[i].caption || ''; m.onerror = () => { stage.innerHTML = `<p class="viewer__missing">Image not found: ${esc(g.imgs[i].src)}. Check the file name and path in data/content.js.</p>`; }; m.src = safeUrl(g.imgs[i].src); stage.replaceChildren(m); title.textContent = g.title; cap.textContent = (g.imgs[i].caption ? g.imgs[i].caption + '  ' : '') + (g.imgs.length > 1 ? `(${i + 1} of ${g.imgs.length})` : ''); prev.hidden = next.hidden = g.imgs.length < 2; };
  document.addEventListener('click', (e) => {
    const v = e.target.closest('[data-video]'), g = e.target.closest('[data-gallery]');
    if (v) { const u = v.dataset.video, s = embed(u); if (!s) { window.open(u, '_blank', 'noopener'); return; } cur = null; title.textContent = v.dataset.title || 'Demo'; stage.innerHTML = `<iframe class="viewer__frame" src="${esc(s)}" title="${esc(v.dataset.title || 'Demo video')}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture"></iframe>`; cap.innerHTML = `If the video does not start, <a href="${esc(u)}" target="_blank" rel="noopener">open it on ${esc(host(u))}</a>.`; prev.hidden = next.hidden = true; open(); }
    else if (g) { image(g.dataset.gallery, +g.dataset.index || 0); open(); }
  });
  $('#viewer-close').addEventListener('click', close); prev.addEventListener('click', () => cur && image(cur.id, cur.i - 1)); next.addEventListener('click', () => cur && image(cur.id, cur.i + 1));
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  addEventListener('keydown', (e) => { if (!dlg.open || !cur) return; if (e.key === 'ArrowLeft') image(cur.id, cur.i - 1); if (e.key === 'ArrowRight') image(cur.id, cur.i + 1); });
}
