/* Réalisation · Seviñ : ouverture scindée (les grands fonds de Me 'zo ganet), Ar mor atav, Me 'zo ganet,
   Avel en o blev et coréalisations, projets en écriture, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { fin, video, viseur, fiche, fiches, slug } from '../gabarits/blocs.mjs';

export const page = { cle: 'realisation', fichier: 'realisation', imagePartage: 'mzg-abysses-1280.webp' };

export default (c) => {
  const R = c.donnees.repere;
  return html`
<section class="tete-real" id="debut">
  <div class="tete-real-texte">
    <p class="sur" lang="br">${c.t('realisation.sur')}</p>
    <h1 class="tete-real-titre"><span class="ligne-masque"><span class="tete-ligne">${c.t('realisation.titre')}</span></span></h1>
    <p class="tete-p masque-ecran-tres-bas">${c.t('realisation.texte')}</p>
    <p class="tete-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('realisation.action'), attrs: 'data-action-principale' })}</p>
    <p class="tete-info" data-info-cle>${c.t('realisation.info')}</p>
    <ul class="tete-sommaire masque-ecran-bas">
      <li><a href="#ar-mor-atav">${c.t('realisation.ama.titre')}</a></li>
      <li><a href="#me-zo-ganet">${c.t('realisation.mzg.titre')}</a></li>
      <li><a href="#avel-en-o-blev">${c.t('realisation.avel.titre')}</a></li>
      <li><a href="#ecriture">${c.t('realisation.ecriture.sur')}</a></li>
    </ul>
  </div>
  <div class="tete-real-image" data-iris-centre>
    ${c.media({ nom: 'mzg-abysses', alt: 'Une méduse lumineuse dans le noir des grands fonds', cadrage: '57% 45%', priorite: true, classe: 'tete-real-media', sizes: '(max-width: 760px) 100vw, 50vw' })}
    <span class="tete-ombre" data-effet="exposition-page" aria-hidden="true"></span>
  </div>
</section>

<section class="film theme-papier" id="ar-mor-atav">
  <div class="conteneur film-grille">
    <div class="film-affiche">${c.media({ nom: 'ama-affiche', alt: 'Affiche d’Ar mor atav', classe: 'affiche-media', sizes: '(max-width: 760px) 70vw, 28vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}</div>
    <div class="film-texte">
      <p class="sur">${c.t('realisation.ama.genre')}</p>
      <h2 lang="br" data-anime="lignes">${c.t('realisation.ama.titre')}</h2>
      <p data-anime>${c.t('realisation.ama.texte')}</p>
      <p class="film-credits" data-anime>${c.t('realisation.ama.credits')}</p>
      <p class="film-credits" data-anime>${c.t('realisation.ama.langues')}</p>
      <h3 class="film-sous" data-anime>${c.t('realisation.ama.festivals')}</h3>
      <ul class="festivals" data-anime="cascade">${R.festivals_ama.map((f) => html`<li>${f}</li>`)}</ul>
      <p data-anime><button type="button" class="lien-video" data-fiche="ar-mor-atav">${c.t('realisation.ama.teaser')}</button></p>
    </div>
  </div>
  <ul class="conteneur photos-film" data-anime="cascade">
    <li>${c.media({ nom: 'ama-tifenn', alt: 'Ar mor atav : Tifenn et Hermann, en blouses blanches', classe: 'photo-film', sizes: '(max-width: 760px) 90vw, 30vw' })}</li>
    <li>${c.media({ nom: 'ama-camion', alt: 'Ar mor atav : un camion et une fumée noire, l’équipe à distance', classe: 'photo-film', sizes: '(max-width: 760px) 90vw, 30vw' })}</li>
    <li>${c.media({ nom: 'ama-tony', alt: 'Ar mor atav : un comédien en chemise dans un bureau', classe: 'photo-film', sizes: '(max-width: 760px) 90vw, 30vw' })}</li>
  </ul>
</section>

<section class="film film--nuit" id="me-zo-ganet">
  <div class="conteneur film-grille film-grille--inverse">
    <div class="film-texte">
      <p class="sur">${c.t('realisation.mzg.genre')}</p>
      <h2 lang="br" data-anime="lignes">${c.t('realisation.mzg.titre')}</h2>
      <p data-anime>${c.t('realisation.mzg.texte')}</p>
      <p class="film-credits" data-anime>${c.t('realisation.mzg.credits')}</p>
      <p class="film-credits" data-anime>${c.t('realisation.mzg.lieux')}</p>
      <ul class="festivals" data-anime="cascade">${R.festivals_mzg.map((f) => html`<li>${f}</li>`)}</ul>
      <p data-anime><button type="button" class="lien-video" data-fiche="me-zo-ganet-e-kreiz-ar-mor">${c.t('realisation.mzg.voir')}</button></p>
    </div>
    ${viseur(c, c.media({ nom: 'mzg-hydrophones', alt: 'Un anneau bleu lumineux : les tubes des hydrophones vus de l’intérieur', classe: 'film-grande', sizes: '(max-width: 760px) 90vw, 40vw', attrs: 'data-fx="zoom"' }))}
  </div>
  <ul class="conteneur photos-film" data-anime="cascade">
    <li>${c.media({ nom: 'mzg-affiche', alt: 'Affiche de Me ’zo ganet e kreiz ar mor', classe: 'photo-film photo-film--affiche', sizes: '(max-width: 760px) 60vw, 20vw' })}</li>
    <li>${c.media({ nom: 'mzg-krismen', alt: 'Un comédien au casque, visage dans la pénombre', classe: 'photo-film', sizes: '(max-width: 760px) 90vw, 30vw' })}</li>
    <li>${c.media({ nom: 'mzg-entretien', alt: 'Jennifer Qatuwas Brown, souriante, devant la forêt', classe: 'photo-film', sizes: '(max-width: 760px) 90vw, 30vw' })}</li>
  </ul>
</section>

<section class="film theme-papier" id="avel-en-o-blev">
  <div class="conteneur film-grille">
    <div class="film-affiche">${c.media({ nom: 'avel-affiche', alt: 'Affiche d’Avel en o blev', classe: 'affiche-media', sizes: '(max-width: 760px) 70vw, 28vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}</div>
    <div class="film-texte">
      <p class="sur">${c.t('realisation.avel.genre')}</p>
      <h2 lang="br" data-anime="lignes">${c.t('realisation.avel.titre')}</h2>
      <p data-anime>${c.t('realisation.avel.texte')}</p>
      <p class="film-credits" data-anime>${c.t('realisation.avel.credits')}</p>
      <p class="film-credits" data-anime>${c.t('realisation.avel.diffusion')}</p>
      <p data-anime><button type="button" class="lien-video" data-fiche="avel-en-o-blev">${c.t('realisation.avel.voir')}</button></p>
      ${c.media({ nom: 'avel-portraits', alt: 'Avel en o blev : quatre portraits des chanteuses', classe: 'avel-portraits', sizes: '(max-width: 760px) 90vw, 40vw' })}
    </div>
  </div>
  <div class="conteneur coreal">
    <h3 data-anime="lignes">${c.t('realisation.coreal.titre')}</h3>
    <p data-anime>${c.t('realisation.coreal.texte')}</p>
    <ol class="coreal-liste" data-anime="cascade">${R.coreal.map((x) => html`<li><span class="coreal-annee">${x.annee}</span><strong>${x.titre}</strong><span>${x.texte}</span></li>`)}</ol>
  </div>
</section>

<section class="ecriture" id="ecriture">
  <div class="conteneur ecriture-grille">
    <div class="ecriture-image">
      ${c.media({ nom: 'grok/g-ecriture', alt: c.s('realisation.ecriture.alt'), cadrage: '45% 55%', classe: 'ecriture-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    </div>
    <div>
      <p class="sur" lang="br" data-anime>${c.t('realisation.ecriture.sur')}</p>
      <h2 data-anime="lignes">${c.t('realisation.ecriture.titre')}</h2>
      <ul class="projets" data-anime="cascade">
        <li class="projet"><h3>${c.t('realisation.ecriture.amrhein.titre')}</h3><p class="projet-genre">${c.t('realisation.ecriture.amrhein.genre')}</p><p>${c.t('realisation.ecriture.amrhein.texte')}</p></li>
        <li class="projet"><h3 lang="br">${c.t('realisation.ecriture.glas.titre')}</h3><p class="projet-genre">${c.t('realisation.ecriture.glas.genre')}</p><p>${c.t('realisation.ecriture.glas.texte')}</p></li>
      </ul>
      <p class="ecriture-avant" data-anime>${c.t('realisation.ecriture.avant')}</p>
    </div>
  </div>
</section>

${fin(c)}
${fiches(c, [
  fiche(c, { titre: c.s('realisation.ama.titre'), genreTexte: c.s('realisation.ama.genre'), annee: 2016, realisation: 'Emmanuel Roy', diffusion: 'Kalanna · Tébéo · TébéSud · TVR', role: 'Écriture et réalisation (image Fabrice Richard)', duree: '34 min', synopsis: c.s('realisation.ama.texte'), image: 'ama-tifenn', video: 'https://www.youtube.com/watch?v=l_8t8UjDZQE' }),
  fiche(c, { titre: c.s('realisation.mzg.titre'), genreTexte: c.s('realisation.mzg.genre'), realisation: 'Emmanuel Roy', diffusion: 'Tita B · France Télévisions', role: 'Réalisation', duree: '52 min', synopsis: c.s('realisation.mzg.texte'), image: 'mzg-abysses', video: 'https://www.youtube.com/watch?v=suIdHbDqWV0' }),
  fiche(c, { titre: c.s('realisation.avel.titre'), genreTexte: c.s('realisation.avel.genre'), realisation: 'Emmanuel Roy', diffusion: 'Kalanna · France 3 Bretagne · Tébéo · TébéSud · TVR', role: 'Réalisation', duree: '52 min et 4 × 13 min', synopsis: c.s('realisation.avel.texte'), image: 'avel-portraits', video: 'https://www.youtube.com/watch?v=UwMTprM3PLA' }),
])}
`;
};
