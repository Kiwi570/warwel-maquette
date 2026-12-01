/* Films · Filmoù : grand titre puis bandeau d'images, films à voir, filmographie complète filtrable, clients. */
import { html } from '../../outils/gabarit.mjs';
import { fin, slug, video } from '../gabarits/blocs.mjs';

export const page = { cle: 'films', fichier: 'films', imagePartage: 'avdj1-1280.webp' };

const BANDEAU = [
  { nom: 'cd-verger', alt: 'Tournage dans un verger : réflecteurs, fumée et une comédienne en armure', cadrage: '45% 55%' },
  { nom: 'serre', alt: 'Une caméra sur rail devant des nénuphars géants, dans une serre', cadrage: '60% 55%' },
  { nom: 'kgb-entretien', alt: 'Un entretien filmé dans un intérieur, l’image sur le moniteur', cadrage: '45% 50%' },
  { nom: 'afghanistan-kaboul', alt: 'L’équipe filme sur une terrasse face aux collines de Kaboul', cadrage: '50% 55%' },
  { nom: 'cd-loge', alt: 'Une femme en robe rouge dans une loge, entourée de projecteurs', cadrage: '45% 55%' },
  { nom: 'plantes-mur', alt: 'La caméra sur trépied devant un mur de pierres sèches', cadrage: '45% 40%' },
];

const GENRES = ['documentaire', 'fiction', 'corporate', 'captation', 'reportage'];

export default (c) => {
  const films = [...c.donnees.films].sort((a, b) => (b.annee ?? 0) - (a.annee ?? 0));
  const avoir = films.filter((f) => f.video && f.image);
  const compte = films.length;
  return html`
<section class="tete-films" id="debut">
  <div class="conteneur tete-films-texte">
    <p class="sur" lang="br">${c.t('films.sur')}</p>
    <h1 class="tete-films-titre" data-iris-centre><span class="ligne-masque"><span class="tete-ligne">${c.t('films.titre')}</span></span></h1>
    <div class="tete-films-bas">
      <p class="tete-p masque-ecran-tres-bas">${c.t('films.texte')}</p>
      <p class="tete-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('films.action'), attrs: 'data-action-principale' })}<span class="tete-info" data-info-cle>${c.t('films.info', { n: compte })}</span></p>
    </div>
  </div>
  <div class="bandeau" aria-label="${c.s('films.bandeau')}" role="group">
    <ul class="bandeau-piste" data-effet="bandeau">
      ${BANDEAU.map((b) => html`<li>${c.media({ nom: b.nom, alt: b.alt, cadrage: b.cadrage, classe: 'bandeau-media', sizes: '(max-width: 760px) 46vw, 22vw', priorite: true })}</li>`)}
    </ul>
  </div>
</section>

<section class="avoir theme-papier" id="avoir">
  <div class="conteneur">
    <div class="avoir-tete">
      <h2 data-anime="lignes">${c.t('films.avoir')}</h2>
      <p data-anime>${c.t('films.avoirTexte')}</p>
    </div>
    <ul class="avoir-grille" data-anime="cascade">
      ${avoir.map((f) => html`<li class="avoir-carte">
        ${c.media({ nom: f.image, alt: f.titre, classe: 'avoir-media', sizes: '(max-width: 760px) 90vw, 25vw' })}
        <p class="avoir-genre">${c.t('films.' + f.genre)}${f.annee ? ` · ${f.annee}` : ''}</p>
        <h3 class="avoir-titre">${f.titre}</h3>
        <p class="avoir-real">${f.realisation} · ${f.diffusion.split(' · ')[0]}</p>
        ${video(c, f.video)}
      </li>`)}
    </ul>
  </div>
</section>

<section class="index" id="index" data-filmographie>
  <div class="conteneur">
    <div class="index-tete">
      <h2 data-anime="lignes">${c.t('films.index')}</h2>
      <div class="index-outils" data-anime>
        <div class="filtres" role="group" aria-label="${c.s('films.filtres')}">
          <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('films.tous')} <span>${compte}</span></button>
          ${GENRES.map((g) => html`<button type="button" class="filtre" data-filtre="${g}" aria-pressed="false">${c.t('films.' + g)} <span>${films.filter((f) => f.genre === g).length}</span></button>`)}
        </div>
        <label class="recherche"><span class="visuellement-cache">${c.t('films.recherche')}</span><input type="search" data-recherche placeholder="${c.s('films.recherche')}" autocomplete="off"></label>
        <p class="index-compte" role="status" data-compte data-modele="${c.s('films.resultats')}">${c.t('films.resultats', { n: compte })}</p>
      </div>
    </div>
    <ol class="liste-films" data-liste>
      ${films.map((f) => html`<li class="ligne-film" id="f-${slug(f.titre)}" data-genre="${f.genre}" data-cherche="${[f.titre, f.realisation, f.diffusion, f.annee || '', f.note || ''].join(' ')}">
        <span class="lf-annee">${f.annee || c.s('films.sansAnnee')}</span>
        <span class="lf-titre"><strong>${f.titre}</strong>${f.note ? html`<small>${f.note}</small>` : ''}</span>
        <span class="lf-real">${f.realisation}</span>
        <span class="lf-diff">${f.diffusion}</span>
        <span class="lf-role">${f.role || ''}${f.duree && f.duree !== '—' ? html`<small>${f.duree}</small>` : ''}</span>
        <span class="lf-video">${video(c, f.video, null, f.titre)}</span>
      </li>`)}
    </ol>
    <p class="index-aucun" data-aucun hidden>${c.t('films.aucun')}</p>
  </div>
</section>

<section class="clients theme-papier" id="clients">
  <div class="conteneur clients-grille">
    ${c.media({ nom: 'colas-camion', alt: 'Un opérateur caméra à l’épaule devant un camion de chantier', cadrage: '45% 40%', classe: 'clients-media', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${c.t('films.clients')}</h2>
      <p data-anime>${c.t('films.clientsTexte')}</p>
      <ul class="clients-liste" data-anime="cascade">${c.donnees.repere.clients.map((n) => html`<li>${n}</li>`)}</ul>
    </div>
  </div>
</section>

${fin(c)}
`;
};
