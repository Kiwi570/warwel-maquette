# Rapport d’audit

Projet : `warwel-maquette` · 30/11/2026 19:50:12 · 17 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/films,/realisation,/metier,/contact,/404

## Résumé

- Statut : **169 échec(s)**
- Passe : `20261130-183252-rapide-cible` · version ?v=1
- Échecs : **169**
- À regarder : **34**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (14), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (2), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (9), souris immobile (6), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `films.html` — fichier introuvable : /assets/partage/films-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `metier.html` — fichier introuvable : /assets/partage/metier-fr.jpg
- **image de partage** — `realisation.html` — fichier introuvable : /assets/partage/realisation-fr.jpg

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(3) > p.hero-actions.hero-suite:nth-of-type(4) > a.bouton:nth-of-type(1) « Parler d’un tournage » _(844×390 normal, 390×844 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.conteneur.tete-404-texte > p:nth-of-type(3) > a.bouton « Revenir à l’accueil » _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(3) > p.hero-info.hero-suite:nth-of-type(5) « Tourne en breton, en français et en anglais » _(844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.tete-404-texte > p:nth-of-type(3) « Revenir à l’accueil » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.tete-contact-texte > p.tete-info:nth-of-type(4) « Basé à Rennes et à Paris » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/metier` — section#debut > div.conteneur.tete-metier-texte > p.tete-actions:nth-of-type(3) > span.tete-info « Formé à l’école Louis-Lumière » _(320×568 sansJs)_

### contraste insuffisant (37)

- **contraste insuffisant** — `/` — section#chiffres > div.conteneur:nth-of-type(1) > p.chiffres-aide « Comptés dans sa filmographie. » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#formulaire > div.conteneur.contact-grille > form.formulaire > p.mention-donnees:nth-of-type(1) « Vos données servent seulement à répondre à votre d » — 1.61:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(1) > p.avoir-real:nth-of-type(2) « Negar Zoka · France 3 Bretagne » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(2) > p.avoir-real:nth-of-type(2) « Brigitte Chevet · France 3 » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(3) > p.avoir-real:nth-of-type(2) « Brigitte Chevet · France 3 Bretagne » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(4) > p.avoir-real:nth-of-type(2) « Jean-Baptiste Lucchini et Nicolas Jallot · RMC Déc » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(5) > p.avoir-real:nth-of-type(2) « François-Xavier Vives · France 5 » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(6) > p.avoir-real:nth-of-type(2) « Soazig Daniellou · Kalanna » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(7) > p.avoir-real:nth-of-type(2) « François-Xavier Vives · ARTE » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille.fx-fini > li.avoir-carte:nth-of-type(8) > p.avoir-real:nth-of-type(2) « Romain Dussaulx · Grand Angle » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(1) > p.avoir-real:nth-of-type(2) « Negar Zoka · France 3 Bretagne » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(2) > p.avoir-real:nth-of-type(2) « Brigitte Chevet · France 3 » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(3) > p.avoir-real:nth-of-type(2) « Brigitte Chevet · France 3 Bretagne » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(4) > p.avoir-real:nth-of-type(2) « Jean-Baptiste Lucchini et Nicolas Jallot · RMC Déc » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(5) > p.avoir-real:nth-of-type(2) « François-Xavier Vives · France 5 » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(6) > p.avoir-real:nth-of-type(2) « Soazig Daniellou · Kalanna » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(7) > p.avoir-real:nth-of-type(2) « François-Xavier Vives · ARTE » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/films` — div.conteneur > ul.avoir-grille > li.avoir-carte:nth-of-type(8) > p.avoir-real:nth-of-type(2) « Romain Dussaulx · Grand Angle » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/metier` — ol.frise > li.frise-item:nth-of-type(1) > span.frise-texte:nth-of-type(2) > small « 1860, sur l’extrême horizon » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/metier` — ol.frise > li.frise-item:nth-of-type(2) > span.frise-texte:nth-of-type(2) > small « Blanche Neige et Dame Trude, Les Égyptiens » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/metier` — ol.frise > li.frise-item:nth-of-type(3) > span.frise-texte:nth-of-type(2) > small « Le Mont perdu, Noli me tangere, Heureux qui comme  » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/metier` — ol.frise > li.frise-item:nth-of-type(4) > span.frise-texte:nth-of-type(2) > small « Au baissant de l’eau » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/metier` — ol.frise > li.frise-item:nth-of-type(5) > span.frise-texte:nth-of-type(2) > small « Traverser » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/metier` — ol.frise > li.frise-item:nth-of-type(6) > span.frise-texte:nth-of-type(2) > small « Distro Gwenn, Lann Vraz (Panasonic AF101) » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/metier` — ol.frise > li.frise-item:nth-of-type(7) > span.frise-texte:nth-of-type(2) > small « Ar mor atav (image Fabrice Richard) » — 1.75:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — section#ar-mor-atav > div.conteneur.film-grille > div.film-texte:nth-of-type(2) > p.film-credits:nth-of-type(3) « Écrit et réalisé par Emmanuel Roy · Image Fabrice  » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — section#ar-mor-atav > div.conteneur.film-grille > div.film-texte:nth-of-type(2) > p.film-credits:nth-of-type(4) « Breton et français, sous-titres français et anglai » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — section#avel-en-o-blev > div.conteneur.film-grille:nth-of-type(1) > div.film-texte:nth-of-type(2) > p.film-credits:nth-of-type(3) « Réalisation Emmanuel Roy · Production Kalanna (Ann » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — section#avel-en-o-blev > div.conteneur.film-grille:nth-of-type(1) > div.film-texte:nth-of-type(2) > p.film-credits:nth-of-type(4) « France 3 Bretagne (Bali Breizh), juin 2016 · Tébéo » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste.fx-fini > li:nth-of-type(1) > span:nth-of-type(2) « Documentaire 52 min, avec Pierre Vidal · Seasons » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste.fx-fini > li:nth-of-type(2) > span:nth-of-type(2) « Documentaire 52 min, avec Frédéric Caule · France  » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste.fx-fini > li:nth-of-type(3) > span:nth-of-type(2) « Documentaire 52 min, avec Jean-Baptiste Béïs · KTO » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste.fx-fini > li:nth-of-type(4) > span:nth-of-type(2) « Clip publicitaire 1 min 30 · Foire de Bâle » — 1.75:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste > li:nth-of-type(1) > span:nth-of-type(2) « Documentaire 52 min, avec Pierre Vidal · Seasons » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste > li:nth-of-type(2) > span:nth-of-type(2) « Documentaire 52 min, avec Frédéric Caule · France  » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste > li:nth-of-type(3) > span:nth-of-type(2) « Documentaire 52 min, avec Jean-Baptiste Béïs · KTO » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/realisation` — div.conteneur.coreal:nth-of-type(2) > ol.coreal-liste > li:nth-of-type(4) > span:nth-of-type(2) « Clip publicitaire 1 min 30 · Foire de Bâle » — 1.75:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_

### zone tactile sous 44 px (48)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(1) > a « Accueil » — 55 × 40 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(2) > a « Films » — 40 × 40 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(3) > a « Réalisation » — 81 × 40 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « Le métier » — 70 × 40 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(5) > a « Contact » — 60 × 40 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « 06 84 52 84 72 » — 107 × 40 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div:nth-of-type(2) > ul > li:nth-of-type(2) > a « roy.emmanuel@kmel.bzh » — 186 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div:nth-of-type(2) > ul > li:nth-of-type(3) > a « Retour en haut » — 109 × 40 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(1) > a « Accueil » — 55 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(2) > a « Films » — 40 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(3) > a « Réalisation » — 81 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(4) > a « Le métier » — 70 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(5) > a « Contact » — 60 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « 06 84 52 84 72 » — 107 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — div:nth-of-type(2) > ul > li:nth-of-type(2) > a « roy.emmanuel@kmel.bzh » — 186 × 40 px _(390×844 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — div:nth-of-type(2) > ul > li:nth-of-type(3) > a « Retour en haut » — 109 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(1) > a « Accueil » — 55 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(2) > a « Films » — 40 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(3) > a « Réalisation » — 81 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(4) > a « Le métier » — 70 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(5) > a « Contact » — 60 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « 06 84 52 84 72 » — 107 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — div:nth-of-type(2) > ul > li:nth-of-type(2) > a « roy.emmanuel@kmel.bzh » — 186 × 40 px _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — div:nth-of-type(2) > ul > li:nth-of-type(3) > a « Retour en haut » — 109 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(1) > a « Accueil » — 55 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(2) > a « Films » — 40 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(3) > a « Réalisation » — 81 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(4) > a « Le métier » — 70 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(5) > a « Contact » — 60 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « 06 84 52 84 72 » — 107 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — div:nth-of-type(2) > ul > li:nth-of-type(2) > a « roy.emmanuel@kmel.bzh » — 186 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/films` — div:nth-of-type(2) > ul > li:nth-of-type(3) > a « Retour en haut » — 109 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — nav > ul > li:nth-of-type(1) > a « Accueil » — 55 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — nav > ul > li:nth-of-type(2) > a « Films » — 40 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — nav > ul > li:nth-of-type(3) > a « Réalisation » — 81 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — nav > ul > li:nth-of-type(4) > a « Le métier » — 70 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — nav > ul > li:nth-of-type(5) > a « Contact » — 60 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « 06 84 52 84 72 » — 107 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — div:nth-of-type(2) > ul > li:nth-of-type(2) > a « roy.emmanuel@kmel.bzh » — 186 × 40 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/metier` — div:nth-of-type(2) > ul > li:nth-of-type(3) > a « Retour en haut » — 109 × 40 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- … et 8 autres (rapport.json)

### photo faible affichée en grand (11)

- **photo faible affichée en grand** — `/` — div.viseur.manifeste-viseur:nth-of-type(2) > figure.media.manifeste-media > picture > img « Un opérateur à l’œilleton d’une caméra 35 mm, en n » — camera-35 (3/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — a.affiche-lien > figure.media.affiche-media > picture > img « Avel en o blev » — avel-affiche (3/5, faible, 58 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/contact` — aside.contact-aside > figure.media.contact-media > picture > img « Tournage parmi les tables à huîtres, en cirés jaun » — lann-vraz-tournage (3/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/metier` — div.viseur.foi-viseur:nth-of-type(2) > figure.media.foi-media > picture > img « L’équipe et la caméra sur trépied au bord de la me » — lann-vraz-equipe (3/5, faible, 50 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/metier` — div.viseur > figure.media.methode-media > picture > img « Tournage parmi les tables à huîtres, en cirés jaun » — lann-vraz-tournage (3/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/metier` — div > figure.media.presse-media > picture > img « Tournage dans un verger : réflecteurs, fumée et un » — cd-verger (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisation` — div.viseur:nth-of-type(2) > figure.media.film-grande > picture > img « Un anneau bleu lumineux : les tubes des hydrophone » — mzg-hydrophones (4/5, faible, 63 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisation` — div.film-affiche:nth-of-type(1) > figure.media.affiche-media > picture > img « Affiche d’Avel en o blev » — avel-affiche (3/5, faible, 73 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisation` — div.viseur:nth-of-type(2) > figure.media.film-grande > picture > img « Un anneau bleu lumineux : les tubes des hydrophone » — mzg-hydrophones (4/5, faible, 40 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/realisation` — div.film-affiche:nth-of-type(1) > figure.media.affiche-media > picture > img « Affiche d’Avel en o blev » — avel-affiche (3/5, faible, 34 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/realisation` — div.film-texte:nth-of-type(2) > figure.media.avel-portraits > picture > img « Avel en o blev : quatre portraits des chanteuses » — avel-portraits (3/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### contraste sur image (3)

- **contraste sur image** — `/` — section#debut > div.hero-texte:nth-of-type(3) > p.sur.hero-sur:nth-of-type(1) « CHEF-OPÉRATEUR DE PRISE DE VUES · RENNES, PARIS » — 1.92:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/` — section#debut > div.hero-texte:nth-of-type(3) > p.sur.hero-sur:nth-of-type(1) « CHEF-OPÉRATEUR DE PRISE DE VUES · RENNES, PARIS » — 1.10:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/metier` — section#debut > div.conteneur.tete-metier-texte > p.sur:nth-of-type(1) « MICHER · LE MÉTIER » — 2.83:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### accessibilité (axe) : color-contrast (5)

- **accessibilité (axe) : color-contrast** — `/` — .chiffres-aide — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/contact` — .mention-donnees — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/films` — .avoir-carte:nth-child(1) > .avoir-real ; .avoir-carte:nth-child(2) > .avoir-real ; .avoir-carte:nth-child(3) > .avoir-real — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/metier` — .frise-item:nth-child(1) > .frise-texte > small ; .frise-item:nth-child(2) > .frise-texte > small ; .frise-item:nth-child(3) > .frise-texte > small — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/realisation` — #ar-mor-atav > .film-grille.conteneur > .film-texte > .film-credits.vu[data-anime=""]:nth-child(4) ; #ar-mor-atav > .film-grille.conteneur > .film-texte > .film-credits.vu[data-anime=""]:nth-child(5) ; #avel-en-o-blev > .film-grille.conteneur > .film-texte > .film-credits.vu[data-anime=""]:nth-child(4) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/contact` — form.formulaire > div.champ-ligne:nth-of-type(3) > div.champ:nth-of-type(1) > label « Dates ou période de tournage (facultatif) » — avec form.formulaire > div.champ-ligne:nth-of-type(3) > div.champ:nth-of-type(2) > label « Lieu de tournage (facultatif) » _(844×390 normal)_
- **textes qui se chevauchent** — `/films` — section#debut > div.conteneur.tete-films-texte:nth-of-type(1) > p.sur « FILMOÙ » — avec div.conteneur.tete-films-texte:nth-of-type(1) > h1.tete-films-titre > span.ligne-masque > span.tete-ligne « Films » _(1366×768 normal)_
- **textes qui se chevauchent** — `/films` — div.conteneur.tete-films-texte:nth-of-type(1) > h1.tete-films-titre > span.ligne-masque > span.tete-ligne « Films » — avec section#debut > div.conteneur.tete-films-texte:nth-of-type(1) > div.tete-films-bas > p.tete-p.masque-ecran-tres-bas:nth-of-type(1) « Documentaires, fictions, films d’entreprise, capta » _(1366×768 normal)_

### texte sous 12 px (16)

- **texte sous 12 px** — `/films` — li#f-amoureux-de-marianne > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-a-vous-de-juger > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-les-rumeurs-de-babel > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-l-ile-de-lumiere-quand-la-france-sauvait-les-boa > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-aviation-l-heritage-de-14-18 > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-un-monde-en-plis-le-code-origami > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-genocide-armenien-le-spectre-de-1915 > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-lann-vraz > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-printemps-sous-surveillance > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-secrets-de-plantes-l-ortie-le-lotus > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-un-danseur-dans-la-maison-de-dieu > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-traverser > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-les-sepulteurs > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-au-baissant-de-l-eau > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-valrhona-a-singular-story > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/films` — li#f-chantelle > span.lf-video:nth-of-type(6) > a.lien-video « ▶ (nouvel onglet) » — 0.0 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### transition : élément visible, caché puis réaffiché (flash) (32)

- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — div.bandeau > ul.bandeau-piste > li _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — ul.bandeau-piste > li > figure.media.bandeau-media _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — figure.media.bandeau-media > picture > img « Tournage dans un verger : réflecteurs, f » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — figure.media.bandeau-media > picture > img « Une caméra sur rail devant des nénuphars » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — figure.media.bandeau-media > picture > img « Un entretien filmé dans un intérieur, l’ » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — figure.media.bandeau-media > picture > img « L’équipe filme sur une terrasse face aux » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — figure.media.bandeau-media > picture > img « Une femme en robe rouge dans une loge, e » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /films` — figure.media.bandeau-media > picture > img « La caméra sur trépied devant un mur de p » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — div.bandeau > ul.bandeau-piste > li _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — ul.bandeau-piste > li > figure.media.bandeau-media _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — figure.media.bandeau-media > picture > img « Tournage dans un verger : réflecteurs, f » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — figure.media.bandeau-media > picture > img « Une caméra sur rail devant des nénuphars » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — figure.media.bandeau-media > picture > img « Un entretien filmé dans un intérieur, l’ » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — figure.media.bandeau-media > picture > img « L’équipe filme sur une terrasse face aux » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — figure.media.bandeau-media > picture > img « Une femme en robe rouge dans une loge, e » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/contact → /films` — figure.media.bandeau-media > picture > img « La caméra sur trépied devant un mur de p » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — div.bandeau > ul.bandeau-piste > li _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — ul.bandeau-piste > li > figure.media.bandeau-media _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — figure.media.bandeau-media > picture > img « Tournage dans un verger : réflecteurs, f » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — figure.media.bandeau-media > picture > img « Une caméra sur rail devant des nénuphars » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — figure.media.bandeau-media > picture > img « Un entretien filmé dans un intérieur, l’ » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — figure.media.bandeau-media > picture > img « L’équipe filme sur une terrasse face aux » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — figure.media.bandeau-media > picture > img « Une femme en robe rouge dans une loge, e » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/metier → /films` — figure.media.bandeau-media > picture > img « La caméra sur trépied devant un mur de p » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — div.bandeau > ul.bandeau-piste > li _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — ul.bandeau-piste > li > figure.media.bandeau-media _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — figure.media.bandeau-media > picture > img « Tournage dans un verger : réflecteurs, f » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — figure.media.bandeau-media > picture > img « Une caméra sur rail devant des nénuphars » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — figure.media.bandeau-media > picture > img « Un entretien filmé dans un intérieur, l’ » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — figure.media.bandeau-media > picture > img « L’équipe filme sur une terrasse face aux » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — figure.media.bandeau-media > picture > img « Une femme en robe rouge dans une loge, e » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/realisation → /films` — figure.media.bandeau-media > picture > img « La caméra sur trépied devant un mur de p » _(1366×768 film)_

### ne tient pas dans l’écran (3)

- **ne tient pas dans l’écran** — `/` — section#war-wel > div > p.plein-mots:nth-of-type(1) « Lakaat war wel » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#war-wel > div > p.plein-mots:nth-of-type(1) « Lakaat war wel » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#war-wel > div > p.plein-mots:nth-of-type(1) « Lakaat war wel » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (24)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte:nth-of-type(3) > p.sur.hero-sur:nth-of-type(1) « CHEF-OPÉRATEUR DE PRISE DE VUES · RENNES, PARIS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#manifeste > div.conteneur.manifeste-grille > div:nth-of-type(1) > p.sur:nth-of-type(1) « MICHER · LE MÉTIER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#selection > div.conteneur.selection-tete:nth-of-type(1) > div:nth-of-type(1) > p.sur « DIBAB FILMOÙ · SÉLECTION » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#terrain > div.conteneur.terrain-grille > div.terrain-texte > p.sur:nth-of-type(1) « AU PIED, PARTOUT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur > div.sevin-tete:nth-of-type(1) > div:nth-of-type(1) > p.sur « SEVIÑ · RÉALISATION » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#realisation > div.conteneur > div.presse-court:nth-of-type(2) > p.sur:nth-of-type(1) « KAZETENNOÙ · TELE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > div.conteneur.fin-texte > p.sur:nth-of-type(1) « METTRE EN VUE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.tete-404-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.tete-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.conteneur.tete-contact-texte > p.sur:nth-of-type(1) « SKRIVAÑ DIN · M’ÉCRIRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#fin > div.conteneur.fin-texte > p.sur:nth-of-type(1) « METTRE EN VUE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/metier` — section#debut > div.conteneur.tete-metier-texte > p.sur:nth-of-type(1) « MICHER · LE MÉTIER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/metier` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/metier` — section#fin > div.conteneur.fin-texte > p.sur:nth-of-type(1) « METTRE EN VUE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#debut > div.tete-real-texte:nth-of-type(1) > p.sur:nth-of-type(1) « SEVIÑ · RÉALISATION » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#ar-mor-atav > div.conteneur.film-grille > div.film-texte:nth-of-type(2) > p.sur:nth-of-type(1) « FICTION · 34 MIN · SCOPE, COULEUR » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#me-zo-ganet > div.conteneur.film-grille > div.film-texte:nth-of-type(1) > p.sur:nth-of-type(1) « DOCUMENTAIRE · 52 MIN » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#avel-en-o-blev > div.conteneur.film-grille:nth-of-type(1) > div.film-texte:nth-of-type(2) > p.sur:nth-of-type(1) « DOCUMENTAIRE · 52 MIN ET 4 PORTRAITS DE 13 MIN » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — div.conteneur.ecriture-grille > div.ecriture-image:nth-of-type(1) > figure.media.ecriture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#ecriture > div.conteneur.ecriture-grille > div:nth-of-type(2) > p.sur:nth-of-type(1) « O VEZAÑ SKRIVET · EN ÉCRITURE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#fin > div.conteneur.fin-texte > p.sur:nth-of-type(1) « METTRE EN VUE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (1)

- **section sans visuel** — `/films` — section#index « Toute la filmographie Tous 83 Documentaire 51 Fict » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.6 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/metier` — écran différent à la même position après rechargement (7.1 %), voir comparaisons/rechargement-metier-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — div.scene-nuit — projecteur : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 34 min de travail pour 115 min de budget, 6 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /films, /metier, /realisation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2766 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2660 ms depuis le premier octet
- Ouverture /films (1366×768) : 2629 ms depuis le premier octet
- Ouverture /metier (1366×768) : 2567 ms depuis le premier octet
- Ouverture /realisation (1366×768) : 2594 ms depuis le premier octet
- Ouverture / (390×844) : 2814 ms depuis le premier octet
- Ouverture /contact (390×844) : 2679 ms depuis le premier octet
- Ouverture /films (390×844) : 2595 ms depuis le premier octet
- Ouverture /metier (390×844) : 2583 ms depuis le premier octet
- Ouverture /realisation (390×844) : 2539 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 408 images d’intro, 36 de voile et 111 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /metier : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisation : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 422, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 130, tâche la plus longue 0 ms
- Fluidité /films 1366×768 (molette) : 0 % d'images lentes sur 482, tâche la plus longue 0 ms
- Fluidité /metier 1366×768 (molette) : 0 % d'images lentes sur 326, tâche la plus longue 0 ms
- Fluidité /realisation 1366×768 (molette) : 0 % d'images lentes sur 344, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1371, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /films 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /metier 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /realisation 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Vitesse / : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /films : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /metier : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisation : 0.31 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films,ecran
```
