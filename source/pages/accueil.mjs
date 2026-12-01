/* Accueil : « La lumière ». Ouverture-jeu (la lumière se promène), manifeste, plein écran « War wel »,
   sélection de six films en travelling, chiffres et diffuseurs, terrain et carte des tournages, jeu du cadre,
   mes propres films, appel final. Viser 9 écrans. Chaque section a au moins un effet au défilement. */
import { html } from '../../outils/gabarit.mjs';
import { viseur, fin, slug, fiche, fiches } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-1280.webp' };

const SELECTION = [
  { titre: 'Lann Vraz', genre: 'Fiction · 2012', real: 'Soazig Daniellou', diff: 'France Télévisions · Kalanna', image: 'lann-vraz-megaphone', cadrage: '50% 35%' },
  { titre: 'Afghanistan, l’héritage des French Doctors', genre: 'Documentaire · 2018', real: 'Nicolas Jallot', diff: 'France 2', image: 'afghanistan-epave', cadrage: '70% 55%' },
  { titre: 'À vous de juger', genre: 'Documentaire · 2019', real: 'Brigitte Chevet', diff: 'France 3', image: 'avdj1', cadrage: '50% 62%' },
  { titre: 'Le Dissident du KGB', genre: 'Documentaire · 2009', real: 'Nicolas Jallot', diff: 'ARTE', image: 'kgb-place-rouge', cadrage: '52% 45%' },
  { titre: 'Secrets de plantes : L’ortie, Le lotus', genre: 'Documentaire · 2008', real: 'François-Xavier Vives', diff: 'ARTE', image: 'plantes-lotus', cadrage: '60% 30%' },
  { titre: 'Le Martyre de saint Sébastien (Debussy)', genre: 'Images pour la scène', real: 'Mise en scène Clarac et Deloeuil', diff: 'C&D Le Lab', image: 'cd-abbaye', cadrage: '61% 60%' },
];

const TERRAIN = [
  { image: 'kgb-neige', legende: 'Russie · Le Dissident du KGB', alt: 'Tournage dans la neige, en Russie', cadrage: '50% 50%' },
  { image: 'afghanistan-toit', legende: 'Kaboul · Afghanistan, l’héritage des French Doctors', alt: 'Interview d’un médecin sur un toit de Kaboul, caméra sur trépied', cadrage: '45% 55%' },
];

export default (c) => {
  const films = c.donnees.films;
  const nb = (g) => films.filter((f) => f.genre === g).length;
  const pays = c.donnees.lieux.pays.flatMap((l) => l.pays.split(', ')).length;
  const chaines = c.donnees.diffuseurs.length;
  const affiches = [
    { image: 'ama-affiche', ancre: 'ar-mor-atav', titre: 'Ar mor atav', genre: 'Fiction · 34 min', note: 'Douarnenez 2017 · Celtic Media Festival 2018' },
    { image: 'mzg-affiche', ancre: 'me-zo-ganet', titre: 'Me ’zo ganet e kreiz ar mor', genre: 'Documentaire · 52 min', note: 'Douarnenez 2021' },
    { image: 'avel-affiche', ancre: 'avel-en-o-blev', titre: 'Avel en o blev', genre: 'Documentaire · 52 min', note: 'France 3 Bretagne, Tébéo' },
  ];
  return html`
<section class="hero" id="debut" data-gouttiere="#0F1314">
  ${c.media({ nom: 'ouverture', alt: c.s('accueil.hero.alt') , cadrage: '42% 45%', cadrageMobile: '45% 45%', priorite: true, classe: 'hero-media', sizes: '100vw' })}
  <div class="hero-lumiere" data-effet="exposition" data-souris data-grille="manipuler" aria-hidden="true"><span class="hero-ombre"></span><span class="hero-chaud"></span><span class="halo" data-iris-centre="disque"></span></div>
  <div class="poussiere" data-effet="poussiere" data-audit-ignorer aria-hidden="true">${Array.from({ length: 16 }, (_, i) => html`<i style="--x:${(i * 6.1 + 2).toFixed(1)}%;--y:${(i * 37) % 90}%;--t:${(i % 3) + 2}px;--d:${9 + (i % 5) * 2.2}s;--r:${(-i * 1.3).toFixed(1)}s;--dx:${10 + (i % 4) * 6}px"></i>`)}</div>
  <button type="button" class="hero-poignee" aria-label="${c.s('accueil.hero.poignee')}"><span></span></button>
  <div class="hero-jeu hero-suite">
    <p class="hero-jeu-aide"><span class="aide-souris">${c.t('accueil.hero.jeu')}</span><span class="aide-doigt">${c.t('accueil.hero.jeuTactile')}</span></p>
    <button type="button" class="bouton bouton--contour hero-tout" aria-pressed="false" data-texte-oui="${c.s('accueil.hero.eteindre')}" data-texte-non="${c.s('accueil.hero.toutEclairer')}">${c.t('accueil.hero.toutEclairer')}</button>
  </div>
  <div class="hero-texte">
    <p class="sur hero-sur masque-ecran-tres-bas">${c.t('accueil.hero.sur')}</p>
    <h1 class="hero-titre"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre2')} <em>${c.t('accueil.hero.titreMot')}</em></span></span></h1>
    <p class="breton hero-br hero-suite" lang="br">${c.t('accueil.hero.br')}</p>
    <p class="hero-p hero-suite masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions hero-suite">
      ${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('films', { classe: 'lien-fleche', texte: c.t('accueil.hero.voir') })}
    </p>
    <p class="hero-info hero-suite" data-info-cle>${c.t('accueil.hero.info')}</p>
  </div>
</section>

<section class="manifeste theme-papier" id="manifeste">
  <div class="conteneur manifeste-grille">
    <div>
      <p class="sur" data-anime>${c.t('accueil.manifeste.sur')}</p>
      <h2 class="manifeste-titre" data-anime="lignes">${c.t('accueil.manifeste.titre')}</h2>
      <p class="manifeste-p" data-anime>${c.t('accueil.manifeste.texte')}</p>
      <p class="manifeste-signe" data-anime><span>${c.t('accueil.manifeste.signature')}</span> ${c.lien('metier', { classe: 'lien-fleche', texte: c.t('accueil.manifeste.lien') })}</p>
    </div>
    <figure class="manifeste-figure">
      ${viseur(c, c.media({ nom: 'kgb-entretien', alt: c.s('accueil.manifeste.alt'), cadrage: '40% 50%', classe: 'manifeste-media', sizes: '(max-width: 760px) 90vw, 36vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' }), 'manifeste-viseur')}
      <figcaption class="manifeste-legende">${c.t('accueil.manifeste.legende')}</figcaption>
    </figure>
  </div>
</section>

<section class="plein" id="war-wel" data-fx="plein-ecran" data-fx-depart="inset(9% 12% 9% 12% round 4px)" style="--fx-longueur: 135svh">
  <div data-collant>
    ${c.media({ nom: 'pins', alt: c.s('accueil.plein.alt'), cadrage: '50% 50%', sizes: '100vw', classe: 'plein-media' })}
    <p class="plein-mots" aria-hidden="true"><span data-fx-ecarte="g">${c.t('accueil.plein.g')}</span><span data-fx-ecarte="d">${c.t('accueil.plein.d')}</span></p>
    <p class="plein-legende" data-fx-apres>${c.t('accueil.plein.legende')}</p>
  </div>
</section>

<section class="selection" id="selection">
  <div class="conteneur selection-tete">
    <div>
      <p class="sur" lang="br" data-anime>${c.t('accueil.selection.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.selection.titre')}</h2>
    </div>
    <div>
      <p data-anime>${c.t('accueil.selection.texte')}</p>
      <p data-anime>${c.lien('films', { classe: 'lien-fleche', texte: c.t('accueil.selection.tout') })}</p>
    </div>
  </div>
  <div class="travelling" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.selection.region')}">
    <ol class="travelling-piste" data-effet="travelling">
      ${SELECTION.map((f) => html`<li class="film-carte">
        ${c.lien('films', { ancre: 'f-' + slug(f.titre), params: 'fiche=' + slug(f.titre), classe: 'film-lien', texte: html`${c.media({ nom: f.image, alt: f.titre, cadrage: f.cadrage, classe: 'film-media', sizes: '(max-width: 760px) 78vw, 30vw' })}<span class="film-voile" aria-hidden="true"></span>
        <span class="film-texte"><span class="film-genre">${f.genre}</span><span class="film-titre">${f.titre}</span><span class="film-real">${f.real} · ${f.diff}</span></span>` })}
      </li>`)}
    </ol>
  </div>
  <p class="conteneur travelling-aide" aria-hidden="true">${c.t('accueil.selection.aide')}</p>
</section>

<section class="chiffres theme-papier" id="chiffres">
  <div class="conteneur">
    <div class="chiffres-tete">
      <p class="sur" data-anime>${c.t('accueil.chiffres.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.chiffres.titre')}</h2>
    </div>
    <ul class="chiffres-liste" data-anime="cascade">
      <li><strong class="chiffre" data-compteur="${nb('documentaire')}">${nb('documentaire')}</strong><span>${c.t('accueil.chiffres.docs')}</span></li>
      <li><strong class="chiffre" data-compteur="${nb('fiction')}">${nb('fiction')}</strong><span>${c.t('accueil.chiffres.fictions')}</span></li>
      <li><strong class="chiffre" data-compteur="${chaines}">${chaines}</strong><span>${c.t('accueil.chiffres.chaines')}</span></li>
      <li><strong class="chiffre" data-compteur="${pays}">${pays}</strong><span>${c.t('accueil.chiffres.pays')}</span></li>
    </ul>
    <p class="chiffres-aide">${c.t('accueil.chiffres.aide')}</p>
  </div>
  <div class="ruban-section" data-visuel>
    <div class="ruban" id="ruban-chaines" data-boucle-css data-ruban>
      <p><span>${c.donnees.diffuseurs.join(' · ')} · </span><span aria-hidden="true">${c.donnees.diffuseurs.join(' · ')} · </span></p>
    </div>
    <button type="button" class="ruban-pause" data-pause-pour="ruban-chaines" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

<section class="terrain" id="terrain">
  <div class="conteneur terrain-grille">
    <div class="terrain-gauche">
      <div class="terrain-texte">
        <p class="sur" data-anime>${c.t('accueil.terrain.sur')}</p>
        <h2 data-anime="lignes">${c.t('accueil.terrain.titre')}</h2>
        <p data-anime>${c.t('accueil.terrain.texte')}</p>
      </div>
      <ul class="mur">
        ${TERRAIN.map((t, i) => html`<li class="mur-item mur-item--${i + 1}">
          ${viseur(c, c.media({ nom: t.image, alt: t.alt, cadrage: t.cadrage, classe: 'mur-media', sizes: '(max-width: 760px) 45vw, 18vw', attrs: 'data-fx="vitesse" data-fx-force="2"' }))}
          <p class="mur-legende">${t.legende}</p>
        </li>`)}
      </ul>
    </div>
    <div class="carte" data-effet="carte">
      <h3 class="carte-titre">${c.t('accueil.terrain.carte')}</h3>
      <div class="carte-fond">
        <img class="carte-monde" src="/assets/images/carte-monde.svg" alt="" width="1000" height="367" loading="lazy" decoding="async">
        <ul class="carte-points" aria-hidden="true">
          ${c.donnees.lieux.points.map((p, i) => html`<li class="carte-point${p.lon > -10 ? ' carte-point--gauche' : ''}" data-point="${i}" style="--x:${((p.lon + 180) / 360 * 100).toFixed(2)}%;--y:${((76 - p.lat) / 132 * 100).toFixed(2)}%">
            <span class="carte-pastille"></span>
            <span class="carte-etiquette"><strong>${p.pays}</strong> ${p.lieu}<em>${p.film}</em></span>
          </li>`)}
        </ul>
      </div>
      <ul class="carte-lieux">
        ${c.donnees.lieux.points.map((p, i) => html`<li><button type="button" class="carte-lieu" data-lieu="${i}" aria-pressed="false"><strong>${p.pays}</strong> <span>${p.lieu}</span></button></li>`)}
      </ul>
      <p class="carte-aide">${c.t('accueil.terrain.carteAide')}</p>
    </div>
  </div>
</section>

<section class="cadre-jeu" id="cadre">
  <div class="conteneur cadre-grille">
    <div class="cadre-tete">
      <p class="sur" data-anime>${c.t('accueil.cadre.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.cadre.titre')}</h2>
      <p data-anime>${c.t('accueil.cadre.texte')}</p>
      <div class="cadre-formats" role="group" aria-label="${c.s('accueil.cadre.formats')}">
        ${[['1.37', 'f137'], ['1.66', 'f166'], ['1.78', 'f178'], ['2.39', 'f239']].map(([r, k], i) => html`<button type="button" class="cadre-format" data-ratio="${r}" aria-pressed="${i === 0 ? 'true' : 'false'}"><strong>${r.replace('.', ',')}</strong><span>${c.t('accueil.cadre.' + k)}</span></button>`)}
      </div>
      <p class="cadre-aide">${c.t('accueil.cadre.aide')}</p>
    </div>
    <div class="cadre-scene" data-cadre data-effet="cadre" data-grille="manipuler">
      ${c.media({ nom: 'veillee', alt: c.s('accueil.cadre.alt'), cadrage: '55% 50%', classe: 'cadre-media', sizes: '(max-width: 1100px) 100vw, 860px' })}
      <span class="cadre-coins" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <p class="cadre-ratio" aria-hidden="true">1,37</p>
    </div>
  </div>
</section>

<section class="sevin theme-papier" id="realisation">
  <div class="conteneur">
    <div class="sevin-grille">
    <div class="sevin-tete">
      <p class="sur" lang="br" data-anime>${c.t('accueil.realisation.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.realisation.titre')}</h2>
      <p data-anime>${c.t('accueil.realisation.texte')}</p>
      <p data-anime>${c.lien('realisation', { classe: 'lien-fleche', texte: c.t('accueil.realisation.lien') })}</p>
    </div>
    <ul class="affiches" data-anime="cascade">
      ${affiches.map((a) => html`<li class="affiche">${c.lien('realisation', { ancre: a.ancre, classe: 'affiche-lien', texte: html`${c.media({ nom: a.image, alt: c.s('realisation.' + (a.ancre === 'ar-mor-atav' ? 'ama' : a.ancre === 'me-zo-ganet' ? 'mzg' : 'avel') + '.titre'), cadrage: '50% 50%', classe: 'affiche-media', sizes: '(max-width: 760px) 70vw, 26vw' })}
        <span class="affiche-titre">${a.titre}</span><span class="affiche-genre">${a.genre}</span><span class="affiche-note">${a.note}</span>` })}</li>`)}
    </ul>
    </div>
    <div class="presse-court">
      <p class="sur" lang="br">${c.t('accueil.presse.sur')}</p>
      <ul class="presse-liste" data-anime="cascade">
        <li><strong>France 3 Bretagne</strong> ${c.t('accueil.presse.bali')}</li>
        <li><strong>Films en Bretagne</strong> ${c.t('accueil.presse.fbe')}</li>
      </ul>
      <p>${c.lien('metier', { ancre: 'presse', classe: 'lien-fleche', texte: c.t('accueil.presse.lien') })}</p>
    </div>
  </div>
</section>

${fin(c)}
`;
};
