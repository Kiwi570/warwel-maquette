/* Le métier · Micher : ouverture plein cadre (la caméra seule au crépuscule), profession de foi,
   trois façons de tenir l'image, formats du 35 mm au numérique, parcours, presse et télévision. */
import { html } from '../../outils/gabarit.mjs';
import { fin, viseur } from '../gabarits/blocs.mjs';

export const page = { cle: 'metier', fichier: 'metier', imagePartage: 'metier-lande-1280.webp' };

export default (c) => {
  const R = c.donnees.repere;
  const methode = [
    { cle: 'lumiere', image: 'cd-loge', alt: 'Une loge éclairée par des projecteurs, une comédienne en robe rouge', cadrage: '45% 55%' },
    { cle: 'cadre', image: 'plantes-mur', alt: 'La caméra sur trépied devant un mur de pierres sèches', cadrage: '45% 40%' },
    { cle: 'vite', image: 'lann-vraz-tournage', alt: 'Tournage parmi les tables à huîtres, en cirés jaunes', cadrage: '55% 50%' },
  ];
  return html`
<section class="tete-metier" id="debut" data-gouttiere="#0F1314">
  ${c.media({ nom: 'metier-lande', alt: 'Un opérateur et sa caméra sur trépied, seul sur une grande étendue de sable au crépuscule', cadrage: '47% 46%', priorite: true, classe: 'tete-metier-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  <span class="tete-metier-voile" data-effet="crepuscule" aria-hidden="true"></span>
  <div class="conteneur tete-metier-texte">
    <p class="sur" lang="br">${c.t('metier.sur')}</p>
    <h1 class="tete-metier-titre"><span class="ligne-masque"><span class="tete-ligne">${c.t('metier.titre')}</span></span></h1>
    <p class="tete-p masque-ecran-tres-bas">${c.t('metier.texte')}</p>
    <p class="tete-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('metier.action'), attrs: 'data-action-principale' })}<span class="tete-info" data-info-cle>${c.t('metier.info')}</span></p>
  </div>
</section>

<section class="foi theme-papier" id="foi">
  <div class="conteneur foi-grille">
    <div>
      <h2 data-anime="lignes">${c.t('metier.foi.titre')}</h2>
      <p class="foi-p" data-anime>${c.t('metier.foi.p1')}</p>
      <p class="foi-p" data-anime>${c.t('metier.foi.p2')}</p>
      <p class="foi-p foi-p--fin" data-anime>${c.t('metier.foi.p3')}</p>
    </div>
    ${viseur(c, c.media({ nom: 'lann-vraz-equipe', alt: 'L’équipe et la caméra sur trépied au bord de la mer', cadrage: '50% 45%', classe: 'foi-media', sizes: '(max-width: 760px) 90vw, 34vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' }), 'foi-viseur')}
  </div>
</section>

<section class="methode" id="methode">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('metier.methode.titre')}</h2>
    <ol class="methode-liste">
      ${methode.map((m, i) => html`<li class="methode-item">
        ${viseur(c, c.media({ nom: m.image, alt: m.alt, cadrage: m.cadrage, classe: 'methode-media', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-fx="vitesse" data-fx-force="2"' }))}
        <p class="methode-num" aria-hidden="true">${i + 1}</p>
        <h3>${c.t('metier.methode.' + m.cle)}</h3>
        <p>${c.t('metier.methode.' + m.cle + 'Texte')}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="formats theme-papier" id="formats">
  <div class="conteneur formats-grille">
    <div>
      <h2 data-anime="lignes">${c.t('metier.formats.titre')}</h2>
      <p data-anime>${c.t('metier.formats.texte')}</p>
      ${c.media({ nom: 'camera-35', alt: c.s('metier.formats.alt'), cadrage: '40% 45%', classe: 'formats-media', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-anime="rideau"' })}
    </div>
    <ol class="frise" data-visuel>
      ${R.formats.map((f) => html`<li class="frise-item" style="--ratio:${f.ratio}">
        <span class="frise-cadre" data-effet="formats" aria-hidden="true"><span>${f.ratio.replace('.', ',')}</span></span>
        <span class="frise-texte"><strong>${f.format}</strong> <span class="frise-annee">${f.annee}</span><small>${f.film}</small></span>
      </li>`)}
    </ol>
  </div>
</section>

<section class="parcours" id="parcours">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('metier.parcours.titre')}</h2>
    <div class="parcours-grille">
      <div class="parcours-col" data-anime>
        <h3>${c.t('metier.parcours.formation')}</h3>
        <dl>${R.formation.map((x) => html`<dt>${x.annee}</dt><dd>${x.texte}</dd>`)}</dl>
      </div>
      <div class="parcours-col" data-anime>
        <h3>${c.t('metier.parcours.langues')}</h3>
        <dl>${R.langues.map((x) => html`<dt>${x.langue}</dt><dd>${x.niveau}</dd>`)}</dl>
        ${c.media({ nom: 'kgb-neige', alt: 'Tournage dans la neige, en Russie', cadrage: '50% 50%', classe: 'parcours-media', sizes: '(max-width: 760px) 90vw, 26vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      </div>
      <div class="parcours-col" data-anime>
        <h3>${c.t('metier.parcours.transmettre')}</h3>
        <dl>${R.transmettre.map((x) => html`<dt>${x.annee}</dt><dd>${x.texte}</dd>`)}</dl>
      </div>
    </div>
  </div>
</section>

<section class="presse theme-papier" id="presse">
  <div class="conteneur presse-grille">
    <div>
      <h2 data-anime="lignes">${c.t('metier.presse.titre')}</h2>
      <p data-anime>${c.t('metier.presse.texte')}</p>
      ${c.media({ nom: 'cd-verger', alt: 'Tournage dans un verger : réflecteurs, fumée et une comédienne en armure', cadrage: '45% 55%', classe: 'presse-media', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-fx="zoom"' })}
    </div>
    <ol class="presse-items" data-anime="cascade">
      ${c.donnees.presse.map((p) => html`<li class="presse-item">
        <p class="presse-date">${p.date ? `${p.date} · ` : ''}${p.media}</p>
        <h3>${p.lien ? html`<a href="${p.lien}" target="_blank" rel="noopener">${p.titre}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>` : p.titre}</h3>
        <p>${p.texte}</p>
      </li>`)}
    </ol>
  </div>
</section>

${fin(c)}
`;
};
