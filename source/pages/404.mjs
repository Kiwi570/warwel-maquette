/* Page 404 : « Hors champ », un plateau vide après le tournage. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="tete-404" id="debut">
  ${c.media({ nom: 'grok/g-404', alt: c.s('introuvable.alt'), cadrage: '55% 60%', priorite: true, classe: 'tete-404-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur tete-404-texte">
    <p class="sur">404</p>
    <h1 class="tete-404-titre" data-iris-centre>${c.t('introuvable.titre')}</h1>
    <p>${c.t('introuvable.texte')}</p>
    <p data-info-cle>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
