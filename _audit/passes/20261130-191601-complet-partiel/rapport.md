# Rapport d’audit

Projet : `warwel-maquette` · 30/11/2026 20:22:41 · 7 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261130-191601-complet-partiel` · version ?v=1
- Échecs : **6**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5), tient dans l’écran (8)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-183252-rapide-cible | rapide | /,/films,/realisation,/metier,/contact,/404 | toutes | 169 | 34 | 1 | échecs |
| 20261130-185307-standard | standard | toutes | toutes | 20 | 14 | 1 | échecs |
| 20261130-191234-standard-cible-partiel | standard | /,/404,/contact,/films,/metier,/realisation | fichiers, mesures | 0 | 9 | 0 | complet |
| **20261130-191601-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 6 | 8 | 0 | échecs |

## Échecs

### zone tactile sous 44 px (6)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(1) > a « Films » — 43 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(1) > a « Films » — 43 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(1) > a « Films » — 43 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(1) > a « Films » — 43 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/metier` — nav > ul > li:nth-of-type(1) > a « Films » — 43 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/realisation` — nav > ul > li:nth-of-type(1) > a « Films » — 43 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_

## À regarder

### texte de contenu sous 13 px (ordinateur) (7)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1728×1000 normal, 1366×768 normal, 1440×900 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.tete-404-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.tete-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1920×1080 normal, 1728×1000 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/metier` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — div.conteneur.ecriture-grille > div.ecriture-image:nth-of-type(1) > figure.media.ecriture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisation` — section#fin > figure.media.fin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

### section sans visuel (1)

- **section sans visuel** — `/films` — section#index « Toute la filmographie Tous 83 Documentaire 51 Fict » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /metier : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisation : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/contact,/films,/metier,/realisation --seulement=fichiers,mesures
```
