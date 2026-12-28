/*
 * Portfolio renderer. Reads window.PORTFOLIO (data/content.js) and builds the page.
 * You normally don't need to edit this file — change data/content.js instead.
 */
(function () {
  'use strict';

  var D = window.PORTFOLIO || {};
  var P = D.profile || {};
  var CATS = D.categories || {};

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function list(x) { return Array.isArray(x) ? x : (x ? [x] : []); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function safeUrl(u) {
    var s = String(u == null ? '' : u).trim();
    return /^(javascript|data|vbscript):/i.test(s) ? '#' : s;
  }

  function isExternal(u) { return /^https?:\/\//i.test(u); }

  // **bold** and [text](url) inside text fields
  function fmt(text) {
    return esc(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) {
        var url = safeUrl(u);
        return '<a href="' + url + '"' + (isExternal(url) ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>';
      });
  }

  function slug(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
  }

  function catKeys(p) { return list(p.category); }
  function catColor(key) { return (CATS[key] && CATS[key].color) || '#5B6178'; }
  function catLabel(key) { return (CATS[key] && CATS[key].label) || key; }

  var ICONS = {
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

  function linkIcon(url) {
    if (/github\.com/i.test(url)) return ICONS.github;
    if (/^mailto:/i.test(url)) return ICONS.mail;
    if (/\.(pdf|docx?)$/i.test(url)) return ICONS.download;
    return ICONS.link;
  }

  // Simple line drawings used until a cover image is added
  var ART = {
    game: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="22" y="14" width="34" height="48" rx="4" transform="rotate(-12 39 38)"/><rect x="43" y="10" width="34" height="48" rx="4"/><rect x="64" y="14" width="34" height="48" rx="4" transform="rotate(12 81 38)"/><path d="M54 30l6-6 6 6-6 6z"/><path d="M30 76h60"/></svg>',
    mobile: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="42" y="6" width="36" height="72" rx="7"/><path d="M55 12h10M48 26h24M48 34h18M48 46h24v14H48z"/><circle cx="60" cy="71" r="2.2"/></svg>',
    desktop: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="16" y="10" width="88" height="56" rx="5"/><path d="M16 22h88M24 16h4M32 16h4M26 32h30M26 40h24M26 48h28M66 32h30v24H66zM46 80h28M60 66v14"/></svg>',
    web: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="14" y="12" width="92" height="62" rx="5"/><path d="M14 24h92M22 18h4M30 18h4M26 36h40M26 46h28M74 36h22v26H74zM26 56h34"/></svg>',
    backend: '<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="18" rx="28" ry="8"/><path d="M32 18v40c0 4.4 12.5 8 28 8s28-3.6 28-8V18M32 38c0 4.4 12.5 8 28 8s28-3.6 28-8"/></svg>',
    other: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="30" y="12" width="60" height="66" rx="6"/><path d="M42 30h36M42 42h36M42 54h22"/></svg>'
  };

  function art(key) {
    var k = ART[key] ? key : 'other';
    return '<div class="art art--' + k + '">' + ART[k] + '</div>';
  }

  function imgSrc(item) { return typeof item === 'string' ? item : (item && item.src) || ''; }
  function imgCaption(item) { return typeof item === 'string' ? '' : (item && item.caption) || ''; }

  // Image with a placeholder fallback if the file is missing
  function img(src, alt, key) {
    return '<img src="' + esc(safeUrl(src)) + '" alt="' + esc(alt) + '" loading="lazy" data-fallback="' + esc(key || 'other') + '">';
  }

  function statusTone(p) {
    if (p.statusTone) return p.statusTone;
    var s = String(p.status || '').toLowerCase();
    if (/progress|development|ongoing|active/.test(s)) return 'active';
    if (/prototype|alpha|beta|mvp/.test(s)) return 'prototype';
    return 'done';
  }

  /* ---------- video embeds ---------- */
  function embedUrl(url) {
    var m = String(url).match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
    if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
    m = String(url).match(/(?:youtube\.com\/watch\?[^#]*v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/i);
    if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1];
    m = String(url).match(/vimeo\.com\/(\d+)/i);
    if (m) return 'https://player.vimeo.com/video/' + m[1];
    return null;
  }

  function hostName(url) {
    if (/drive\.google\.com/i.test(url)) return 'Google Drive';
    if (/youtu/i.test(url)) return 'YouTube';
    if (/vimeo/i.test(url)) return 'Vimeo';
    return 'the original site';
  }

  /* ---------- page title & brand ---------- */
  if (P.name) {
    document.title = P.name + ' – Portfolio';
    $('.brand__name').textContent = P.name;
  }

  /* ---------- navigation ---------- */
  function renderNav() {
    var items = [];
    if (list(D.projects).length) items.push(['projects', 'Projects']);
    if (list(D.skills).length) items.push(['skills', 'Skills']);
    if (list(D.education).length || list(D.languages).length) items.push(['education', 'Education']);
    list(D.sections).forEach(function (s) {
      if (s.nav !== false && s.title) items.push([s.id || slug(s.title), s.navLabel || s.title]);
    });
    items.push(['contact', 'Contact']);
    $('#nav-list').innerHTML = items.map(function (i) {
      return '<li><a href="#' + esc(i[0]) + '">' + esc(i[1]) + '</a></li>';
    }).join('');
  }

  /* ---------- hero ---------- */
  function contactButtons(solidFirst, skipEmail) {
    var out = [];
    list(P.resumes).forEach(function (r) {
      if (r && r.file) out.push('<a class="btn btn--solid" href="' + esc(safeUrl(r.file)) + '" download>' + ICONS.download + esc(r.label || 'Download CV') + '</a>');
    });
    if (P.email && !skipEmail) out.push('<a class="btn' + (solidFirst && !out.length ? ' btn--solid' : '') + '" href="mailto:' + esc(P.email) + '">' + ICONS.mail + 'Email me</a>');
    list(P.links).forEach(function (l) {
      if (l && l.url) out.push('<a class="btn" href="' + esc(safeUrl(l.url)) + '" target="_blank" rel="noopener">' + linkIcon(l.url) + esc(l.label || l.url) + '</a>');
    });
    return out.join('');
  }

  function renderHero() {
    var h = '';
    if (P.name) h += '<h1 class="hero__name">' + esc(P.name) + '</h1>';
    if (P.role) h += '<p class="hero__role">' + esc(P.role) + '</p>';
    if (P.headline) h += '<p class="hero__headline">' + fmt(P.headline) + '</p>';
    var about = list(P.about);
    if (about.length) h += '<div class="hero__about">' + about.map(function (t) { return '<p>' + fmt(t) + '</p>'; }).join('') + '</div>';
    h += '<div class="hero__actions">' + contactButtons(true) + '</div>';
    $('#hero-text').innerHTML = h;
  }

  /* ---------- the card fan ---------- */
  function renderHand() {
    var all = list(D.projects);
    var hand = $('#hand');
    if (!all.length) { hand.remove(); return; }
    var featured = all.filter(function (p) { return p.featured; });
    var cards = (featured.length ? featured : all).slice(0, 6);
    var n = cards.length;
    var spread = Math.min(44, 11 * (n - 1));
    var step = n > 1 ? spread / (n - 1) : 0;
    var gap = n > 5 ? 52 : n > 4 ? 62 : 72;

    hand.innerHTML = cards.map(function (p, i) {
      var key = catKeys(p)[0] || 'other';
      var r = -spread / 2 + step * i;
      var x = (i - (n - 1) / 2) * gap;
      var y = Math.abs(r) * 1.25;
      var first = p.cover || imgSrc(list(p.gallery)[0]);
      var cover = first ? img(first, '', key) : art(key);
      return '<a class="hcard" href="#' + esc(p.id || slug(p.title)) + '" style="--c:' + esc(catColor(key)) +
        ';--r:' + r.toFixed(2) + 'deg;--x:' + x.toFixed(1) + 'px;--y:' + y.toFixed(1) + 'px;--delay:' + (120 + i * 90) + 'ms">' +
        '<span class="hcard__title">' + esc(p.title) + '</span>' +
        '<span class="hcard__art">' + cover + '</span>' +
        '<span class="hcard__type">' + esc(p.typeLine || catLabel(key)) + '</span>' +
        '<span class="hcard__text">' + esc(p.summary || '') + '</span>' +
        '</a>';
    }).join('') + (all.length > n && !featured.length ? '<a class="hand__more" href="#projects">+' + (all.length - n) + ' more</a>' : '');

    // Hover: pick the card by the pointer's horizontal position, not by what lies on top.
    // A raised card is bigger than its slot, so plain :hover would keep it active while
    // the pointer is already over its neighbour.
    var els = hand.querySelectorAll('.hcard');
    var wide = window.matchMedia('(min-width: 921px)');
    var active = -1;
    function setActive(i) {
      if (i === active) return;
      active = i;
      els.forEach(function (el, j) { el.classList.toggle('is-active', j === i); });
    }
    hand.addEventListener('mousemove', function (e) {
      if (!wide.matches || !hand.classList.contains('is-settled')) return;
      var r = hand.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var half = (n - 1) / 2 * gap + 95;
      var inFan = e.clientX > cx - half && e.clientX < cx + half && e.clientY > r.bottom - 340;
      setActive(inFan ? Math.max(0, Math.min(n - 1, Math.round((e.clientX - cx) / gap + (n - 1) / 2))) : -1);
    });
    hand.addEventListener('mouseleave', function () { setActive(-1); });

    // One orchestrated moment: the cards are dealt into a fan on load.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hand.classList.add('is-dealt');
        setTimeout(function () { hand.classList.add('is-settled'); }, 1300);
      });
    });
  }

  /* ---------- projects ---------- */
  var galleries = {};

  // Numbers about a project, shown next to its links or instead of them
  function statsHtml(s) {
    var items = list(s && s.items).filter(function (x) { return x && x.value != null && x.value !== ''; });
    if (!items.length) return '';
    return '<div class="stats"><ul aria-label="Project statistics">' + items.map(function (x) {
      return '<li><b>' + esc(x.value) + '</b> <span>' + esc(x.label || '') + '</span></li>';
    }).join('') + '</ul>' + (s.note ? '<p>' + fmt(s.note) + '</p>' : '') + '</div>';
  }

  function renderProject(p) {
    var id = p.id || slug(p.title);
    var keys = catKeys(p);
    var key = keys[0] || 'other';
    var color = catColor(key);
    var images = [];
    if (p.cover) images.push({ src: p.cover, caption: p.coverCaption || p.title });
    list(p.gallery).forEach(function (g) { if (imgSrc(g)) images.push({ src: imgSrc(g), caption: imgCaption(g) }); });
    galleries[id] = images;

    // media column
    var media = '<div class="project__media">' +
      '<div class="project__strip"><span>' + esc(keys.map(catLabel).join(' / ')) + '</span><span>' + esc(p.typeLine || '') + '</span></div>';
    if (images.length) {
      media += '<button class="project__cover" type="button" data-gallery="' + esc(id) + '" data-index="0" aria-label="Open images of ' + esc(p.title) + '">' + images.slice(0, 3).map(function (g, i) { return img(g.src, i ? '' : p.title, key); }).join('') + '</button>';
      var rest = images.slice(1);
      if (rest.length) {
        var shown = rest.slice(0, 4);
        media += '<div class="thumbs">' + shown.map(function (g, i) {
          var isLast = i === 3 && rest.length > 4;
          return '<button class="thumb' + (isLast ? ' thumb--more' : '') + '" type="button" data-gallery="' + esc(id) + '" data-index="' + (i + 1) + '" aria-label="Open image ' + (i + 2) + ' of ' + esc(p.title) + '">' +
            (isLast ? '+' + (rest.length - 3) : img(g.src, g.caption || p.title, key)) + '</button>';
        }).join('') + '</div>';
      }
    } else {
      media += '<div class="project__cover">' + art(key) + '</div>';
    }
    media += '</div>';

    // text column
    var body = '<div class="project__body">';
    body += '<h3 class="project__title">' + esc(p.title) + '</h3>';
    if (p.subtitle) body += '<p class="project__subtitle">' + fmt(p.subtitle) + '</p>';
    var meta = [];
    if (p.status) meta.push('<li class="status status--' + esc(statusTone(p)) + '">' + esc(p.status) + '</li>');
    if (p.role) meta.push('<li>' + esc(p.role) + '</li>');
    if (p.team) meta.push('<li>' + esc(p.team) + '</li>');
    if (p.period) meta.push('<li>' + esc(p.period) + '</li>');
    if (meta.length) body += '<ul class="meta">' + meta.join('') + '</ul>';
    if (p.summary) body += '<p class="project__summary">' + fmt(p.summary) + '</p>';
    var hl = list(p.highlights);
    if (hl.length) body += '<ul class="highlights">' + hl.map(function (t) { return '<li>' + fmt(t) + '</li>'; }).join('') + '</ul>';
    if (p.note) body += '<p class="project__note">' + fmt(p.note) + '</p>';
    var tech = list(p.tech);
    if (tech.length) body += '<ul class="chips" aria-label="Technologies">' + tech.map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; }).join('') + '</ul>';
    var team = list(p.teamTech);
    if (team.length) body += '<div class="team-tech"><span class="team-tech__label">Team platform:</span>' + team.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>';

    body += statsHtml(p.stats);

    var links = '';
    list(p.demos).forEach(function (d, i) {
      if (!d || !d.url) return;
      links += '<button class="btn btn--small btn--demo" type="button" data-video="' + esc(safeUrl(d.url)) + '" data-title="' + esc(p.title + ': ' + (d.label || 'Demo')) + '">' + ICONS.play + esc(d.label || 'Watch demo') + '</button>';
    });
    list(p.links).forEach(function (l) {
      if (!l || !l.url) return;
      var u = safeUrl(l.url);
      links += '<a class="btn btn--small" href="' + esc(u) + '"' + (isExternal(u) ? ' target="_blank" rel="noopener"' : '') + '>' + linkIcon(u) + esc(l.label || 'Link') + '</a>';
    });
    if (links) body += '<div class="links">' + links + '</div>';
    body += '</div>';

    return '<article class="project" id="' + esc(id) + '" data-cats="' + esc(keys.join(' ')) + '" style="--c:' + esc(color) + '" aria-labelledby="' + esc(id) + '-title">' +
      media + body.replace('<h3 class="project__title">', '<h3 class="project__title" id="' + esc(id) + '-title">') + '</article>';
  }

  function renderProjects() {
    var projects = list(D.projects);
    if (!projects.length) { $('#projects').remove(); return; }
    $('#project-list').innerHTML = projects.map(renderProject).join('');

    // filters, built from the categories actually used
    var used = [];
    projects.forEach(function (p) { catKeys(p).forEach(function (k) { if (used.indexOf(k) < 0) used.push(k); }); });
    var filters = $('#filters');
    if (used.length < 2) { filters.remove(); return; }
    filters.innerHTML = '<button class="filter" type="button" data-filter="all" aria-pressed="true">All</button>' +
      used.map(function (k) {
        return '<button class="filter" type="button" data-filter="' + esc(k) + '" aria-pressed="false" style="--c:' + esc(catColor(k)) + '"><span class="filter__dot" aria-hidden="true"></span>' + esc(catLabel(k)) + '</button>';
      }).join('');
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) return;
      var f = btn.getAttribute('data-filter');
      filters.querySelectorAll('.filter').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var visible = 0;
      document.querySelectorAll('.project').forEach(function (a) {
        var show = f === 'all' || a.getAttribute('data-cats').split(' ').indexOf(f) >= 0;
        a.hidden = !show;
        if (show) visible++;
      });
      $('#projects-empty').hidden = visible > 0;
    });
  }

  /* ---------- skills ---------- */
  function renderSkills() {
    var groups = list(D.skills);
    if (!groups.length) { $('#skills').remove(); return; }
    $('#skill-list').innerHTML = groups.map(function (g) {
      return '<dt>' + esc(g.group) + '</dt><dd><ul class="chips">' + list(g.items).map(function (it) {
        var name = typeof it === 'string' ? it : it.name;
        var lvl = typeof it === 'string' ? '' : it.level;
        return '<li class="chip">' + esc(name) + (lvl ? '<span class="chip__lvl">' + esc(lvl) + '</span>' : '') + '</li>';
      }).join('') + '</ul></dd>';
    }).join('');
  }

  /* ---------- education & languages ---------- */
  function renderEducation() {
    var edu = list(D.education), langs = list(D.languages);
    if (!edu.length && !langs.length) { $('#education').remove(); return; }
    $('#education-list').innerHTML = edu.map(function (e) {
      return '<div class="edu">' +
        (e.place ? '<p class="edu__place">' + fmt(e.place) + '</p>' : '') +
        (e.degree ? '<p class="edu__degree">' + fmt(e.degree) + '</p>' : '') +
        (e.period ? '<p class="edu__period">' + fmt(e.period) + '</p>' : '') +
        (e.text ? '<p>' + fmt(e.text) + '</p>' : '') + '</div>';
    }).join('');
    if (langs.length) {
      $('#language-list').innerHTML = langs.map(function (l) {
        return '<dt>' + esc(l.name) + '</dt><dd>' + esc(l.level) + '</dd>';
      }).join('');
    } else {
      $('#language-list').parentElement.remove();
    }
  }

  /* ---------- extra sections ---------- */
  function linkHtml(url, label, cls) {
    var u = safeUrl(url);
    return '<a class="' + cls + '" href="' + esc(u) + '"' + (isExternal(u) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(label || 'Open') + '</a>';
  }

  function renderSection(s) {
    var id = s.id || slug(s.title);
    var items = list(s.items);
    var inner = '';
    var type = s.type || 'list';

    if (type === 'cards') {
      inner = '<div class="cards">' + items.map(function (it) {
        return '<article class="box">' +
          (it.image ? img(it.image, it.title || '', 'other').replace('<img ', '<img class="box__img" ') : '') +
          '<div class="box__body">' +
          (it.title ? '<h3 class="box__title">' + esc(it.title) + '</h3>' : '') +
          (it.subtitle ? '<p class="box__sub">' + fmt(it.subtitle) + '</p>' : '') +
          (it.date ? '<p class="box__date">' + esc(it.date) + '</p>' : '') +
          (it.text ? '<p class="box__text">' + fmt(it.text) + '</p>' : '') +
          (list(it.tags).length ? '<ul class="chips">' + list(it.tags).map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
          (it.link ? linkHtml(it.link, it.linkLabel || 'Open', 'box__link') : '') +
          '</div></article>';
      }).join('') + '</div>';
    } else if (type === 'timeline') {
      inner = '<ol class="timeline">' + items.map(function (it) {
        return '<li>' +
          (it.date ? '<p class="timeline__date">' + esc(it.date) + '</p>' : '') +
          (it.title ? '<h3 class="timeline__title">' + esc(it.title) + '</h3>' : '') +
          (it.subtitle ? '<p class="timeline__sub">' + fmt(it.subtitle) + '</p>' : '') +
          (it.text ? '<p class="timeline__text">' + fmt(it.text) + '</p>' : '') +
          '</li>';
      }).join('') + '</ol>';
    } else if (type === 'text') {
      inner = '<div class="prose">' + items.map(function (t) { return '<p>' + fmt(typeof t === 'string' ? t : t.text) + '</p>'; }).join('') + '</div>';
    } else {
      inner = '<ul class="rows">' + items.map(function (it) {
        if (typeof it === 'string') it = { title: it };
        return '<li class="row">' +
          '<h3 class="row__title">' + fmt(it.title || '') + '</h3>' +
          (it.date ? '<span class="row__date">' + esc(it.date) + '</span>' : '') +
          (it.text ? '<p class="row__text">' + fmt(it.text) + '</p>' : '') +
          (it.link ? linkHtml(it.link, it.linkLabel || 'Open', 'row__link') : '') +
          '</li>';
      }).join('') + '</ul>';
    }

    return '<section class="section" id="' + esc(id) + '" aria-labelledby="' + esc(id) + '-title"><div class="wrap">' +
      '<h2 class="section__title" id="' + esc(id) + '-title">' + esc(s.title || '') + '</h2>' +
      (s.intro ? '<p class="section__intro">' + fmt(s.intro) + '</p>' : '') +
      inner + '</div></section>';
  }

  function renderSections() {
    $('#custom-sections').innerHTML = list(D.sections).map(renderSection).join('');
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    var h = '<h2 class="footer__title">Contact</h2>';
    if (P.email) h += '<a class="footer__email" href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a>';
    var line = [];
    if (P.phone) line.push('<a href="tel:' + esc(String(P.phone).replace(/[^+\d]/g, '')) + '">' + esc(P.phone) + '</a>');
    if (P.location) line.push(esc(P.location));
    if (line.length) h += '<p class="footer__line">' + line.join(', ') + '</p>';
    h += '<div class="footer__links">' + contactButtons(false, true) + '</div>';
    h += '<p class="footer__copy">© ' + new Date().getFullYear() + ' ' + esc(P.name || '') + '</p>';
    $('#footer-inner').innerHTML = h;
  }

  // phone screenshots are tall: three of them stand side by side instead of one cropped picture
  function setupCovers() {
    document.querySelectorAll('.project__cover img:first-child').forEach(function (im) {
      var look = function () { if (im.naturalHeight > im.naturalWidth * 1.3) im.parentNode.classList.add('is-phone'); };
      look(); im.addEventListener('load', look);
    });
  }

  /* ---------- theme ---------- */
  function setupTheme() {
    var btn = $('#theme-toggle');
    function paint() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      btn.innerHTML = dark ? ICONS.sun : ICONS.moon;
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', dark ? '#0F0B2A' : '#F1ECFF');
    }
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      paint();
    });
    paint();
  }

  /* ---------- media viewer (images & videos) ---------- */
  function setupViewer() {
    var dlg = $('#viewer');
    var stage = $('#viewer-stage');
    var title = $('#viewer-title');
    var caption = $('#viewer-caption');
    var prev = $('#viewer-prev');
    var next = $('#viewer-next');
    var current = null;
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      document.documentElement.classList.add('viewer-open');
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    }
    function close() {
      stage.innerHTML = '';
      current = null;
      document.documentElement.classList.remove('viewer-open');
      if (dlg.open) dlg.close();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function showImage(id, index) {
      var imgs = galleries[id] || [];
      if (!imgs.length) return;
      index = (index + imgs.length) % imgs.length;
      current = { id: id, index: index };
      var g = imgs[index];
      stage.innerHTML = '<img src="' + esc(safeUrl(g.src)) + '" alt="' + esc(g.caption || '') + '" data-viewer>';
      var proj = list(D.projects).filter(function (p) { return (p.id || slug(p.title)) === id; })[0];
      title.textContent = proj ? proj.title : '';
      caption.textContent = (g.caption ? g.caption + '  ' : '') + (imgs.length > 1 ? '(' + (index + 1) + ' of ' + imgs.length + ')' : '');
      prev.hidden = next.hidden = imgs.length < 2;
    }

    function showVideo(url, label) {
      var src = embedUrl(url);
      if (!src) { window.open(url, '_blank', 'noopener'); return; }
      current = null;
      title.textContent = label || 'Demo';
      stage.innerHTML = '<iframe class="viewer__frame" src="' + esc(src) + '" title="' + esc(label || 'Demo video') + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>';
      caption.innerHTML = 'If the video does not start, <a href="' + esc(url) + '" target="_blank" rel="noopener">open it on ' + esc(hostName(url)) + '</a>.';
      prev.hidden = next.hidden = true;
      open();
    }

    document.addEventListener('click', function (e) {
      var v = e.target.closest('[data-video]');
      if (v) { e.preventDefault(); showVideo(v.getAttribute('data-video'), v.getAttribute('data-title')); return; }
      var g = e.target.closest('[data-gallery]');
      if (g) { showImage(g.getAttribute('data-gallery'), +g.getAttribute('data-index') || 0); open(); }
    });

    $('#viewer-close').addEventListener('click', close);
    prev.addEventListener('click', function () { if (current) showImage(current.id, current.index - 1); });
    next.addEventListener('click', function () { if (current) showImage(current.id, current.index + 1); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    document.addEventListener('keydown', function (e) {
      if (!dlg.open || !current) return;
      if (e.key === 'ArrowLeft') showImage(current.id, current.index - 1);
      if (e.key === 'ArrowRight') showImage(current.id, current.index + 1);
    });
  }

  /* ---------- missing images → placeholder ---------- */
  function setupImageFallbacks() {
    document.addEventListener('error', function (e) {
      var el = e.target;
      if (!el || el.tagName !== 'IMG') return;
      if (el.hasAttribute('data-viewer')) {
        var p = document.createElement('p');
        p.className = 'viewer__missing';
        p.textContent = 'Image not found: ' + el.getAttribute('src') + '. Check the file name and path in data/content.js.';
        el.replaceWith(p);
        return;
      }
      if (!el.hasAttribute('data-fallback')) return;
      console.warn('[portfolio] Image not found:', el.getAttribute('src'), '— check the path and letter case in data/content.js');
      var wrap = document.createElement('div');
      wrap.innerHTML = art(el.getAttribute('data-fallback'));
      el.replaceWith(wrap.firstChild);
    }, true);
  }

  /* ---------- go ---------- */
  setupImageFallbacks();
  renderNav();
  renderHero();
  renderHand();
  renderProjects();
  setupCovers();
  renderSkills();
  renderEducation();
  renderSections();
  renderFooter();
  setupTheme();
  setupViewer();

  // Re-apply the #anchor once content exists (for shared links like yoursite/#neofit)
  if (location.hash) {
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) setTimeout(function () { t.scrollIntoView(); }, 50);
  }
})();
