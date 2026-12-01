/* Films · Filmoù : grand titre puis bandeau d'images, films à voir, filmographie complète filtrable, clients. */
import { html } from '../../outils/gabarit.mjs';
import { fin, slug, video, fiche, fiches } from '../gabarits/blocs.mjs';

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
const riche = (f) => !!(f.synopsis || f.video || f.image);

export default (c) => {
  const films = [...c.donnees.films].sort((a, b) => (b.annee ?? 0) - (a.annee ?? 0));
  const avoir = films.filter((f) => f.video && f.image);
  const compte = films.length;
  const groupes = [2020, 2010, 2000, 1990, null].map((d) => ({
    d, id: d ? `d-${d}` : 'd-sans-date',
    films: films.filter((f) => (d ? f.annee && Math.floor(f.annee / 10) * 10 === d : !f.annee)),
  })).filter((g) => g.films.length);
  const nb = (n) => c.s(n > 1 ? 'films.nFilms' : 'films.nFilm', { n });
  const ligne = (f) => {
    const k = slug(f.titre);
    const chaine = f.diffusion.split(' · ')[0];
    return html`<li class="ligne-film" id="f-${k}" data-genre="${f.genre}" data-cherche="${[f.titre, f.realisation, f.diffusion, f.annee || '', f.note || ''].join(' ')}">
            <span class="lf-annee">${f.annee || c.s('films.sansAnnee')}</span>
            <span class="lf-titre">${riche(f) ? html`<button type="button" class="lf-fiche" data-fiche="${k}">${f.titre}</button>` : html`<strong>${f.titre}</strong>`}${f.note ? html`<small>${f.note}</small>` : ''}</span>
            <span class="lf-chaine" aria-hidden="true">${chaine}${f.duree && f.duree !== '—' ? ` · ${f.duree}` : ''}</span>
            <span class="lf-details" id="det-${k}">
              <span class="lf-real" data-etiquette="${c.s('films.real')}">${f.realisation}</span>
              <span class="lf-diff" data-etiquette="${c.s('films.diffusion')}">${f.diffusion}</span>
              <span class="lf-role" data-etiquette="${c.s('films.role')}">${f.role || ''}${f.duree && f.duree !== '—' ? html`<small>${f.duree}</small>` : ''}</span>
            </span>
            <span class="lf-video">${f.video ? html`<button type="button" class="lf-lire" data-fiche="${k}" aria-label="${c.s('fiche.lire')} : ${f.titre}"></button>` : ''}</span>
            <button type="button" class="lf-plus" aria-expanded="false" aria-controls="det-${k}" aria-label="${c.s('films.details', { titre: f.titre })}"></button>
          </li>`;
  };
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
        <button type="button" class="avoir-bouton" data-fiche="${slug(f.titre)}">
          <span class="avoir-image">${c.media({ nom: f.image, alt: f.titre, classe: 'avoir-media', sizes: '(max-width: 760px) 90vw, 25vw' })}<span class="avoir-lire" aria-hidden="true"></span></span>
          <span class="avoir-genre">${c.t('films.' + f.genre)}${f.annee ? ` · ${f.annee}` : ''}</span>
          <span class="avoir-titre">${f.titre}</span>
          <span class="avoir-real">${f.realisation} · ${f.diffusion.split(' · ')[0]}</span>
          <span class="avoir-action">${c.t('fiche.lire')}</span>
        </button>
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
    <nav class="sauts" aria-label="${c.s('films.decennies')}" data-sauts>
      ${groupes.map((g) => html`<a class="saut" href="#${g.id}" data-saut="${g.id}">${g.d ?? c.t('films.sansDate')}<span data-saut-n>${g.films.length}</span></a>`)}
    </nav>
    <div class="decennies" data-liste>
      ${groupes.map((g) => html`<div class="decennie" id="${g.id}" role="group" aria-labelledby="${g.id}-t" data-decennie>
        <h3 class="decennie-titre" id="${g.id}-t">${g.d ? html`<span class="decennie-sur">${c.t('films.annees')}</span><span class="decennie-an">${g.d}</span>` : html`<span class="decennie-an decennie-an--mot">${c.t('films.sansDateTitre')}</span>`}<span class="decennie-n" data-decennie-n data-modele="${c.s('films.nFilms')}" data-modele-un="${c.s('films.nFilm')}">${nb(g.films.length)}</span></h3>
        <ol class="liste-films">
          ${g.films.map((f) => ligne(f))}
        </ol>
      </div>`)}
    </div>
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
${fiches(c, films.filter(riche).map((f) => fiche(c, f)))}
`;
};
