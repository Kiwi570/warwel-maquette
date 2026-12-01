/* Composants communs du site d'Emmanuel Roy : coins de viseur, appel final, lien vidéo. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Coins de viseur posés sur une image : ils se resserrent à l'arrivée (effet « viseur » de site.js). */
export const viseur = (c, media, classe = '') => html`<div class="viseur ${classe}">${media}<span class="coins" data-effet="viseur" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>`;

/* Lien vers une vidéo en ligne : toujours dans un nouvel onglet. */
export const video = (c, url, texte, titre) => !url ? '' : titre
  ? html`<a class="lien-video" href="${url}" target="_blank" rel="noopener" aria-label="${c.s('commun.voirFilm')} : ${titre} ${c.s('commun.nouvelOnglet')}"></a>`
  : html`<a class="lien-video" href="${url}" target="_blank" rel="noopener">${texte || c.t('commun.voirFilm')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`;

/* Appel final de chaque page : le faisceau de lumière, « Lakaat war wel ». */
export const fin = (c) => html`<section class="fin" id="fin" data-section>
  ${c.media({ nom: 'grok/g-faisceau', alt: '', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="14"' })}
  <div class="conteneur fin-texte">
    <p class="sur">${c.t('commun.finSur')}</p>
    <h2 class="fin-titre" lang="br" data-anime="lignes">${c.t('commun.finTitre')}</h2>
    <p class="fin-p" data-anime>${c.t('commun.finTexte')}</p>
    <p class="fin-actions" data-anime>
      ${c.lien('contact', { classe: 'bouton', texte: c.t('commun.finBouton'), attrs: 'data-survol="magnetique"' })}
      <span class="fin-tel">${c.t('commun.finAppel')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></span>
    </p>
  </div>
</section>`;

export const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

export { html, brut };
