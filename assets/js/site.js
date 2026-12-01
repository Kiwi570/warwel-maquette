/* Effets propres à Emmanuel Roy (« La lumière »). Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les mesures et la bibliothèque d'effets (lignes, cascade, rideau, parallaxe, zoom, vitesse, plein-ecran…).
   Effets du plan, chacun marqué data-effet : exposition, projecteur, travelling, viseur, bandeau,
   exposition-page, crepuscule, allumage, formats. */
import { demarrer, boucle, versObjet, quand, suivre, lacher, bloquerDefilement, debloquerDefilement } from './socle/index.js?v=3';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const souris = window.matchMedia('(hover: hover) and (pointer: fine)');
const ordi = () => window.matchMedia('(min-width: 761px)').matches;
const html = document.documentElement;

/* ——— Exposition (accueil) : la lumière se tient. Elle balaie seule l'image après l'intro, puis suit la souris,
   le doigt (toucher ou faire glisser la poignée) ou le clavier ; « Tout éclairer » expose toute l'image. ——— */
const lumiere = { demo: null };
function exposition() {
  const lum = $('.hero-lumiere');
  const hero = $('.hero');
  if (!lum || !hero) return;
  const poignee = $('.hero-poignee'), tout = $('.hero-tout');
  const p = { x: 45, y: 32, cx: 45, cy: 32, dy: 0 };
  let taille = { w: hero.clientWidth, h: hero.clientHeight };
  const ecrire = () => {
    lum.style.setProperty('--lx', p.x.toFixed(2));
    lum.style.setProperty('--ly', p.y.toFixed(2));
    if (poignee) poignee.style.transform = `translate3d(${(p.x / 100 * taille.w).toFixed(1)}px, ${((p.y + p.dy) / 100 * taille.h).toFixed(1)}px, 0)`;
  };
  let actif = false, dernier = 0;
  const tic = (t) => {
    const dt = dernier ? Math.min(0.05, t - dernier) : 1 / 60; dernier = t;
    const k = 1 - Math.exp(-dt * 7);
    p.x += (p.cx - p.x) * k; p.y += (p.cy - p.y) * k; ecrire();
    if (Math.abs(p.cx - p.x) < 0.05 && Math.abs(p.cy - p.y) < 0.05) { actif = false; gsap.ticker.remove(tic); }
  };
  const viser = (x, y) => {
    p.cx = Math.max(6, Math.min(94, x)); p.cy = Math.max(8, Math.min(92, y));
    if (!actif) { actif = true; dernier = 0; gsap.ticker.add(tic); }
  };
  /* Premier geste du visiteur : la démonstration s'arrête pour de bon. */
  const prendre = () => { if (lumiere.demo) { lumiere.demo.kill(); lumiere.demo = null; } lumiere.pris = true; };
  lumiere.balayer = () => {
    if (lumiere.pris || !gsap) return;
    lumiere.demo = gsap.timeline({ onUpdate: ecrire })
      .to(p, { x: 24, y: 52, duration: 1.1, ease: 'sine.inOut', onUpdate() { p.cx = p.x; p.cy = p.y; } })
      .to(p, { x: 45, y: 32, duration: 1.2, ease: 'sine.inOut', onUpdate() { p.cx = p.x; p.cy = p.y; } });
  };
  let rect = null;
  const pos = (e) => { if (!rect) rect = hero.getBoundingClientRect(); return [((e.clientX - rect.left) / rect.width) * 100, ((e.clientY - rect.top) / rect.height) * 100 - p.dy]; };
  window.addEventListener('scroll', () => { rect = null; }, { passive: true });
  window.addEventListener('resize', () => { rect = null; taille = { w: hero.clientWidth, h: hero.clientHeight }; ecrire(); });
  if (souris.matches) hero.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || hero.classList.contains('eclaire')) return; prendre(); viser(...pos(e)); });
  /* Toucher : un appui place la lumière ; la poignée se fait glisser. */
  hero.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || e.target.closest('a, button')) return;
    prendre(); rect = null; viser(...pos(e));
  });
  if (poignee) {
    let tire = false;
    poignee.addEventListener('pointerdown', (e) => { prendre(); tire = true; rect = null; poignee.setPointerCapture?.(e.pointerId); });
    poignee.addEventListener('pointermove', (e) => { if (tire) viser(...pos(e)); });
    ['pointerup', 'pointercancel'].forEach((n) => poignee.addEventListener(n, () => { tire = false; }));
    poignee.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key];
      if (!d) return;
      e.preventDefault(); prendre(); viser(p.cx + d[0], p.cy + d[1]);
    });
  }
  if (tout) tout.addEventListener('click', () => {
    const on = tout.getAttribute('aria-pressed') !== 'true';
    prendre();
    tout.setAttribute('aria-pressed', String(on));
    tout.textContent = on ? tout.dataset.texteOui : tout.dataset.texteNon;
    hero.classList.toggle('eclaire', on);
    gsap.to(lum, { '--lr': on ? 220 : 40, '--o': on ? 0.3 : 0.72, duration: on ? 1.2 : 0.9, ease: 'power2.inOut' });
  });
  /* Au défilement : la lumière descend un peu et la nuit retombe. */
  const d = { v: 0 };
  gsap.fromTo(d, { v: 0 }, { v: 1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5 },
    onUpdate() { p.dy = d.v * 12; lum.style.setProperty('--dy', p.dy.toFixed(2)); lum.style.setProperty('--os', (d.v * 0.18).toFixed(3)); ecrire(); } });
  ecrire();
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

/* ——— Jeu du cadre : la même veillée en 1,37, 1,66, 1,78 et 2,39. Au défilement, le cadre s'élargit tout seul ;
   au premier clic sur un format, le visiteur prend la main. ——— */
function cadre() {
  const scene = $('[data-cadre]');
  if (!scene) return;
  const fig = $('.cadre-media', scene), coins = $$('.cadre-coins i', scene), etiquette = $('.cadre-ratio', scene);
  const boutons = $$('.cadre-format');
  const ratios = boutons.map((b) => parseFloat(b.dataset.ratio));
  let W = 0, H = 0, r = ratios[0], libre = false;
  const mesurer = () => { W = scene.clientWidth; H = scene.clientHeight; poser(r); };
  const poser = (x) => {
    r = x;
    const i = Math.max(0, (H - W / x) / 2);
    fig.style.clipPath = `inset(${i.toFixed(1)}px 0 ${i.toFixed(1)}px 0)`;
    coins.forEach((c, k) => { c.style.transform = `translate3d(0, ${(k < 2 ? i : -i).toFixed(1)}px, 0)`; });
    if (etiquette) { etiquette.style.transform = `translate3d(0, ${i.toFixed(1)}px, 0)`; etiquette.textContent = x.toFixed(2).replace('.', ','); }
    let proche = 0; ratios.forEach((v, k) => { if (Math.abs(v - x) < Math.abs(ratios[proche] - x)) proche = k; });
    boutons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === proche)));
  };
  const etat = { v: ratios[0] };
  const tw = gsap.fromTo(etat, { v: ratios[0] }, { v: ratios[ratios.length - 1], ease: 'none',
    scrollTrigger: { trigger: scene, start: 'top 75%', end: 'bottom 25%', scrub: 0.5, onRefresh: mesurer },
    onUpdate() { if (!libre) poser(etat.v); } });
  boutons.forEach((b, k) => b.addEventListener('click', () => {
    if (!libre) { libre = true; if (tw.scrollTrigger) tw.scrollTrigger.kill(); tw.kill(); }
    const o = { v: r };
    gsap.to(o, { v: ratios[k], duration: 0.8, ease: 'power3.inOut', onUpdate: () => poser(o.v) });
  }));
  new ResizeObserver(mesurer).observe(scene);
  mesurer();
}

/* ——— Carte des tournages : les points s'allument au défilement ; la liste des lieux sous la carte allume
   le point et son étiquette (survol, focus, toucher). ——— */
function carte() {
  const bloc = $('.carte');
  if (!bloc) return;
  const points = $$('.carte-point', bloc), lieux = $$('.carte-lieu', bloc);
  gsap.fromTo($$('.carte-pastille', bloc), { scale: 0.3, opacity: 0.25 }, { scale: 1, opacity: 1, ease: 'none', stagger: 0.12,
    scrollTrigger: { trigger: bloc, start: 'top 80%', end: 'bottom 55%', scrub: 0.4 } });
  const montrer = (i) => {
    points.forEach((p, k) => p.classList.toggle('ouvert', k === i));
    lieux.forEach((l, k) => l.setAttribute('aria-pressed', String(k === i)));
  };
  lieux.forEach((l, i) => {
    l.addEventListener('click', () => montrer(l.getAttribute('aria-pressed') === 'true' ? -1 : i));
    l.addEventListener('focus', () => montrer(i));
    if (souris.matches) { l.addEventListener('pointerenter', () => montrer(i)); l.addEventListener('pointerleave', () => montrer(-1)); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') montrer(-1); });
}

/* ——— Fiches films : une fenêtre commune, l'extrait chargé seulement au clic, fermée par Échap, la croix ou le fond. ——— */
function fichesFilms() {
  const donnees = $('#fiches-films'), fen = $('[data-fiche-fenetre]');
  if (!donnees || !fen) return;
  let F = {};
  try { F = JSON.parse(donnees.textContent); } catch (e) { return; }
  const lire = $('.fiche-lire', fen), aide = $('.fiche-lire-aide', fen), ecran = $('.fiche-ecran', fen);
  const ailleurs = $('.fiche-ailleurs', fen);
  let declencheur = null, courante = null;
  const champ = (n, v) => { const dd = $(`[data-champ="${n}"]`, fen); dd.textContent = v || ''; dd.hidden = !v; dd.previousElementSibling.hidden = !v; };
  const viderLecteur = () => { const f = $('iframe', ecran); if (f) f.remove(); ecran.classList.remove('lecture'); };
  const ouvrir = (cle, source) => {
    const f = F[cle];
    if (!f) return false;
    courante = cle; declencheur = source || null;
    viderLecteur();
    $('.fiche-genre', fen).textContent = f.genre || '';
    $('.fiche-titre', fen).textContent = f.titre;
    $('.fiche-synopsis', fen).textContent = f.synopsis || '';
    champ('real', f.real); champ('diffusion', f.diffusion); champ('role', f.role); champ('duree', f.duree);
    const ancienne = $('.fiche-image', ecran); if (ancienne) ancienne.remove();
    if (f.image) { const im = document.createElement('img'); im.className = 'fiche-image'; im.src = f.image.src; im.alt = f.image.alt || ''; im.decoding = 'async'; ecran.prepend(im); }
    lire.hidden = !f.lecteur;
    aide.textContent = f.lecteur ? fen.dataset.lireAide.replace('{source}', f.lecteur.source) : fen.dataset.sansExtrait;
    ecran.classList.toggle('sans-image', !f.image);
    if (f.lien) { ailleurs.hidden = false; ailleurs.href = f.lien; ailleurs.textContent = fen.dataset.ailleurs.replace('{source}', f.source); } else ailleurs.hidden = true;
    if (!fen.open) { fen.showModal(); bloquerDefilement('fiche'); try { suivre(fen); } catch (e) {} }
    const u = new URL(location.href); u.searchParams.set('fiche', cle); history.replaceState(history.state, '', u);
    $('[data-fiche-fermer]', fen).focus();
    gsap.fromTo($('.fiche-corps', fen), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
    return true;
  };
  lire.addEventListener('click', () => {
    const f = F[courante];
    if (!f || !f.lecteur) return;
    const ifr = document.createElement('iframe');
    ifr.src = f.lecteur.src; ifr.title = f.titre; ifr.allow = 'autoplay; fullscreen; picture-in-picture'; ifr.allowFullscreen = true;
    ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    ecran.appendChild(ifr); ecran.classList.add('lecture');
  });
  const fermer = () => { if (fen.open) fen.close(); };
  fen.addEventListener('close', () => {
    viderLecteur(); debloquerDefilement('fiche'); try { lacher(fen); } catch (e) {}
    const u = new URL(location.href); u.searchParams.delete('fiche'); history.replaceState(history.state, '', u);
    if (declencheur) declencheur.focus();
  });
  $('[data-fiche-fermer]', fen).addEventListener('click', fermer);
  fen.addEventListener('click', (e) => { if (e.target === fen) fermer(); });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-fiche]');
    if (!t || !F[t.dataset.fiche]) return;
    e.preventDefault(); e.stopPropagation();
    ouvrir(t.dataset.fiche, t);
  }, true);
  const demandee = new URLSearchParams(location.search).get('fiche');
  if (demandee && F[demandee]) quand('pret', () => ouvrir(demandee));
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
  const decennies = $$('[data-decennie]', bloc);
  /* Téléphone : chaque ligne se déplie (réalisation, diffusion complète, rôle). */
  $$('.lf-plus', bloc).forEach((b) => b.addEventListener('click', () => {
    const ouvert = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(ouvert));
    const l = b.closest('.ligne-film');
    l.classList.toggle('ouverte', ouvert);
    if (ouvert) gsap.fromTo($('.lf-details', l), { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    ST.refresh();
  }));
  /* Saut rapide : la décennie à l'écran est signalée dans la barre. */
  const sauts = $$('[data-saut]', bloc);
  if (sauts.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        sauts.forEach((a) => (a.dataset.saut === e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    decennies.forEach((d) => io.observe(d));
  }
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
    decennies.forEach((d) => {
      const k = $$('.ligne-film', d).filter((l) => !l.hidden).length;
      d.hidden = k === 0;
      const e = $('[data-decennie-n]', d);
      e.textContent = (k > 1 ? e.dataset.modele : e.dataset.modeleUn).replace('{n}', k);
      const saut = $(`[data-saut="${d.id}"]`, bloc);
      if (saut) { saut.hidden = k === 0; $('[data-saut-n]', saut).textContent = k; }
    });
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
    tl.fromTo('.hero-lumiere', { '--lr': 3, '--o': 1 }, { '--lr': 40, '--o': 0.72, duration: 1.3, ease: 'power2.out' }, t0);
    tl.call(() => lumiere.balayer && lumiere.balayer(), null, t0 + 1.3);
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
  if ($('.hero-lumiere')) gsap.set('.hero-lumiere', { '--lr': 40, '--o': 0.72 });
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
    cadre();
    carte();
    fichesFilms();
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
