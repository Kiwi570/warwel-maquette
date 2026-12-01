/* Contact · Skrivañ din : le faisceau qui s'allume, coordonnées, formulaire simulé prérempli par l'adresse (?type=documentaire). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/g-faisceau-1280.webp' };

export default (c) => html`
<section class="tete-contact" id="debut" data-gouttiere="#0F1314">
  ${c.media({ nom: 'grok/g-faisceau', alt: '', cadrage: '66% 41%', priorite: true, classe: 'tete-contact-media', sizes: '100vw' })}
  <span class="tete-contact-nuit" data-effet="allumage" aria-hidden="true"></span>
  <span class="lampe" data-iris-centre="disque" aria-hidden="true"></span>
  <div class="conteneur tete-contact-texte">
    <p class="sur" lang="br">${c.t('contact.sur')}</p>
    <h1 class="tete-contact-titre"><span class="ligne-masque"><span class="tete-ligne">${c.t('contact.titre')}</span></span></h1>
    <p class="tete-p masque-ecran-tres-bas">${c.t('contact.texte')}</p>
    <p class="tete-actions"><a class="bouton" href="#formulaire" data-action-principale>${c.t('contact.form.titre')}</a><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    <p class="tete-info" data-info-cle>${c.t('contact.info')}</p>
  </div>
</section>

<section class="contact theme-papier" id="formulaire">
  <div class="conteneur contact-grille">
    <aside class="contact-aside">
      <h2 data-anime="lignes">${c.t('contact.form.titre')}</h2>
      <dl class="coordonnees" data-anime>
        <dt>${c.t('contact.tel')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd>
        <dt>${c.t('contact.email')}</dt><dd><a class="email" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd>
        <dt>${c.t('contact.ou')}</dt><dd>${c.t('commun.villes')}</dd>
      </dl>
      ${c.media({ nom: 'lann-vraz-tournage', alt: 'Tournage parmi les tables à huîtres, en cirés jaunes', cadrage: '55% 50%', classe: 'contact-media', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-fx="zoom"' })}
    </aside>
    <form data-formulaire class="formulaire" action="#" novalidate data-anime>
      <div class="champ-ligne">
        <div class="champ"><label for="f-nom">${c.t('contact.form.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-email">${c.t('contact.form.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champ"><label for="f-tel">${c.t('contact.form.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      <fieldset class="champ choix">
        <legend>${c.t('contact.form.type')}</legend>
        ${['doc', 'fiction', 'corporate', 'captation', 'autre'].map((k, i) => html`<label class="pastille"><input type="radio" name="type" value="${k}"${i === 0 ? html` checked` : ''}><span>${c.t('contact.form.' + k)}</span></label>`)}
      </fieldset>
      <div class="champ-ligne">
        <div class="champ"><label for="f-dates">${c.t('contact.form.dates')}</label><input id="f-dates" name="dates"></div>
        <div class="champ"><label for="f-lieu">${c.t('contact.form.lieu')}</label><input id="f-lieu" name="lieu"></div>
      </div>
      <div class="champ"><label for="f-langue">${c.t('contact.form.langue')}</label>
        <select id="f-langue" name="langue">${['fr', 'br', 'en', 'plusieurs'].map((k) => html`<option value="${k}">${c.t('contact.form.' + k)}</option>`)}</select></div>
      <div class="champ"><label for="f-message">${c.t('contact.form.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.t('contact.form.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.form.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
