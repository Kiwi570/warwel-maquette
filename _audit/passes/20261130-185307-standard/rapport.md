# Rapport d’audit

Projet : `warwel-maquette` · 30/11/2026 20:10:10 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **20 échec(s)**
- Passe : `20261130-185307-standard` · version ?v=1
- Échecs : **20**
- À regarder : **14**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (4), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (14), liens vers la page en cours (5), changements de hauteur (4), tient dans l’écran (5), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (9), souris immobile (6), vitesse (5), captures (1)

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

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-183252-rapide-cible | rapide | /,/films,/realisation,/metier,/contact,/404 | toutes | 169 | 34 | 1 | échecs |
| **20261130-185307-standard** (celle-ci) | standard | toutes | toutes | 20 | 14 | 1 | échecs |

## Échecs

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(3) > h1.hero-titre « Mettre en lumière » — haut 52 px, bas 144 px, zone 65–503 px _(320×568 normal)_

### zone tactile sous 44 px (6)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(2) > a « Films » — 41 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(2) > a « Films » — 39 × 44 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 320×568 sansJs, +1)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(2) > a « Films » — 40 × 44 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(2) > a « Films » — 41 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/metier` — nav > ul > li:nth-of-type(2) > a « Films » — 39 × 44 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/realisation` — nav > ul > li:nth-of-type(2) > a « Films » — 40 × 44 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### premier écran : bouton principal hors de l’écran (4)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(3) > p.hero-actions.hero-suite:nth-of-type(4) > a.bouton:nth-of-type(1) « Parler d’un tournage » _(390×844 sansJs, 1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.conteneur.tete-404-texte > p:nth-of-type(3) > a.bouton « Revenir à l’accueil » _(1366×768 sansJs, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.conteneur.tete-contact-texte > p.tete-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Le projet » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/metier` — section#debut > div.conteneur.tete-metier-texte > p.tete-actions:nth-of-type(3) > a.bouton « Parler d’un tournage » _(1366×768 sansJs)_

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(3) > p.hero-info.hero-suite:nth-of-type(5) « Tourne en breton, en français et en anglais » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.tete-404-texte > p:nth-of-type(3) « Revenir à l’accueil » _(1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.tete-contact-texte > p.tete-info:nth-of-type(4) « Basé à Rennes et à Paris » _(320×568 normal, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/metier` — section#debut > div.conteneur.tete-metier-texte > p.tete-actions:nth-of-type(3) > span.tete-info « Formé à l’école Louis-Lumière » _(1366×768 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/films` — section#debut > div.conteneur.tete-films-texte:nth-of-type(1) > p.sur « FILMOÙ » — avec div.conteneur.tete-films-texte:nth-of-type(1) > h1.tete-films-titre > span.ligne-masque > span.tete-ligne « Films » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/metier` — ol.frise > li.frise-item:nth-of-type(6) > span.frise-texte:nth-of-type(2) > strong « Micro 4/3 HD » — avec ol.frise > li.frise-item:nth-of-type(6) > span.frise-texte:nth-of-type(2) > span.frise-annee « 2011-2012 » _(768×1024 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/realisation` — div.film-affiche:nth-of-type(1) > figure.media.affiche-media > picture > img « Affiche d’Avel en o blev » — avel-affiche (3/5, faible, 73 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisation` — div.film-affiche:nth-of-type(1) > figure.media.affiche-media > picture > img « Affiche d’Avel en o blev » — avel-affiche (3/5, faible, 34 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/realisation` — div.film-texte:nth-of-type(2) > figure.media.avel-portraits > picture > img « Avel en o blev : quatre portraits des chanteuses » — avel-portraits (3/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (7)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.tete-404-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.tete-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/metier` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — div.conteneur.ecriture-grille > div.ecriture-image:nth-of-type(1) > figure.media.ecriture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### section sans visuel (1)

- **section sans visuel** — `/films` — section#index « Toute la filmographie Tous 83 Documentaire 51 Fict » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.7 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/metier` — écran différent à la même position après rechargement (6.9 %), voir comparaisons/rechargement-metier-*.png _(1366×768)_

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
- Audit standard : étapes lourdes sur /, /films, /metier, /realisation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2819 ms depuis le premier octet
- Ouverture /films (1366×768) : 2588 ms depuis le premier octet
- Ouverture /metier (1366×768) : 2571 ms depuis le premier octet
- Ouverture /realisation (1366×768) : 2588 ms depuis le premier octet
- Ouverture / (390×844) : 2774 ms depuis le premier octet
- Ouverture /films (390×844) : 2587 ms depuis le premier octet
- film de l'ouverture /films 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /metier (390×844) : 2557 ms depuis le premier octet
- Ouverture /realisation (390×844) : 2564 ms depuis le premier octet
- film de l'ouverture /realisation 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 377 images d’intro, 24 de voile et 110 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /metier : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisation : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 426, tâche la plus longue 0 ms
- Fluidité /films 1366×768 (molette) : 0 % d'images lentes sur 488, tâche la plus longue 0 ms
- Fluidité /metier 1366×768 (molette) : 0 % d'images lentes sur 333, tâche la plus longue 0 ms
- Fluidité /realisation 1366×768 (molette) : 0 % d'images lentes sur 330, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1372, tâche la plus longue 0 ms
- Fluidité /films 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /metier 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /realisation 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Vitesse / : 0.61 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /films : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /metier : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisation : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/contact,/films,/metier,/realisation --seulement=fichiers,mesures
```
