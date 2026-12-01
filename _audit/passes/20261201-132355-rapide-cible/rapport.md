# Rapport d’audit

Projet : `warwel-maquette` · 01/12/2026 14:37:24 · 13 min · 3 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/films,/realisation

## Résumé

- Statut : **40 échec(s)**
- Passe : `20261201-132355-rapide-cible` · version ?v=2
- Échecs : **40**
- À regarder : **10**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (4), mesures (18), films d’ouverture (6), films de transition (6), bords de l’écran (3), intro accélérable et passable (7), clavier (3), liens et boutons (3), liens profonds (14), liens vers la page en cours (3), changements de hauteur (3), tient dans l’écran (2), fluidité (6), défilement selon l’appareil (5), mouvement (6), effets du plan (10), souris immobile (4), vitesse (3), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### zone tactile sous 44 px (18)

- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(1) > button.carte-bouton « Afghanistan » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(2) > button.carte-bouton « Russie » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(3) > button.carte-bouton « États-Unis » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(4) > button.carte-bouton « Géorgie » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(5) > button.carte-bouton « Turquie » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point.carte-point--gauche:nth-of-type(6) > button.carte-bouton « Japon » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(7) > button.carte-bouton « Inde » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point.carte-point--gauche:nth-of-type(8) > button.carte-bouton « Australie » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(9) > button.carte-bouton « Allemagne » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(10) > button.carte-bouton « Grande-Bretagne » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(11) > button.carte-bouton « Italie » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(12) > button.carte-bouton « Portugal » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(13) > button.carte-bouton « Canada » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(14) > button.carte-bouton « Balkans » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(15) > button.carte-bouton « France » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(16) > button.carte-bouton « France » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — div.carte-fond > ul.carte-points > li.carte-point.carte-point--gauche:nth-of-type(17) > button.carte-bouton « France » — 15 × 15 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **zone tactile sous 44 px** — `/films` — li#f-noz > span.lf-titre:nth-of-type(2) > button.lf-fiche « Noz » — 34 × 44 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### image non chargée (3)

- **image non chargée** — `/` — dialog.fiche > div.fiche-corps > div.fiche-ecran:nth-of-type(1) > img.fiche-image _(390×844 normal, 390×844 sansWebgl, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **image non chargée** — `/films` — dialog.fiche > div.fiche-corps > div.fiche-ecran:nth-of-type(1) > img.fiche-image _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/realisation` — dialog.fiche > div.fiche-corps > div.fiche-ecran:nth-of-type(1) > img.fiche-image _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### élément recouvert (13)

- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(1) > button.carte-bouton « Afghanistan » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(7) > button.carte-bouton « Inde » _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(2) > button.carte-bouton « Russie » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(14) > button.carte-bouton « Balkans » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(4) > button.carte-bouton « Géorgie » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(5) > button.carte-bouton « Turquie » _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(5) > button.carte-bouton « Turquie » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(14) > button.carte-bouton « Balkans » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point.carte-point--gauche:nth-of-type(8) > button.carte-bouton « Australie » — par div.carte-fond > ul.carte-points > li.carte-point.carte-point--gauche:nth-of-type(17) > button.carte-bouton « France » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(9) > button.carte-bouton « Allemagne » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(16) > button.carte-bouton « France » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(10) > button.carte-bouton « Grande-Bretagne » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(16) > button.carte-bouton « France » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(11) > button.carte-bouton « Italie » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(16) > button.carte-bouton « France » _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(12) > button.carte-bouton « Portugal » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(16) > button.carte-bouton « France » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(14) > button.carte-bouton « Balkans » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(16) > button.carte-bouton « France » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(15) > button.carte-bouton « France » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(16) > button.carte-bouton « France » _(390×844 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(9) > button.carte-bouton « Allemagne » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(10) > button.carte-bouton « Grande-Bretagne » _(1366×768 normal)_
- **élément recouvert** — `/` — div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(10) > button.carte-bouton « Grande-Bretagne » — par div.carte-fond > ul.carte-points > li.carte-point:nth-of-type(15) > button.carte-bouton « France » _(1366×768 normal)_

### lien profond (6)

- **lien profond** — `/ → /films#f-lann-vraz` — section introuvable à l’arrivée _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /films#f-afghanistan-l-heritage-des-french-doctors` — section introuvable à l’arrivée _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /films#f-a-vous-de-juger` — section introuvable à l’arrivée _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /films#f-le-dissident-du-kgb` — section introuvable à l’arrivée _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /films#f-secrets-de-plantes-l-ortie-le-lotus` — section introuvable à l’arrivée _(1366×768 lien profond)_
- **lien profond** — `/ → /films#f-le-martyre-de-saint-sebastien-debussy` — section introuvable à l’arrivée _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (4)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — div.conteneur.ecriture-grille > div.ecriture-image:nth-of-type(1) > figure.media.ecriture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (1)

- **section sans visuel** — `/films` — section#index « Toute la filmographie Tous 83 Documentaire 51 Fict » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

## Non lancé

- **parcours:menu** : locator.click: Timeout 30000ms exceeded.
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit rapide : étapes lourdes sur /, /films, /realisation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2782 ms depuis le premier octet
- Ouverture /films (1366×768) : 2609 ms depuis le premier octet
- Ouverture /realisation (1366×768) : 2551 ms depuis le premier octet
- Ouverture / (390×844) : 2799 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /films (390×844) : 2565 ms depuis le premier octet
- Ouverture /realisation (390×844) : 2522 ms depuis le premier octet
- Bords de l’écran : 230 images d’intro, 17 de voile et 66 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisation : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 481, tâche la plus longue 91 ms
- Fluidité /films 1366×768 (molette) : 0 % d'images lentes sur 527, tâche la plus longue 0 ms
- Fluidité /realisation 1366×768 (molette) : 0 % d'images lentes sur 330, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1370, tâche la plus longue 0 ms
- Fluidité /films 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /realisation 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Vitesse / : 0.59 s de calcul au chargement (téléphone ralenti).
- Vitesse /films : 0.67 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisation : 0.37 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours
```
