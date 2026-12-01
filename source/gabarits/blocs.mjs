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

/* ——— Fiches films : données, lecteur d'extrait chargé au clic, fenêtre commune. ——— */
const vimeo = (u) => (u.match(/vimeo\.com\/(\d+)(?:$|[/?#])/) || [])[1];
const youtube = (u) => (u.match(/(?:v=|youtu\.be\/)([\w-]{11})/) || [])[1];
/* Adresse du lecteur intégré (Vimeo sans suivi, YouTube sans cookie), ou rien si la vidéo ne s'intègre pas (Vimeo à la demande). */
export function lecteur(url) {
  if (!url) return null;
  const v = vimeo(url);
  if (v) return { src: `https://player.vimeo.com/video/${v}?dnt=1&autoplay=1&title=0&byline=0&portrait=0`, source: 'Vimeo' };
  const y = youtube(url);
  if (y) return { src: `https://www.youtube-nocookie.com/embed/${y}?autoplay=1&rel=0`, source: 'YouTube' };
  return null;
}
const sourceDe = (url) => (/vimeo/.test(url) ? 'Vimeo' : /youtu/.test(url) ? 'YouTube' : 'le site du diffuseur');

/* Image d'une fiche : la plus grande variante jusqu'à 1280 px. */
function imageFiche(c, nom) {
  const im = nom && c.donnees.images && c.donnees.images[nom];
  if (!im || !im.largeurs || !im.largeurs.length) return null;
  const l = [...im.largeurs].filter((x) => x <= 1280).pop() || im.largeurs[0];
  return { src: `/assets/images/${nom}-${l}.webp`, alt: im.alt || '' };
}

/* Fiche d'un film de la filmographie (ou d'un film ajouté à la main). */
export function fiche(c, f) {
  const l = lecteur(f.video);
  return {
    cle: slug(f.titre), titre: f.titre, genre: [f.genre ? c.s('films.' + f.genre) : f.genreTexte, f.annee].filter(Boolean).join(' · '),
    real: f.realisation || '', diffusion: f.diffusion || '', role: f.role || '', duree: f.duree && f.duree !== '—' ? f.duree : '',
    synopsis: f.synopsis || f.note || '', image: imageFiche(c, f.imageFiche || f.image),
    lecteur: l, lien: f.video || null, source: f.video ? sourceDe(f.video) : '',
  };
}

/* Données des fiches de la page (JSON en ligne, lu par site.js) et fenêtre commune. */
export const fiches = (c, liste) => html`<script type="application/json" id="fiches-films">${brut(JSON.stringify(Object.fromEntries(liste.map((x) => [x.cle, x]))).replace(/</g, '\\u003c'))}</script>
<dialog class="fiche" data-fiche-fenetre data-recouvrement aria-labelledby="fiche-titre" data-lire="${c.s('fiche.lire')}" data-lire-aide="${c.s('fiche.lireAide')}" data-sans-extrait="${c.s('fiche.sansExtrait')}" data-ailleurs="${c.s('fiche.ailleurs')}">
  <div class="fiche-corps">
    <div class="fiche-ecran"><button type="button" class="fiche-lire" hidden><span class="fiche-lire-rond" aria-hidden="true"></span><span class="fiche-lire-texte">${c.t('fiche.lire')}</span></button><p class="fiche-lire-aide"></p></div>
    <div class="fiche-texte">
      <p class="sur fiche-genre"></p>
      <h2 id="fiche-titre" class="fiche-titre"></h2>
      <p class="fiche-synopsis"></p>
      <dl class="fiche-infos">
        <dt>${c.t('fiche.real')}</dt><dd data-champ="real"></dd>
        <dt>${c.t('fiche.diffusion')}</dt><dd data-champ="diffusion"></dd>
        <dt>${c.t('fiche.role')}</dt><dd data-champ="role"></dd>
        <dt>${c.t('fiche.duree')}</dt><dd data-champ="duree"></dd>
      </dl>
      <p class="fiche-pied"><a class="lien-fleche fiche-ailleurs" target="_blank" rel="noopener" hidden></a></p>
    </div>
    <button type="button" class="fiche-fermer" data-fiche-fermer aria-label="${c.s('fiche.fermer')}"><span aria-hidden="true">×</span></button>
  </div>
</dialog>`;
