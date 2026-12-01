/* Effets propres à Emmanuel Roy (« La lumière »). Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les mesures et la bibliothèque d'effets (lignes, cascade, rideau, parallaxe, zoom, vitesse, plein-ecran…).
   Effets du plan, chacun marqué data-effet : exposition, projecteur, travelling, viseur, bandeau,
   exposition-page, crepuscule, allumage, formats. */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const souris = window.matchMedia('(hover: hover) and (pointer: fine)');
const ordi = () => window.matchMedia('(min-width: 761px)').matches;
const html = document.documentElement;

/* ——— Exposition (accueil) : un halo qui suit la souris ; au défilement, la lumière glisse et la nuit revient. ——— */
function exposition() {
  const lum = $('.hero-lumiere');
  const hero = $('.hero');
  if (!lum || !hero) return;
  /* Lissage selon le temps écoulé : même vitesse partout, arrêt quand la lumière a rejoint la souris. */
  const p = { x: 45, y: 32, cx: 45, cy: 32 };
  let actif = false;
  const pas = (dt) => {
    const k = 1 - Math.exp(-dt * 6);
    p.x += (p.cx - p.x) * k; p.y += (p.cy - p.y) * k;
    lum.style.setProperty('--lx', p.x.toFixed(2));
    lum.style.setProperty('--ly', p.y.toFixed(2));
    if (Math.abs(p.cx - p.x) < 0.05 && Math.abs(p.cy - p.y) < 0.05) { actif = false; gsap.ticker.remove(tic); }
  };
  let dernier = 0;
  const tic = (t) => { const dt = dernier ? Math.min(0.05, t - dernier) : 1 / 60; dernier = t; pas(dt); };
  let rect = null;
  const mesurer = () => { rect = hero.getBoundingClientRect(); };
  if (souris.matches) {
    hero.addEventListener('pointerenter', mesurer);
    hero.addEventListener('pointermove', (e) => {
      if (!rect) mesurer();
      p.cx = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
      p.cy = Math.max(10, Math.min(90, ((e.clientY - rect.top) / rect.height) * 100));
      if (!actif) { actif = true; dernier = 0; gsap.ticker.add(tic); }
    });
    window.addEventListener('resize', () => { rect = null; });
    window.addEventListener('scroll', () => { rect = null; }, { passive: true });
  }
  /* Au défilement (tous les écrans) : la lumière descend un peu et la nuit retombe sur l'image. */
  gsap.fromTo(lum, { '--dy': 0, '--os': 0 }, { '--dy': 12, '--os': 0.3, ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5 } });
}

/* ——— Poussière : arrêtée hors de l'écran et onglet caché. ——— */
function poussiere() {
  const p = $('.poussiere');
  if (!p) return;
  let vu = true;
  const maj = () => p.classList.toggle('hors-ecran', !vu || document.hidden);
  new IntersectionObserver(([e]) => { vu = e.isIntersecting; maj(); }).observe(p);
  document.addEventListener('visibilitychange', maj);
}

/* ——— Projecteur : la lumière qu'on déplace sur la veillée. ——— */
function projecteur() {
  const scene = $('[data-scene-projecteur]');
  if (!scene) return;
  const poignee = $('.scene-poignee', scene);
  const tout = $('.scene-tout');
  const p = { x: 30, y: 52, cx: 30, cy: 52 };
  let libre = false, actif = false, dernier = 0;
  const ecrire = () => { scene.style.setProperty('--px', p.x.toFixed(2)); scene.style.setProperty('--py', p.y.toFixed(2)); };
  const tic = (t) => {
    const dt = dernier ? Math.min(0.05, t - dernier) : 1 / 60; dernier = t;
    const k = 1 - Math.exp(-dt * 9);
    p.x += (p.cx - p.x) * k; p.y += (p.cy - p.y) * k; ecrire();
    if (Math.abs(p.cx - p.x) < 0.05 && Math.abs(p.cy - p.y) < 0.05) { actif = false; gsap.ticker.remove(tic); }
  };
  const viser = (x, y) => {
    p.cx = Math.max(4, Math.min(96, x)); p.cy = Math.max(6, Math.min(94, y));
    if (!actif) { actif = true; dernier = 0; gsap.ticker.add(tic); }
  };
  /* Démonstration au défilement : la lumière balaie la scène tant que le visiteur ne l'a pas prise en main. */
  const demo = { t: 0 };
  const tw = gsap.fromTo(demo, { t: 0 }, { t: 1, ease: 'none',
    scrollTrigger: { trigger: scene, start: 'top 85%', end: 'bottom 15%', scrub: 0.4 },
    onUpdate() { if (libre) return; p.x = p.cx = 16 + demo.t * 66; p.y = p.cy = 56 - Math.sin(demo.t * Math.PI) * 14; ecrire(); } });
  const prendre = () => { if (libre) return; libre = true; if (tw.scrollTrigger) tw.scrollTrigger.kill(); tw.kill(); };
  let rect = null;
  const pos = (e) => { if (!rect) rect = scene.getBoundingClientRect(); return [((e.clientX - rect.left) / rect.width) * 100, ((e.clientY - rect.top) / rect.height) * 100]; };
  window.addEventListener('scroll', () => { rect = null; }, { passive: true });
  window.addEventListener('resize', () => { rect = null; });
  if (souris.matches) scene.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; prendre(); viser(...pos(e)); });
  let tire = false;
  const debut = (e) => { prendre(); tire = true; rect = null; poignee.setPointerCapture?.(e.pointerId); viser(...pos(e)); };
  poignee.addEventListener('pointerdown', debut);
  poignee.addEventListener('pointermove', (e) => { if (tire) viser(...pos(e)); });
  const fin = () => { tire = false; };
  poignee.addEventListener('pointerup', fin);
  poignee.addEventListener('pointercancel', fin);
  scene.addEventListener('pointerdown', (e) => { if (e.target === poignee || poignee.contains(e.target)) return; if (e.pointerType !== 'mouse') { prendre(); rect = null; viser(...pos(e)); } });
  poignee.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key];
    if (!d) return;
    e.preventDefault(); prendre(); viser(p.cx + d[0], p.cy + d[1]);
  });
  if (tout) tout.addEventListener('click', () => {
    const on = tout.getAttribute('aria-pressed') !== 'true';
    prendre();
    tout.setAttribute('aria-pressed', String(on));
    tout.textContent = on ? tout.dataset.texteOui : tout.dataset.texteNon;
    scene.classList.toggle('allumee', on);
    gsap.to(scene, { '--pr': on ? 200 : (ordi() ? 18 : 34), duration: on ? 1.2 : 0.8, ease: 'power2.inOut' });
  });
  ecrire();
}

/* ——— Travelling : la rangée de films glisse pendant que la section passe ; le film au centre s'expose. ——— */
function travelling() {
  const zone = $('.travelling'), piste = $('.travelling-piste');
  if (!zone || !piste) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const cartes = $$('.film-carte', piste);
    const voiles = cartes.map((c) => $('.film-voile', c));
    let centres = [], largeur = 0;
    const mesurer = () => { centres = cartes.map((c) => c.offsetLeft + c.offsetWidth / 2); largeur = zone.clientWidth; };
    const distance = () => Math.max(0, piste.scrollWidth - zone.clientWidth + parseFloat(getComputedStyle(zone).paddingLeft) * 2);
    const majVoiles = (x) => {
      const milieu = largeur / 2 - x;
      voiles.forEach((v, i) => { const d = Math.min(1, Math.abs(centres[i] - milieu) / (largeur * 0.55)); v.style.opacity = (0.06 + d * 0.5).toFixed(3); });
    };
    const tw = gsap.fromTo(piste, { x: 0 }, { x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: '.selection', start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true,
        onRefresh: (s) => { mesurer(); majVoiles(-distance() * s.progress); },
        onUpdate: (s) => majVoiles(-distance() * s.progress) } });
    mesurer();
    return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(piste, { clearProps: 'transform' }); voiles.forEach((v) => { v.style.opacity = ''; }); };
  });
}

/* ——— Viseur : les coins se resserrent sur l'image quand elle arrive. ——— */
function viseurs() {
  $$('.coins').forEach((c) => {
    ST.create({ trigger: c.parentElement, start: 'top 82%', once: true,
      onEnter: () => gsap.fromTo(c, { opacity: 0, scale: 1 }, { opacity: 1, scale: 0.94, duration: 1, ease: 'power3.out', onComplete: () => c.classList.add('coins--pose') }) });
  });
}

/* ——— Bandeau (Films) : les images glissent au défilement. ——— */
function bandeau() {
  const piste = $('.bandeau-piste');
  if (!piste) return;
  const zone = piste.parentElement;
  gsap.fromTo(piste, { x: 0 }, { x: () => -Math.max(80, piste.scrollWidth - zone.clientWidth), ease: 'none',
    scrollTrigger: { trigger: '.tete-films', start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true } });
}

/* ——— Ouvertures des pages intérieures : au défilement, l'image s'éloigne et l'ombre revient un peu. ——— */
function ombresAuDefilement() {
  const real = $('.tete-ombre');
  if (real) ST.create({ trigger: '.tete-real', start: 'top top', end: 'bottom top', scrub: true,
    onUpdate: (s) => { if (html.classList.contains('pret-final')) gsap.set(real, { opacity: s.progress * 0.55 }); } });
  [['.tete-metier-media', '.tete-metier', 1.08], ['.tete-contact-media', '.tete-contact', 1.06], ['.tete-404-media', '.tete-404', 1.05]].forEach(([m, t, k]) => {
    if ($(m) && !$(m).hasAttribute('data-fx')) gsap.fromTo(m, { scale: 1 }, { scale: k, ease: 'none', scrollTrigger: { trigger: t, start: 'top top', end: 'bottom top', scrub: 0.5 } });
  });
}

/* ——— Formats : chaque cadre s'ouvre à sa proportion, du 4:3 au Scope. ——— */
function formats() {
  const cadres = $$('.frise-cadre');
  if (!cadres.length) return;
  ST.create({ trigger: '.frise', start: 'top 78%', once: true,
    onEnter: () => gsap.fromTo(cadres, { scaleX: 0.35, opacity: 0.3 }, { scaleX: 1, opacity: 1, duration: 0.9, stagger: 0.09, ease: 'power3.out' }) });
}

/* ——— Filmographie : filtres par genre et recherche (accents, majuscules, pluriels ignorés). ——— */
function filmographie() {
  const bloc = $('[data-filmographie]');
  if (!bloc) return;
  const lignes = $$('.ligne-film', bloc);
  const compte = $('[data-compte]', bloc), aucun = $('[data-aucun]', bloc), liste = $('[data-liste]', bloc);
  const champ = $('[data-recherche]', bloc);
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’'‘]/g, ' ');
  const sing = (m) => m.replace(/(x|s)$/, '');
  const index = lignes.map((l) => norm(l.dataset.cherche).split(/[^a-z0-9]+/).filter(Boolean).map(sing).join(' '));
  let genre = new URLSearchParams(location.search).get('genre') || 'tous';
  const appliquer = (anime) => {
    const mots = norm(champ.value).split(/[^a-z0-9]+/).filter(Boolean).map(sing);
    let n = 0;
    lignes.forEach((l, i) => {
      const ok = (genre === 'tous' || l.dataset.genre === genre) && mots.every((m) => index[i].includes(m));
      l.hidden = !ok; if (ok) n++;
    });
    compte.textContent = compte.dataset.modele.replace('{n}', n);
    aucun.hidden = n > 0;
    $$('button[data-filtre]', bloc).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === genre)));
    if (anime) gsap.fromTo(liste, { opacity: 0.25 }, { opacity: 1, duration: 0.35, ease: 'power1.out' });
    ST.refresh();
  };
  $$('button[data-filtre]', bloc).forEach((b) => b.addEventListener('click', () => {
    genre = b.dataset.filtre;
    const u = new URL(location.href);
    if (genre === 'tous') u.searchParams.delete('genre'); else u.searchParams.set('genre', genre);
    history.replaceState(history.state, '', u);
    appliquer(true);
  }));
  let t = 0;
  champ.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => appliquer(false), 120); });
  if (genre !== 'tous') appliquer(false);
}

/* ——— Intro et arrivées ——— */
const LIGNES = '.hero-ligne, .tete-ligne';
function ouvertureDePage(tl, t0) {
  if ($('.hero-lumiere')) {
    tl.fromTo('.hero-lumiere', { '--lr': 3, '--o': 1 }, { '--lr': 46, '--o': 0.62, duration: 1.3, ease: 'power2.out' }, t0);
  }
  if ($('.tete-ombre')) tl.fromTo('.tete-ombre', { opacity: 1 }, { opacity: 0, duration: 1.1, ease: 'power2.out' }, t0);
  if ($('.tete-contact-nuit')) tl.fromTo('.tete-contact-nuit', { opacity: 1 }, { opacity: 0, duration: 1.2, ease: 'power2.out' }, t0);
  if ($('.tete-metier-voile')) tl.fromTo('.tete-metier-voile', { opacity: 0.35 }, { opacity: 1, duration: 1.1, ease: 'power2.inOut' }, t0);
  if ($('.bandeau-piste')) tl.fromTo('.bandeau', { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, t0 + 0.1);
  if ($(LIGNES)) tl.fromTo(LIGNES, { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }, t0 + 0.1);
  if ($('.hero-suite')) tl.fromTo('.hero-suite', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, t0 + 0.35);
  tl.call(() => html.classList.add('pret-final'), null, '>');
  return tl;
}

function etatFinal() {
  if (!gsap) return;
  if ($('.hero-lumiere')) gsap.set('.hero-lumiere', { '--lr': 46, '--o': 0.62 });
  gsap.set(LIGNES, { yPercent: 0, y: 0 });
  gsap.set('.hero-suite', { y: 0, opacity: 1 });
  gsap.set('.tete-ombre', { opacity: 0 });
  gsap.set('.tete-contact-nuit', { opacity: 0 });
  gsap.set('.tete-metier-voile', { opacity: 1 });
  gsap.set('.bandeau', { x: 0, opacity: 1 });
  $$('.coins').forEach((c) => { c.classList.add('coins--pose'); gsap.set(c, { opacity: 1, scale: 0.94 }); });
  gsap.set('.frise-cadre', { scaleX: 1, opacity: 1 });
  html.classList.add('pret-final');
}

demarrer({
  preparer() {
    if (!gsap || !ST) return;
    exposition();
    poussiere();
    projecteur();
    travelling();
    viseurs();
    bandeau();
    ombresAuDefilement();
    formats();
    filmographie();
  },
  /* Intro (moins de 3 s) : le nom, un trait de lumière, la ligne en breton ; puis le panneau s'ouvre en cercle
     depuis l'objet d'ouverture de la page (le halo de l'accueil, la lampe du contact, le titre ailleurs). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-nom', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 0)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 0.15)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.35)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.85);
    versObjet(tl, { a: 0.95 });
    ouvertureDePage(tl, 1.3);
    return tl;
  },
  etatFinal,
  /* Arrivée par le voile : l'ouverture se joue pendant que le voile se retire. */
  arrivee() {
    if (!gsap) return;
    ouvertureDePage(gsap.timeline({ delay: 0.05 }), 0);
  },
});

quand && quand('pret', () => { if (ST) ST.refresh(); });
