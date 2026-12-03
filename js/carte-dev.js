/* ══════════════════════════════════════════════
   carte-dev.js — page « Carte Dev » (JavaScript vanilla, sans build)
   ══════════════════════════════════════════════ */

/* ── Réglages (remplacent l'ancien panneau de réglages) ── */
const GITHUB_USER = 'Ade-gns';

const SHOW_SKY      = true;       // afficher le ciel pixel art
const SKY_PALETTE   = 'nocturne'; // 'nocturne' | 'night' | 'dawn' | 'sunset' | 'day' | 'mint'
const CELESTIAL     = 'moon';     // 'moon' | 'sun' | 'none'
const CLOUD_SPEED   = 6;          // 0 – 30
const CLOUD_DENSITY = 6;          // 0 – 14
const PIXEL_SIZE    = 4;          // taille d'un pixel du ciel à l'écran : 2 | 3 | 4 | 5 | 6 | 8
const SCANLINES     = false;      // effet CRT

const HOLO = 0.6;                 // intensité holographique, 0 – 1
const TILT = 14;                  // inclinaison max de la carte, en degrés

/* ══════════════════════════════════════════════
   Inclinaison holographique de la carte
   ══════════════════════════════════════════════ */
function initTilt() {
  const wrap = document.getElementById('card-wrap');
  const card = document.getElementById('card');
  if (!wrap || !card) return;

  card.style.setProperty('--holo-frame', HOLO);
  card.style.setProperty('--holo-art', (HOLO * 0.55).toFixed(2));

  let tx = .5, ty = .5, cx = .5, cy = .5, active = 0, ca = 0;
  const tick = () => {
    cx += (tx - cx) * .16; cy += (ty - cy) * .16; ca += (active - ca) * .12;
    card.style.setProperty('--rx', `${(.5 - cy) * TILT}deg`);
    card.style.setProperty('--ry', `${(cx - .5) * TILT}deg`);
    card.style.setProperty('--mx', `${(cx * 100).toFixed(2)}%`);
    card.style.setProperty('--my', `${(cy * 100).toFixed(2)}%`);
    card.style.setProperty('--active', ca.toFixed(3));
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  wrap.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    tx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    ty = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    active = 1;
  });
  wrap.addEventListener('pointerleave', () => { tx = .5; ty = .5; active = 0; });
}

/* ══════════════════════════════════════════════
   Ciel pixel art (moteur de l'ancienne Carte Dev)
   ══════════════════════════════════════════════ */
const PALETTES = {
  // Couleurs du design system Nocturne : accordées à la carte
  nocturne: { skyTop: '#121420', skyMid: '#1b1e36', skyHorizon: '#262a60', cloudHi: '#4c5397', cloudMid: '#353b80', cloudLo: '#2b2741', bodyA: '#e7e5fe', bodyB: '#b5abfc', star: '#e4e7f5', stars: true },
  night:    { skyTop: '#0b1230', skyMid: '#1a2a5e', skyHorizon: '#3a4a8a', cloudHi: '#9fb3d8', cloudMid: '#5a6a9a', cloudLo: '#2a335c', bodyA: '#eaf0ff', bodyB: '#bcc6e6', star: '#ffffff', stars: true },
  dawn:     { skyTop: '#2a3f78', skyMid: '#a07ab0', skyHorizon: '#ffc9a0', cloudHi: '#ffe6d0', cloudMid: '#b07ea0', cloudLo: '#4a3a78', bodyA: '#fff0c8', bodyB: '#ffb070', star: '#ffffff', stars: true },
  sunset:   { skyTop: '#3a2a6b', skyMid: '#d96b6b', skyHorizon: '#ffd07a', cloudHi: '#ffe1b0', cloudMid: '#d97a7a', cloudLo: '#6b2e6b', bodyA: '#ffe48a', bodyB: '#ff8a4c', star: '#ffe8b0', stars: false },
  day:      { skyTop: '#6cbef0', skyMid: '#9ad7f5', skyHorizon: '#d3eefb', cloudHi: '#ffffff', cloudMid: '#dde7f1', cloudLo: '#9fb4cc', bodyA: '#fff4b8', bodyB: '#ffd86b', star: '#ffffff', stars: false },
  mint:     { skyTop: '#3a8a8a', skyMid: '#7ec9c2', skyHorizon: '#cdeee4', cloudHi: '#f6fff8', cloudMid: '#bfe0d8', cloudLo: '#5a8a86', bodyA: '#fff6b8', bodyB: '#ffc870', star: '#ffffff', stars: false },
};

const CLOUD_SPRITES = [
  ['................', '................', '....11111.......',
   '...1222211......', '..12222222111...', '.122222222221...',
   '..1233222232....', '...33333333.....', '................'],
  ['........................', '.......1111.............', '....1112222111..........',
   '...12222222221..1111....', '..1222222222221122221...', '.12222322222222222222...',
   '..1233322222222232221...', '...333333322233333......', '........................'],
  ['................................', '........11111...........11......',
   '.....1112222111......1112211....', '..1112222222221111112222222111..',
   '.12222222232222222222222232221..', '.122223222222232222222222222221.',
   '..1233322222322333222222232221..', '...333333333333333333333333333..', '................................'],
  ['....................', '...111..............', '..12221.....111.....',
   '.122222111.12211....', '.12222222112222.....',
   '..12233222222221....', '...33333322223......', '........3333........'],
].map(rows => {
  const pixels = [];
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') pixels.push([x, y, +ch]); }));
  return pixels;
});

const hexToRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgbToHex = rgb => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');
const lerpColor = (a, b, t) => { const A = hexToRgb(a), B = hexToRgb(b); return rgbToHex(A.map((v, i) => Math.round(v + (B[i] - v) * t))); };
const SKY_STEPS = 14; // marches du dégradé

function mulberry32(seed) {
  return () => { let t = seed += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

function initSky() {
  const canvas = document.getElementById('sky');
  const scan = document.getElementById('scanlines');
  if (scan) scan.classList.toggle('is-on', SCANLINES);
  if (!canvas) return;
  if (!SHOW_SKY) { canvas.hidden = true; return; }

  const ctx = canvas.getContext('2d');
  const pal = PALETTES[SKY_PALETTE] || PALETTES.nocturne;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pixelWidths = { 2: 480, 3: 400, 4: 320, 5: 256, 6: 213, 8: 160 };
  let W = 0, H = 0, rows = [], clouds = [], stars = [], raf = 0;

  // Dimensionne le canvas au ratio de la fenêtre : les pixels restent carrés
  // (l'ancien canvas en 16:9 fixe était étiré sur mobile).
  function build() {
    W = pixelWidths[PIXEL_SIZE] || 320;
    H = Math.max(90, Math.round(W * window.innerHeight / window.innerWidth));
    canvas.width = W; canvas.height = H;

    // Dégradé en 14 marches, calculé une fois par taille. On quantifie la
    // position dans le dégradé (et non chaque canal R/G/B, qui faisait
    // apparaître des bandes vertes et brunes sur les couleurs sombres).
    rows = Array.from({ length: H }, (_, y) => {
      const f = Math.round(y / (H - 1) * SKY_STEPS) / SKY_STEPS;
      return f < .45 ? lerpColor(pal.skyTop, pal.skyMid, f / .45) : lerpColor(pal.skyMid, pal.skyHorizon, (f - .45) / .55);
    });

    const rng = mulberry32(1337);
    clouds = Array.from({ length: CLOUD_DENSITY }, () => {
      const sprite = CLOUD_SPRITES[Math.floor(rng() * CLOUD_SPRITES.length)];
      const layer = rng() < .45 ? 0 : (rng() < .6 ? 1 : 2);
      const fade = [0, .25, .55][layer];
      return {
        sprite, layer,
        colors: [pal.cloudHi, pal.cloudMid, pal.cloudLo].map(c => lerpColor(c, pal.skyHorizon, fade)),
        x: Math.floor(rng() * W), y: 8 + Math.floor(rng() * H * .55), offset: rng() * 1000,
      };
    }).sort((a, b) => b.layer - a.layer);

    // densité d'étoiles constante, quelle que soit la surface du ciel
    const starCount = Math.round(70 * (W * H) / (320 * 180));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.floor(rng() * W), y: Math.floor(rng() * H * .7), twinkle: rng() * Math.PI * 2, bright: rng() > .75,
    }));
  }

  const disc = (c, x, y, r) => { for (let dy = -r; dy <= r; dy++) { const w = Math.floor(Math.sqrt(r * r - dy * dy)); c.fillRect(x - w, y + dy, w * 2 + 1, 1); } };

  // Soleil / lune dessinés une fois dans un petit canvas transparent.
  // Pour la lune, le croissant ET son halo sont découpés (destination-out) :
  // le halo suit le croissant au lieu de laisser un anneau côté sombre.
  const R = 12, PAD = R + 6;
  const celestial = (() => {
    if (CELESTIAL === 'none') return null;
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = PAD * 2 + 1;
    const g = sprite.getContext('2d'), o = PAD;
    const layer = paint => { const l = document.createElement('canvas'); l.width = l.height = sprite.width; paint(l.getContext('2d')); g.drawImage(l, 0, 0); };
    const bite = (c, r) => { if (CELESTIAL !== 'moon') return; c.globalCompositeOperation = 'destination-out'; c.globalAlpha = 1; disc(c, o + 5, o - 3, r); c.globalCompositeOperation = 'source-over'; };

    layer(c => { // halo
      c.fillStyle = pal.bodyA;
      c.globalAlpha = .22; disc(c, o, o, R + 5);
      c.globalAlpha = .32; disc(c, o, o, R + 3);
      bite(c, R + 4);
    });
    layer(c => { // astre
      c.fillStyle = pal.bodyB; disc(c, o, o, R);
      c.fillStyle = pal.bodyA; disc(c, o - 1, o - 1, R - 2);
      if (CELESTIAL === 'moon') { // cratères, découpés avec le reste
        c.fillStyle = pal.bodyB;
        c.fillRect(o - 3, o + 1, 2, 2); c.fillRect(o - 5, o - 2, 1, 1); c.fillRect(o + 1, o + 3, 1, 1);
      }
      bite(c, R - 1);
    });
    return sprite;
  })();

  function drawCelestial(time) {
    const x = Math.round(W * .72), y = Math.round(H * .28 + Math.sin(time * .15));
    ctx.drawImage(celestial, x - PAD, y - PAD);
  }

  function draw(now) {
    const time = now * .001;
    for (let y = 0; y < H; y++) { ctx.fillStyle = rows[y]; ctx.fillRect(0, y, W, 1); }

    if (pal.stars) {
      ctx.fillStyle = pal.star;
      for (const s of stars) {
        const tw = .5 + .5 * Math.sin(time * 2 + s.twinkle);
        if (!s.bright && tw <= .4) continue;
        ctx.globalAlpha = s.bright ? .7 + .3 * tw : .4 * tw;
        ctx.fillRect(s.x, s.y, 1, 1);
        if (s.bright && tw > .7) {
          ctx.fillRect(s.x - 1, s.y, 1, 1); ctx.fillRect(s.x + 1, s.y, 1, 1);
          ctx.fillRect(s.x, s.y - 1, 1, 1); ctx.fillRect(s.x, s.y + 1, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    }

    if (celestial) drawCelestial(time);

    for (const c of clouds) {
      const speed = CLOUD_SPEED * (1 - c.layer * .35), tot = W + 60;
      const x = Math.floor(c.x - (time * speed + c.offset) % tot + tot) % tot - 30;
      const y = c.y + Math.floor(Math.sin(time * .3 + c.offset) * .6);
      for (const [px, py, k] of c.sprite) { ctx.fillStyle = c.colors[k - 1]; ctx.fillRect(x + px, y + py, 1, 1); }
    }

    if (!reduceMotion.matches) raf = requestAnimationFrame(draw);
  }

  function restart() {
    cancelAnimationFrame(raf);
    build();
    raf = requestAnimationFrame(draw);
  }

  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(restart, 150); });
  reduceMotion.addEventListener?.('change', restart);
  restart();
}

/* ══════════════════════════════════════════════
   API GitHub
   ══════════════════════════════════════════════ */
const STAR_PATH = 'M234.5 114.38l-45.1 39.36 13.51 58.6a16 16 0 0 1-23.84 17.34l-51.11-31-51 31a16 16 0 0 1-23.84-17.34l13.49-58.54-45.11-39.42a16 16 0 0 1 9.11-28.06l59.46-5.15 23.21-55.36a15.95 15.95 0 0 1 29.44 0L166 81.17l59.44 5.15a16 16 0 0 1 9.11 28.06Z';
const PIPS = [['</>'], ['</>', '{ }']];

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const setText = (id, v) => { const n = document.getElementById(id); if (n) n.textContent = v; };

function renderMove(repo, i) {
  const art = el('article', 'move');
  const head = el('div', 'move__head');

  const pips = el('div', 'move__pips');
  (PIPS[i] || PIPS[0]).forEach(g => pips.append(el('span', 'energy energy--sm', g)));
  head.append(pips, el('h2', 'move__name', repo.name));
  if (repo.language) head.append(el('span', 'move__lang', repo.language));
  head.append(el('span', 'move__spacer'));

  const stars = el('span', 'move__stars');
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'move__star'); svg.setAttribute('viewBox', '0 0 256 256');
  svg.setAttribute('width', '12'); svg.setAttribute('height', '12'); svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svgNS, 'path'); path.setAttribute('d', STAR_PATH);
  svg.append(path);
  stars.append(svg, document.createTextNode(repo.stargazers_count));
  head.append(stars);

  const link = el('a', 'move__link', `↗ ${GITHUB_USER}/${repo.name}`);
  link.href = repo.html_url; link.target = '_blank'; link.rel = 'noopener';

  art.append(head, el('p', 'move__desc', repo.description || 'Work in progress…'), link);
  return art;
}

function loadGitHub() {
  const api = `https://api.github.com/users/${GITHUB_USER}`;

  // les 2 derniers repos (hors forks) deviennent les attaques de la carte
  fetch(`${api}/repos?sort=updated&per_page=8&type=public`)
    .then(r => r.ok ? r.json() : [])
    .then(d => {
      if (!Array.isArray(d)) return;
      const repos = d.filter(r => !r.fork).slice(0, 2);
      if (!repos.length) return;
      document.getElementById('moves').replaceChildren(...repos.map(renderMove));
    })
    .catch(() => {});

  fetch(api)
    .then(r => r.ok ? r.json() : null)
    .then(d => { if (d) { setText('gh-repos', d.public_repos); setText('gh-followers', d.followers); } })
    .catch(() => {});

  fetch(`${api}/repos?per_page=100&type=public`)
    .then(r => r.ok ? r.json() : [])
    .then(repos => {
      if (!Array.isArray(repos)) return;
      const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);
      const count = {};
      repos.forEach(r => { if (r.language) count[r.language] = (count[r.language] || 0) + 1; });
      const top = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
      setText('gh-stars', stars);
      setText('gh-toplang', top ? top[0] : '—');
    })
    .catch(() => {});
}

/* ══════════════════════════════════════════════
   Calendrier des contributions
   ══════════════════════════════════════════════ */
const LEVELS = ['var(--color-neutral-900)', 'var(--color-accent-800)', 'var(--color-accent-700)', 'var(--color-accent-500)', 'var(--color-accent-300)'];

function renderDays(days) {
  const frag = document.createDocumentFragment();
  days.forEach(d => {
    const s = el('span', 'contrib__day');
    s.style.background = d.bg;
    if (d.title) s.title = d.title;
    frag.append(s);
  });
  document.getElementById('contrib-days').replaceChildren(frag);
}

function buildChart(data) {
  const list = data.contributions;
  const pad = new Date(list[0].date + 'T00:00:00').getDay();
  const days = Array.from({ length: pad }, () => ({ bg: 'transparent', title: '' }))
    .concat(list.map(c => ({
      bg: LEVELS[Math.max(0, Math.min(4, c.level))],
      title: `${c.count} contribution${c.count === 1 ? '' : 's'} · ${c.date}`,
    })));
  const weekCount = Math.ceil(days.length / 7);

  const months = []; let prev = -1;
  for (let w = 0; w < weekCount; w++) {
    const c = list[Math.max(0, w * 7 - pad)]; if (!c) continue;
    const dt = new Date(c.date + 'T00:00:00'), m = dt.getMonth();
    if (m !== prev) {
      if (w > 0 && w < weekCount - 2) months.push({ col: w + 1, label: dt.toLocaleString('en', { month: 'short' }) });
      prev = m;
    }
  }

  let max = 0, run = 0;
  list.forEach(c => { run = c.count > 0 ? run + 1 : 0; max = Math.max(max, run); });
  let cur = 0, i = list.length - 1;
  if (list[i] && list[i].count === 0) i--;
  for (; i >= 0 && list[i].count > 0; i--) cur++;

  const total = data.total ? (data.total.lastYear ?? Object.values(data.total)[0]) : list.reduce((n, c) => n + c.count, 0);
  const fmt = n => `${n} day${n === 1 ? '' : 's'}`;

  // rendu
  const monthsEl = document.getElementById('contrib-months');
  monthsEl.style.setProperty('--weeks', weekCount);
  monthsEl.replaceChildren(...months.map(mo => {
    const s = el('span', 'contrib__month', mo.label);
    s.style.gridColumn = `${mo.col} / span 3`;
    return s;
  }));
  renderDays(days);
  setText('contrib-total', total);
  setText('streak-cur', fmt(cur));
  setText('streak-max', fmt(max));
}

function showChartFallback() {
  document.getElementById('contrib-chart').hidden = true;
  const img = document.getElementById('contrib-fallback');
  img.src = img.dataset.src;
  img.hidden = false;
}

function loadContributions() {
  // état de chargement : 371 cases vides
  renderDays(Array.from({ length: 371 }, () => ({ bg: LEVELS[0], title: '' })));

  fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => { if (!d || !Array.isArray(d.contributions) || !d.contributions.length) throw new Error('format'); buildChart(d); })
    .catch(showChartFallback);
}

/* ── Démarrage ── */
initTilt();
initSky();
loadGitHub();
loadContributions();
