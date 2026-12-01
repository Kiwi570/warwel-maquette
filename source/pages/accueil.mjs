/* Accueil : « La lumière ». Ouverture qui s'expose sous un halo, manifeste, plein écran « Lakaat war wel »,
   sélection de six films en travelling, chiffres et diffuseurs, mur des tournages, projecteur à déplacer,
   ses propres films, appel final. Chaque section a au moins un effet au défilement. */
import { html } from '../../outils/gabarit.mjs';
import { viseur, fin, slug } from '../gabarits/blocs.mjs';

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
  { image: 'plantes-japon', legende: 'Japon · Secrets de plantes', alt: 'La caméra parmi les feuilles de lotus, au Japon', cadrage: '50% 40%' },
  { image: 'kgb-entretien', legende: 'Entretien · Le Dissident du KGB', alt: 'Un entretien filmé dans un intérieur, l’image sur le moniteur', cadrage: '45% 50%' },
  { image: 'plantes-pilier', legende: 'Secrets de plantes', alt: 'Une caméra sur grue devant un pilier de pierre sculpté', cadrage: '55% 45%' },
  { image: 'afghanistan-kaboul', legende: 'Kaboul · Afghanistan, l’héritage des French Doctors', alt: 'L’équipe filme sur une terrasse face aux collines de Kaboul', cadrage: '50% 55%' },
];

export default (c) => {
  const films = c.donnees.films;
  const nb = (g) => films.filter((f) => f.genre === g).length;
  const pays = c.donnees.lieux.flatMap((l) => l.pays.split(', ')).length;
  const chaines = c.donnees.diffuseurs.length;
  const affiches = [
    { image: 'ama-affiche', ancre: 'ar-mor-atav', titre: 'Ar mor atav', genre: 'Fiction · 34 min', note: 'Douarnenez 2017 · Celtic Media Festival 2018' },
    { image: 'mzg-affiche', ancre: 'me-zo-ganet', titre: 'Me ’zo ganet e kreiz ar mor', genre: 'Documentaire · 52 min', note: 'Douarnenez 2021' },
    { image: 'avel-affiche', ancre: 'avel-en-o-blev', titre: 'Avel en o blev', genre: 'Documentaire · 52 min', note: 'France 3 Bretagne, Tébéo' },
  ];
  return html`
<section class="hero" id="debut" data-gouttiere="#0F1314">
  ${c.media({ nom: 'ouverture', alt: c.s('accueil.hero.alt') , cadrage: '42% 45%', cadrageMobile: '45% 45%', priorite: true, classe: 'hero-media', sizes: '100vw' })}
  <div class="hero-lumiere" data-effet="exposition" data-souris aria-hidden="true"><span class="hero-ombre"></span><span class="halo" data-iris-centre="disque"></span></div>
  <div class="poussiere" data-effet="poussiere" data-audit-ignorer aria-hidden="true">${Array.from({ length: 16 }, (_, i) => html`<i style="--x:${(i * 6.1 + 2).toFixed(1)}%;--y:${(i * 37) % 90}%;--t:${(i % 3) + 2}px;--d:${9 + (i % 5) * 2.2}s;--r:${(-i * 1.3).toFixed(1)}s;--dx:${10 + (i % 4) * 6}px"></i>`)}</div>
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
    ${viseur(c, c.media({ nom: 'camera-35', alt: c.s('metier.formats.alt'), cadrage: '40% 45%', classe: 'manifeste-media', sizes: '(max-width: 760px) 90vw, 32vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' }), 'manifeste-viseur')}
  </div>
</section>

<section class="plein" id="war-wel" data-fx="plein-ecran" data-fx-depart="inset(18% 22% 18% 22% round 4px)" style="--fx-longueur: 170svh">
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
        ${c.lien('films', { ancre: 'f-' + slug(f.titre), classe: 'film-lien', texte: html`${c.media({ nom: f.image, alt: f.titre, cadrage: f.cadrage, classe: 'film-media', sizes: '(max-width: 760px) 78vw, 30vw' })}<span class="film-voile" aria-hidden="true"></span>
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
    <div class="terrain-texte">
      <p class="sur" data-anime>${c.t('accueil.terrain.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.terrain.titre')}</h2>
      <p data-anime>${c.t('accueil.terrain.texte')}</p>
      <h3 class="terrain-sous" data-anime>${c.t('accueil.terrain.lieux')}</h3>
      <ul class="lieux" data-anime="cascade">${c.donnees.lieux.map((l) => html`<li><strong>${l.pays}</strong>${l.lieu ? html` <span>${l.lieu}</span>` : ''}</li>`)}</ul>
    </div>
    <ul class="mur">
      ${TERRAIN.map((t, i) => html`<li class="mur-item mur-item--${i + 1}">
        ${viseur(c, c.media({ nom: t.image, alt: t.alt, cadrage: t.cadrage, classe: 'mur-media', sizes: '(max-width: 760px) 45vw, 18vw', attrs: 'data-fx="vitesse" data-fx-force="2"' }))}
        <p class="mur-legende">${t.legende}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="projecteur" id="reeclairer">
  <div class="conteneur projecteur-tete">
    <div>
      <p class="sur" data-anime>${c.t('accueil.projecteur.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.projecteur.titre')}</h2>
    </div>
    <p data-anime>${c.t('accueil.projecteur.texte')}</p>
  </div>
  <div class="conteneur">
    <div class="scene" data-scene-projecteur data-effet="projecteur" data-souris data-grille="manipuler">
      ${c.media({ nom: 'veillee', alt: c.s('accueil.projecteur.alt'), cadrage: '55% 50%', classe: 'scene-media', sizes: '(max-width: 760px) 100vw, 1240px' })}
      <div class="scene-nuit" aria-hidden="true"></div>
      <button type="button" class="scene-poignee" aria-label="${c.s('accueil.projecteur.poignee')}"><span></span></button>
    </div>
    <p class="scene-pied"><span class="scene-aide scene-aide--souris">${c.t('accueil.projecteur.aide')}</span><span class="scene-aide scene-aide--doigt">${c.t('accueil.projecteur.aideTactile')}</span>
      <button type="button" class="bouton bouton--contour scene-tout" aria-pressed="false" data-texte-oui="${c.s('accueil.projecteur.eteindre')}" data-texte-non="${c.s('accueil.projecteur.toutEclairer')}">${c.t('accueil.projecteur.toutEclairer')}</button></p>
  </div>
</section>

<section class="sevin theme-papier" id="realisation">
  <div class="conteneur">
    <div class="sevin-tete">
      <div>
        <p class="sur" lang="br" data-anime>${c.t('accueil.realisation.sur')}</p>
        <h2 data-anime="lignes">${c.t('accueil.realisation.titre')}</h2>
      </div>
      <div>
        <p data-anime>${c.t('accueil.realisation.texte')}</p>
        <p data-anime>${c.lien('realisation', { classe: 'lien-fleche', texte: c.t('accueil.realisation.lien') })}</p>
      </div>
    </div>
    <ul class="affiches" data-anime="cascade">
      ${affiches.map((a) => html`<li class="affiche">${c.lien('realisation', { ancre: a.ancre, classe: 'affiche-lien', texte: html`${c.media({ nom: a.image, alt: c.s('realisation.' + (a.ancre === 'ar-mor-atav' ? 'ama' : a.ancre === 'me-zo-ganet' ? 'mzg' : 'avel') + '.titre'), cadrage: '50% 50%', classe: 'affiche-media', sizes: '(max-width: 760px) 70vw, 26vw' })}
        <span class="affiche-titre">${a.titre}</span><span class="affiche-genre">${a.genre}</span><span class="affiche-note">${a.note}</span>` })}</li>`)}
    </ul>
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
