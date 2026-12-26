/*
 * Portfolio world. Reads window.PORTFOLIO (data/content.js), builds the page and flies the camera.
 * To change texts, projects, worlds or links edit data/content.js — not this file.
 */
import { createWorld } from './world.js';
import { THEMES } from './themes.js';
import { setupSound } from './sound.js';
import { WORLD_ICONS, esc, list, slug, catKeys, iconSvg, projectCard, panelSkills, panelAbout, panelSection, panelContact, panelGates, heroHtml, setupViewer, panelFiles, picsOf } from './ui.js';

const D = window.PORTFOLIO || {}, P = D.profile || {}, CATS = D.categories || {};
const $ = (s, r) => (r || document).querySelector(s), root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- which island belongs to which project ---------- */
const KNOWN = ['tower', 'towerApp', 'battle', 'cinema', 'hardware', 'platformer', 'gym', 'mobile', 'web', 'desktop', 'backend', 'game'];
const islandOf = (p) => KNOWN.includes(p.world) ? p.world : (KNOWN.includes(catKeys(p)[0]) ? catKeys(p)[0] : 'desktop');
const idOf = (p) => p.id || slug(p.title);

/* ---------- worlds: D.spheres + the `sphere` field of every project ---------- */
const projects = list(D.projects);
let spheres = list(D.spheres).map((s) => ({ ...s, id: s.id || slug(s.title), title: s.title || s.id, color: s.color || '#6B4EFF' }));
if (!spheres.length) spheres = [{ id: 'projects', title: 'Projects', color: '#6B4EFF', icon: 'desktop' }];
const spheresOf = (p) => {
  const want = list(p.sphere), ok = want.filter((id) => spheres.some((s) => s.id === id));
  if (want.length > ok.length) console.warn(`[portfolio] "${p.title}": there is no world "${want.filter((id) => !ok.includes(id)).join('", "')}" in the spheres list of data/content.js`);
  if (ok.length) return ok;
  const byCat = spheres.filter((s) => catKeys(p).some((c) => list(s.categories).includes(c))); return [(byCat[0] || spheres[0]).id];
};
const homes = new Map(projects.map((p) => [p, spheresOf(p)]));
spheres.forEach((s) => { const first = list(s.order), rank = (p) => { const i = first.indexOf(idOf(p)); return i < 0 ? first.length : i; }; s.projects = projects.filter((p) => homes.get(p).includes(s.id)).sort((a, b) => rank(a) - rank(b)); });
spheres = spheres.filter((s) => s.projects.length);
{ // a world without a theme takes a free one
  const used = new Set(spheres.map((s) => s.theme)), free = ['polar', 'sunset', 'breeze', 'circuit', 'arcade'].filter((t) => !used.has(t)); let i = 0;
  spheres.forEach((s) => { if (!THEMES[s.theme] || s.theme === 'info') s.theme = free.length ? free[i++ % free.length] : 'polar'; });
}

/* ---------- pages (one per place; Elevate-like projects share one page between worlds) ---------- */
const make = (s, html) => { const t = document.createElement('template'); t.innerHTML = `<section class="stop stop--${s.kind === 'hero' || s.kind === 'contact' ? s.kind : s.project ? 'project' : 'panel'}" id="${esc(s.id)}" aria-label="${esc(s.title)}" tabindex="-1"><div class="stop__pin">${html}</div></section>`; return t.content.firstChild; };
const sideOf = (i) => (i % 2 ? 'r' : 'l');
const colorOf = (p) => (CATS[catKeys(p)[0]] || {}).color || '#6B4EFF';
// Projects (all of them), Skills, About, extra sections and Contact: a route of their own, open from everywhere
const extra = []; {
  const add = (s, html) => { s.el = make(s, html); extra.push(s); };
  const files = spheres.flatMap((s) => s.projects.filter((p) => homes.get(p)[0] === s.id)).map((p) => ({ p, id: idOf(p), color: colorOf(p), icon: WORLD_ICONS[islandOf(p)] || WORLD_ICONS.desktop, worlds: homes.get(p).map((h) => spheres.find((q) => q.id === h)) }));
  if (files.length > 1) add({ id: spheres.concat(files).some((q) => q.id === 'projects') ? 'all-projects' : 'projects', kind: 'archive', title: 'Projects', side: 'r', nav: 'Projects', icon: 'archive', dests: files.map((f) => ({ id: f.id, title: f.p.title, color: f.color, svg: iconSvg(islandOf(f.p), f.color), pics: picsOf(f.p) })) }, panelFiles(files));
  if (list(D.skills).length) add({ id: 'skills', kind: 'skills', title: 'Skills', groups: list(D.skills), side: 'l', nav: 'Skills', icon: 'skills' }, panelSkills(list(D.skills)));
  if (list(D.education).length || list(D.languages).length || list(P.about).length) add({ id: 'education', kind: 'library', title: 'About', side: 'r', nav: 'About', icon: 'about' }, panelAbout(P, D));
  list(D.sections).forEach((s, i) => add({ id: s.id || slug(s.title), kind: 'library', title: s.title, side: sideOf(i), nav: s.nav === false ? '' : (s.navLabel || s.title), icon: 'section' }, panelSection(s)));
  add({ id: 'contact', kind: 'contact', title: 'Contact', side: 'l', nav: 'Contact', icon: 'contact' }, panelContact(P));
}
const menu = extra.filter((s) => s.nav), archive = extra.find((s) => s.kind === 'archive');
const hero = { id: 'top', kind: 'hero', title: 'Start' }; hero.el = make(hero, heroHtml(P, spheres, menu));
const pages = new Map(projects.map((p) => { const s = { id: idOf(p), title: p.title, project: p }; return [p, make(s, projectCard(p, CATS))]; }));


const routes = spheres.map((s, k) => {
  const stops = [{ ...hero }]; s.projects.forEach((p, i) => { const f = (p.focus || {})[s.id]; stops.push({ id: idOf(p), kind: islandOf(f && f.world ? { ...p, world: f.world } : p), title: p.title, project: p, focus: f, color: colorOf(p), el: pages.get(p), side: sideOf(i) }); });
  const others = spheres.slice(k + 1).concat(spheres.slice(0, k)).slice(0, 3);
  const g = { id: 'next-' + s.id, kind: 'gates', title: 'Next world', side: sideOf(s.projects.length), dests: others.map((o) => ({ id: o.id, title: o.title, color: o.color, svg: iconSvg(o.icon, o.color) })).concat({ id: 'top', title: 'Room', color: '#5B48B8', svg: iconSvg('room', '#5B48B8') }) };
  g.el = make(g, panelGates(others, menu)); stops.push(g);
  return { id: s.id, theme: s.theme, sphere: s, stops };
});
const info = { id: '*info', theme: 'info', stops: [{ ...hero }, ...extra] };
const all = routes.concat(info), home = routes[0] || info;

/* ---------- header and cards ---------- */
if (P.name) { document.title = P.name + ' – Portfolio'; }
$('#nav-list').innerHTML = (routes.length ? '<li class="nav-home"><a href="#top">Worlds</a></li>' : '') + routes.map((r) => `<li class="nav-world"><a href="#${esc(r.id)}" data-world="${esc(r.id)}">${esc(r.sphere.title)}</a></li>`).join('') + menu.map((s) => `<li${s === archive ? ' class="nav-files"' : ''}><a href="#${esc(s.id)}">${esc(s.nav)}</a></li>`).join('');
// the deck: the cards of the current world; all projects together are on the Projects island
const deck = $('#deck'); deck.innerHTML = projects.map((p) => `<a class="mini" href="#${esc(idOf(p))}" style="--c:${esc(colorOf(p))}" aria-label="${esc(p.title)}"><span class="mini__face">${WORLD_ICONS[islandOf(p)] || WORLD_ICONS.desktop}</span><span class="mini__tip">${esc(p.title)}</span></a>`).join('');
const minis = [...deck.querySelectorAll('.mini')], main = $('#main'), veil = $('#veil'), sound = setupSound($('#sound'));
let world = null, cur = -1, playing = false, lastWorld = home, route = home, stops = route.stops, els = [];

/* ---------- one route is on the page at a time ---------- */
let M = [];
function mount(r) {
  route = r; stops = r.stops; els = stops.map((s) => s.el); cur = -1;
  stops.forEach((s) => {
    s.el.classList.remove('side-l', 'side-r'); s.el.classList.add('side-' + (s.side || 'l'));
    if (s.project) { const f = s.focus || {}; s.el.querySelectorAll('[data-label]').forEach((b) => b.classList.toggle('btn--main', !!f.demo && b.dataset.label === f.demo)); s.el.querySelectorAll('[data-tech]').forEach((b) => b.classList.toggle('is-focus', list(f.tech).includes(b.dataset.tech))); }
  });
  [...main.children].forEach((e) => { if (!els.includes(e)) { e.classList.remove('is-on'); e.remove(); } }); els.forEach((e, i) => { if (main.children[i] !== e) main.insertBefore(e, main.children[i] || null); });
  document.querySelectorAll('.dicon').forEach((a) => a.classList.toggle('is-picked', a.dataset.world === r.id));
  const own = stops.filter((s) => s.project).map((s) => s.project); minis.forEach((m, i) => { m.hidden = !own.includes(projects[i]); }); own.forEach((p, k) => { const m = minis[projects.indexOf(p)]; m.style.setProperty('--i', k - (own.length - 1) / 2); deck.append(m); }); deck.hidden = !own.length;
  const pick = r.sphere || home.sphere; if (pick && $('#cue-world')) $('#cue-world').textContent = pick.title; if (r.sphere) lastWorld = r;
}
function use(r) { if (r === route && els.length) return; mount(r); layout(); measure(); if (world) world.setRoute(r); }

/* ---------- scroll position → place on the route ---------- */
// the smallest height of the page: with the address bar of a phone browser shown. The scene itself always fills the largest one
const probe = document.body.appendChild(Object.assign(document.createElement('i'), { className: 'probe' })), small = () => probe.offsetHeight || innerHeight;
function measure() { const vh = small(); M = els.map((e) => { const t = e.offsetTop; return [t, t + Math.max(1, e.offsetHeight - vh)]; }); }
function progress(y) {
  for (let i = 0; i < M.length; i++) {
    const [a, b] = M[i]; if (y <= b || i === M.length - 1) { if (y < a && i > 0) { const pb = M[i - 1][1]; return i - 0.5 + 0.5 * (y - pb) / Math.max(1, a - pb); } return i + 0.5 * Math.min(1, Math.max(0, (y - a) / (b - a))); }
  }
  return 0;
}
const rest = (i) => M[i][0] + (i ? (M[i][1] - M[i][0]) * 0.35 : 0);
function layout() {
  const w = innerWidth, h = small(), H = $('#world').clientHeight || h, tall = matchMedia('(max-width:859px) and (orientation:portrait)').matches;
  root.style.setProperty('--vh', h + 'px'); const top = $('.topbar').getBoundingClientRect().bottom;
  stops.forEach((s, i) => {
    const box = els[i].querySelector('.pcard,.panel,.hero'); if (!box) return; const r = box.offsetWidth, y = box.offsetTop;
    if (s.kind === 'hero') { // the whole monitor goes into the space that the texts leave free
      const cue = box.parentNode.querySelector('.cue').offsetTop, F = 1.4, x0 = tall ? 6 : box.offsetLeft + r + 14, x1 = w - 6 - (tall ? 0 : Math.max(0, w - $('.topbar').lastElementChild.getBoundingClientRect().right - 14)), y0 = tall ? y + box.offsetHeight + 8 : h < 520 ? top : 0, y1 = tall ? cue - 4 : h - (h < 520 ? 4 : 0);
      s.free = { w: x1 - x0, h: y1 - y0 }; const k = Math.min(s.free.w / F, s.free.h / 1.2, H / (2 * Math.tan((w / H < 0.8 ? 50 : 42) * Math.PI / 360) * (tall || h < 520 ? 2.1 : 2.75))); s.free = { w: k * F, h: k * 1.2 };
      const fw = k * F / 2, cx = tall ? w / 2 : Math.max(x0 + fw, Math.min(x1 - fw, w * 0.7)), cy = tall || h < 520 ? (y0 + y1) / 2 : H * 0.52; s.shift = { x: cx / w - 0.5, y: cy / H - 0.5 };
    } else if (tall) { s.free = Math.max(0.15, (y - top) / H); s.shift = { x: 0, y: (top + y) / 2 / H - 0.5 }; }
    else { const k = Math.min(0.27, (r + w * 0.05) / w / 2); s.shift = { x: s.side === 'r' ? -k : k, y: 0 }; }
  });
}
let was = 0;
function mark(p) {
  const i = Math.max(0, Math.min(stops.length - 1, Math.floor(p + 0.3)));
  if (was < 0.34 && p >= 0.34) sound.play('dive'); was = p; sound.scene(p < 0.6 && world ? 'room' : route.theme);
  els.forEach((e, j) => { const on = p > j - 0.16 && p < j + (j ? 0.66 : 0.54); if (on !== e.classList.contains('is-on')) e.classList.toggle('is-on', on); });
  if (i === cur) return; cur = i; settle(); const s = stops[i];
  root.dataset.stop = s.kind; minis.forEach((m, j) => { const a = !!s.project && s.project === projects[j]; m.classList.toggle('is-now', a); if (a) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); });
  document.querySelectorAll('#nav-list a').forEach((a) => { const h = a.getAttribute('href').slice(1), on = a.dataset.world ? i > 0 && a.dataset.world === route.id : h === 'top' ? i > 0 && !!route.sphere : h === s.id; a.classList.toggle('is-now', on); });
  if (playing && s.kind !== 'platformer') stopGame();
}

const place = (p) => reduce ? Math.round(p - 0.2) + 0.25 : p;
function onScroll() { const p = progress(scrollY); if (world) world.setTarget(place(p)); if (!world || reduce) mark(p); }

/* ---------- travelling ---------- */
let anim = 0, trip = 0, moving = false, seenUrl = location.href;
const inRoomUrl = () => !location.hash || location.hash === '#top';
// The address always names the place. Going between the room and the islands adds a step to the browser history, so Back returns to the room.
function remember(i) {
  const url = i ? '#' + stops[i].id : location.pathname + location.search, step = inRoomUrl() === !i ? 'replaceState' : 'pushState';
  try { history[step]({ world: route.id }, '', url); } catch (e) {} seenUrl = location.href;
}
// after free scrolling: bring the address in line, and give the room its world back after Skills, About or Contact
let rest0 = 0; function settle() {
  clearTimeout(rest0); rest0 = setTimeout(() => {
    if (moving || !els.length || route === plain && !world) return moving ? settle() : undefined;
    if (cur === 0 && !route.sphere && world && scrollY < 4) use(lastWorld); const id = cur ? '#' + stops[cur].id : ''; if (inRoomUrl() ? cur : location.hash !== id) remember(cur);
  }, 450);
}
const land = (i) => els[i].focus({ preventScroll: true });
function glide(y, ms) { const y0 = scrollY, t0 = performance.now(); cancelAnimationFrame(anim); moving = true; const f = (t) => { const u = Math.max(0, Math.min(1, (t - t0) / ms)), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; scrollTo(0, y0 + (y - y0) * e); if (u < 1) anim = requestAnimationFrame(f); else moving = false; }; anim = requestAnimationFrame(f); }
function jump(y) { scrollTo(0, y); const p = progress(scrollY); if (world) world.snap(place(p)); mark(p); }
// fly to stop i of route r; `gate` = number of the monitor to dive into at the end of a world
function goTo(i, r = route, gate = -1, silent = false) {
  const id = ++trip, live = (f) => () => { if (id === trip) f(); }; i = Math.max(0, Math.min(r.stops.length - 1, i)); if (!i && !r.sphere && r !== plain) r = lastWorld; cancelAnimationFrame(anim); if ($('#viewer').open) $('#viewer-close').click();  root.classList.remove('is-diving'); if (playing) stopGame(); const same = r === route, note = () => { if (!silent) remember(i); };
  if (!world || reduce) { use(r); note(); jump(rest(i)); land(i); return; }
  const inRoom = !world.diving && world.p < 0.3 && scrollY < innerHeight * 0.3;
  if (inRoom && !same) use(r); // the monitor simply switches to the other world
  if (!world.diving && gate < 0 && (same || inRoom) && Math.abs(i + 0.2 - progress(scrollY)) <= 1.35) { note(); veil.classList.remove('is-on'); glide(rest(i), i === 1 && inRoom ? 2700 : 2300); setTimeout(live(() => land(i)), 2300); return; }
  moving = true; const arrive = () => { veil.classList.add('is-on'); setTimeout(live(() => {
    const flown = gate >= 0 && i === 1; root.classList.remove('is-diving'); use(r); note(); was = 1; /* the dive has already been heard, mark() must not repeat it */ jump(flown ? M[0][1] + (M[1][0] - M[0][1]) * 0.62 : Math.max(0, rest(i) - (i ? innerHeight * 0.12 : 0))); land(i);
    requestAnimationFrame(() => requestAnimationFrame(live(() => { veil.classList.remove('is-on'); glide(rest(i), flown ? 1900 : 700); })));
  }), 330); };
  if (gate >= 0) { sound.play('dive'); root.classList.add('is-diving'); world.dive(gate, 1150); setTimeout(live(arrive), 800); } else { if (!same || inRoom) sound.play('dive'); arrive(); }
}
['wheel', 'touchstart'].forEach((e) => addEventListener(e, () => { if (veil.classList.contains('is-on') || (world && world.diving)) return; cancelAnimationFrame(anim); moving = false; }, { passive: true }));

// '#neofit', '#games', '#skills' → route and stop. A project in several worlds stays in the current one, otherwise its first world is used.
function resolve(hash, prefer) {
  let id = ''; try { id = decodeURIComponent(String(hash || '').replace(/^#/, '')); } catch (e) {} if (!id || id === 'top') return id ? { r: route, i: 0 } : null;
  const at = (r) => r ? r.stops.findIndex((s) => s.id === id) : -1; if (at(prefer) > 0) return { r: prefer, i: at(prefer) };
  const p = projects.find((q) => idOf(q) === id), r = p ? all.find((q) => q.id === homes.get(p)[0]) : all.find((q) => at(q) > 0); if (r) return { r, i: at(r) };
  const w = routes.find((q) => q.id === id); if (!w) return null; return route === plain ? { r: plain, i: plain.stops.findIndex((s) => s.id === w.stops[1].id) } : { r: w, i: 1 };
}
function follow(hash, silent) {
  const to = resolve(hash, route); if (!to) return false; const here = stops[cur], gate = !silent && here && here.dests && (to.r !== route || !to.i) ? here.dests.findIndex((d) => here === archive ? d.id === to.r.stops[to.i].id : d.id === (to.i ? to.r.id : 'top') && to.i < 2) : -1;
  goTo(to.i, to.r, gate, silent); return true;
}
// Back, Forward and an address typed by hand
function onAddress() {
  if (location.href === seenUrl) return; seenUrl = location.href; const w = (history.state || {}).world, r = all.find((q) => q.id === w);
  if (inRoomUrl()) { goTo(0, route, -1, true); return; } const to = resolve(location.hash, r || route); if (to) goTo(to.i, to.r, -1, true);
}
['popstate', 'hashchange'].forEach((e) => addEventListener(e, onAddress));

document.addEventListener('click', (e) => {
  const fl = e.target.closest('[data-flip]'); if (fl) { const c = fl.closest('.pcard'), b = c.classList.toggle('is-flipped'); sound.play('flip'); setFaces(c); const f = c.querySelector(b ? '.pcard__back [data-flip]' : '.pcard__front [data-flip]'); if (f) f.focus({ preventScroll: true }); return; }
  if (e.target.closest('[data-play]')) { startGame(); return; }
  if (e.target.closest('[data-stopgame]')) { stopGame(); return; }
  const a = e.target.closest('a[href^="#"]'); if (a) { if (follow(a.getAttribute('href'))) e.preventDefault(); return; }
  if (!world || e.target.closest('a,button,.pcard,.panel,dialog,.topbar,.deck,.pad')) return; const s = world.hit(e.clientX, e.clientY); if (!s) return;
  if (s.gate) { follow('#' + s.gate.dests[s.dest].id); return; } world.poke(s); sound.play('poke');
});
const setFaces = (c) => { const b = c.classList.contains('is-flipped'); c.querySelector('.pcard__front').inert = b; c.querySelector('.pcard__back').inert = !b; };
pages.forEach((e) => setFaces(e.querySelector('.pcard')));

/* ---------- Projects.zip: the list and the frames over the island light up together ---------- */
const files = archive ? [...archive.el.querySelectorAll('.file')] : [], light = (i) => files.forEach((f, j) => f.classList.toggle('is-lit', j === i));
files.forEach((f, i) => {
  f.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && world) world.point(i); }); f.addEventListener('pointerleave', () => { if (world) world.point(-1); });
  const pic = f.querySelector('.file__pic'), im = [...pic.querySelectorAll('img')], look = () => { if (im[0].naturalHeight > im[0].naturalWidth * 1.3) pic.classList.add('is-phone'); }; im.forEach((m) => m.addEventListener('error', () => m.remove())); if (im[0]) { look(); im[0].addEventListener('load', look); }
});

/* ---------- the desktop on the monitor ---------- */
const desk = hero.el.querySelector('#desk');
if (desk) {
  const show = (a) => { const r = a && !moving && routes.find((q) => q.id === a.dataset.world); if (r && world && !reduce && world.p < 0.25 && scrollY < innerHeight * 0.2) use(r); };
  desk.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') show(e.target.closest('.dicon')); }); desk.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) show(e.target.closest('.dicon')); });
  desk.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; const A = [...desk.querySelectorAll('.dicon')], i = A.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); e.stopPropagation(); A[(i + d + A.length) % A.length].focus(); });
  const clock = () => { const t = new Date(), v = [t.getHours(), t.getMinutes()].map((n) => String(n).padStart(2, '0')).join(':'), e = hero.el.querySelector('#desk-time'); if (e.textContent !== v) e.textContent = v; }; clock(); setInterval(clock, 1000); // the visitor's own clock and time zone
}
// put the HTML desktop exactly on the four corners of the 3D monitor
let deskW = 0, deskH = 0, deskOn = null;
function pin(q) {
  if (!desk) return; const p = world.p, on = !!q && p < 0.5; if (on !== deskOn) { deskOn = on; desk.classList.toggle('is-off', !on); } if (!on) return;
  if (!deskW) { deskW = Math.round(world.deskWidth); deskH = Math.round(deskW * 0.75); desk.style.width = deskW + 'px'; desk.style.height = deskH + 'px'; }
  const [a, b, c, d] = q, x1 = b[0] - c[0], x2 = d[0] - c[0], sx = a[0] - b[0] + c[0] - d[0], y1 = b[1] - c[1], y2 = d[1] - c[1], sy = a[1] - b[1] + c[1] - d[1], den = x1 * y2 - x2 * y1, g = (sx * y2 - x2 * sy) / den, h = (x1 * sy - sx * y1) / den;
  desk.style.transform = `matrix3d(${[(b[0] - a[0] + g * b[0]) / deskW, (b[1] - a[1] + g * b[1]) / deskW, 0, g / deskW, (d[0] - a[0] + h * d[0]) / deskH, (d[1] - a[1] + h * d[1]) / deskH, 0, h / deskH, 0, 0, 1, 0, a[0], a[1], 0, 1].map((v) => v.toFixed(7)).join(',')})`;
  desk.style.opacity = Math.max(0, Math.min(1, (0.4 - p) / 0.2)); desk.inert = p > 0.3;
}

/* ---------- playing the Lode Runner level ---------- */
const pad = $('#pad'), KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] }, down = [];
function startGame() { const g = world && world.game(); if (!g) return; playing = true; g.playing = true; g.dir = null; g.score = 0; wopts.center = true; root.classList.add('is-playing'); $('#pad-score').textContent = '0'; g.onScore = (n) => { $('#pad-score').textContent = n; if (n && playing) sound.play('gold'); }; g.reset(); pad.inert = false; $('[data-stopgame]').focus({ preventScroll: true }); }
function stopGame() { const g = world && world.game(); if (g) { g.playing = false; g.dir = null; } playing = false; wopts.center = false; down.length = 0; root.classList.remove('is-playing'); pad.inert = true; }
addEventListener('keydown', (e) => {
  if (playing) { if (e.key === 'Escape') { stopGame(); return; } if (KEYS[e.code]) { e.preventDefault(); if (!down.includes(e.code)) down.unshift(e.code); world.game().dir = KEYS[down[0]]; } return; }
  if ($('#viewer').open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); }
});
addEventListener('keyup', (e) => { const i = down.indexOf(e.code); if (i >= 0) down.splice(i, 1); if (playing) world.game().dir = down.length ? KEYS[down[0]] : null; });
pad.querySelectorAll('[data-dir]').forEach((b) => { const d = b.dataset.dir.split(',').map(Number), set = (v) => (e) => { e.preventDefault(); const g = world && world.game(); if (g) g.dir = v; }; b.addEventListener('pointerdown', set(d)); ['pointerup', 'pointerleave', 'pointercancel'].forEach((n) => b.addEventListener(n, set(null))); });

/* ---------- small touches ---------- */
if (!reduce && matchMedia('(hover: hover)').matches) {
  addEventListener('pointermove', (e) => {
    if (world) { world.pointer(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); const bg = !e.target.closest || !e.target.closest('a,button,.pcard,.panel,dialog'); const at = bg && world.hit(e.clientX, e.clientY); root.classList.toggle('can-poke', !!at); if (stops[cur] === archive) light(at && at.gate ? at.dest : -1); }
    const c = e.target.closest && e.target.closest('.pcard'); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 7 + 'deg'); c.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 5 + 'deg'); }
  }, { passive: true });
}
info.stops.forEach((s) => s.el.querySelectorAll('[data-group]').forEach((r) => { const i = +r.dataset.group; r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && world) world.highlight(i); }); r.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && world) world.highlight(-1); }); r.addEventListener('click', () => { const on = !r.classList.contains('is-lit') && matchMedia('(hover: none)').matches; r.parentNode.querySelectorAll('.is-lit').forEach((q) => q.classList.remove('is-lit')); if (matchMedia('(hover: none)').matches) { r.classList.toggle('is-lit', on); if (world) world.highlight(on ? i : -1); } }); }));
setupViewer(D, (open) => { if (world) world.pause(open); sound.hush(open && !!$('#viewer iframe')); });

/* ---------- start ---------- */
// without WebGL everything is one plain page: all projects once, then the rest
const plain = { id: '*plain', theme: 'info', stops: [{ ...hero }, ...projects.map((p, i) => ({ id: idOf(p), kind: islandOf(p), title: p.title, project: p, color: colorOf(p), el: pages.get(p), side: sideOf(i) })), ...info.stops.slice(1)] };
const wopts = { center: false, still: reduce, onFrame: (p) => { if (!reduce) mark(p); }, onScreen: pin };
function fit() { layout(); measure(); deskW = 0; if (world) world.resize(); onScroll(); }
// the other worlds are built piece by piece while the visitor looks around
function prepare() {
  const queue = routes.filter((r) => r !== route).concat(info === route ? [] : info), later = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 120);
  const step = () => { if (!queue.length) { root.dataset.worlds = 'ready'; return; } if (world.advance(queue[0])) queue.shift(); later(step); }; setTimeout(() => later(step), 1200);
}
function boot() {
  let kept = null; try { kept = all.find((r) => r.id === (history.state || {}).world); } catch (e) {}
  const to = resolve(location.hash, kept); mount(to && to.i ? to.r : home); layout(); measure(); let start = to ? to.i : 0; if (start > 0) scrollTo(0, rest(start));
  try { world = createWorld($('#world'), route, wopts); } catch (err) { console.warn('[portfolio] 3D is not available, showing the page without it:', err); root.classList.add('no-gl'); world = null; mount(plain); layout(); measure(); if (start > 0) { start = plain.stops.findIndex((s) => s.id === to.r.stops[to.i].id); if (start > 0) scrollTo(0, rest(start)); } }
  if (world) { window.__world = world; const q = place(progress(scrollY)); was = q; world.snap(q); if (!/[?&]still/.test(location.search)) world.start(); requestAnimationFrame(() => root.classList.add('is-ready')); prepare(); } else root.classList.add('is-ready');
  mark(progress(scrollY)); addEventListener('scroll', onScroll, { passive: true });
  // the address bar of a phone slides in and out: neither size below changes, nothing jumps
  const size = () => [innerWidth, small(), $('#world').clientHeight].join(); let was0 = size(); addEventListener('resize', () => { const n = size(); if (n === was0) return; was0 = n; const p = progress(scrollY); fit(); if (world && !moving) { const i = Math.floor(p), f = p - i, m = M[Math.min(i, M.length - 1)]; scrollTo(0, f <= 0.5 ? m[0] + (m[1] - m[0]) * f * 2 : m[1] + ((M[i + 1] || m)[0] - m[1]) * (f - 0.5) * 2); onScroll(); } }); fit();
}
window.__sound = sound;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
(document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve()).then(() => setTimeout(boot, 30));
