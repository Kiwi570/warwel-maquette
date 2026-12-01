# Maquette : Emmanuel Roy, chef-opérateur (war wel)

Maquette de démonstration du futur site d'Emmanuel Roy, chef-opérateur de prise de vues à Rennes et Paris.
Adresse prévue : https://warwel-maquette.vercel.app · Site actuel : https://royemmanuel.wixsite.com/warwel

Direction « La lumière » : fond nuit, bandes papier, accent tungstène ; titres en Gloock, texte en Instrument Sans, breton en Instrument Serif italique.

## Pages

| Page | Ouverture | Sections |
|---|---|---|
| Accueil | Une image de fiction qui sort du noir ; la lumière se promène, puis suit la souris ou le doigt | Manifeste (photo d'entretien) · « War wel » en plein écran · six films en travelling · chiffres et chaînes · terrain et carte des tournages · jeu du cadre · mes films · appel final |
| Films · Filmoù | Grand titre puis bandeau d'images | Films à voir (extraits en ligne) · filmographie par décennie, filtrable, avec saut rapide (83 films) · clients |
| Réalisation · Seviñ | Écran partagé, les grands fonds de *Me 'zo ganet* | *Ar mor atav* · *Me 'zo ganet e kreiz ar mor* · *Avel en o blev* et coréalisations · en écriture |
| Le métier · Micher | Plein cadre, la caméra seule au crépuscule | Profession de foi · trois façons de tenir l'image · du 35 mm au numérique · parcours · presse et télévision |
| Contact · Skrivañ din | Un faisceau de lumière qui s'allume | Coordonnées · formulaire simulé |
| 404 « Hors champ » | Un plateau vide | — |

Pages du site actuel non reprises en v1 (disponibles en v2) : une page par film (Lann Vraz, Landes, Edouard, Le dissident du KGB, Secrets de plantes, Chantelle…), la page COVID-19 (« Réflexions volatiles »), la page C&D.

## Nouveautés de la v3

- **Une seule voix** : le « je » d'Emmanuel Roy dans tous les textes (manifeste, terrain, réalisation, métier, films, presse). Les titres et descriptions pour les moteurs de recherche restent à la troisième personne.
- **Filmographie par décennie** (2020, 2010, 2000, 1990, sans date) avec une barre de saut rapide collée sous l'en-tête ; sur téléphone, chaque ligne montre l'année, le titre et la chaîne, le reste se déplie (environ 12 écrans au lieu de 40).
- **Accueil resserré** : environ 9 écrans sur ordinateur (12 en v2). « War wel » en plein écran démarre presque en grand ; terrain et carte côte à côte ; jeu du cadre et « Mes propres films » sur deux colonnes ; marges de section un peu plus courtes sur tout le site.
- **Manifeste** : une grande photo d'entretien du *Dissident du KGB* (l'image cadrée sur le moniteur) remplace la petite photo noir et blanc.

## Nouveautés de la v2

- **La lumière se tient** dans l'ouverture de l'accueil (souris, toucher, poignée, clavier, « Tout éclairer »).
- **Fiches films** avec lecteur d'extraits : 16 films de la filmographie et les 3 films de la page Réalisation. Le lecteur Vimeo (sans suivi) ou YouTube (sans cookie) se charge seulement quand le visiteur clique sur « Lire l'extrait » : à mentionner dans la politique de confidentialité. *À vous de juger* est en vente sur Vimeo (vidéo à la demande) : sa fiche renvoie vers Vimeo sans lecteur intégré. Chaque fiche a son adresse : `/films?fiche=lann-vraz`.
- **Carte des tournages** (17 lieux tirés des pages du site actuel) et **jeu du cadre** (1,37, 1,66, 1,78, 2,39).
- Les extraits n'ont pas pu être lus depuis notre environnement : vérifier en ligne que chaque vidéo existe encore.

## À fournir par le client

**Mentions et informations légales** (marquées « à compléter » dans le pied de page et sous le formulaire) :
- Mentions légales : nom, statut, adresse, SIRET ou équivalent, directeur de la publication.
- Politique de confidentialité (le formulaire recueille nom, e-mail, téléphone).
- Hébergeur : Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (adresse lue le 30 novembre 2026 dans les conditions publiques de Vercel).
- Crédits des photos (Fabrice Richard, G. Blosse, N. R. Riou, N. Torras pour les affiches et photos de ses films, d'après son site) et des illustrations générées.

**Ce qui manque ou est à confirmer** :
- Un portrait d'Emmanuel Roy (aucune photo de lui n'est identifiée sur le site actuel).
- Les légendes des photos : sur la page Documentaire du site actuel, les photos sont décalées d'un film par rapport aux titres. La maquette ne légende que les attributions sûres. L'image d'ouverture (deux femmes à contre-jour) et la veillée du projecteur ne sont pas légendées : de quel film viennent-elles (Landes ?).
- Son rôle sur *Noz* (2020) : la page Fiction ne le précise pas.
- Les durées qui varient entre le CV et les pages de films (Afghanistan 65 ou 68 min, L'Île de Lumière 65 ou 70 min, Lann Vraz 98 min ou 2 × 52) : la maquette reprend le CV.
- « Football, arme du KGB » (page Documentaire) n'est pas dans le CV, qui a « Le Tombeau de l'URSS » (2019) : même film ?
- Les années des films d'entreprise et des mises en images C&D (absentes du site).
- Les liens vidéo anciens (Dailymotion, boutique ARTE, Rutube) n'ont pas été repris : seuls Vimeo et YouTube le sont, à vérifier.
- Deux numéros de téléphone sur le site actuel (06 84 52 84 72 et 02 30 02 63 10) : la maquette garde le portable.
- Orthographe corrigée : « Abott » devient « Abbott » dans la liste des clients.

## Images

- Toutes les photos viennent du site actuel. Écartées : photos d'archives (Corbis, foule des boat people), photos de tournage avec nudité.
- Trois illustrations générées (Grok) : le faisceau (appel final, Contact), le bureau d'écriture (Réalisation), le plateau vide (404). Elles portent la mention « Illustration générée » : à garder sur le site final.

## À retirer à la mise en ligne définitive

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- Le formulaire simulé (le brancher sur un vrai service) et la ligne « Maquette de démonstration » du pied de page.
- Les mentions « à compléter » du pied de page et du formulaire, une fois les textes fournis.

## Technique

Site statique, sans étape de construction. Les pages sont générées depuis `donnees/` par `node outils/generer.mjs` (ne jamais modifier les `.html` à la main). Images : pipeline de la bibliothèque (`plan-images.json`, puis `produire.mjs`). Audit : `node _audit/audit.mjs` (voir `_audit/README.md`).

Les photos d'origine du site actuel (`recu/`) ne sont pas dans le dépôt : pour refaire une image, relancer la récupération (`node images/recuperer.mjs https://royemmanuel.wixsite.com/warwel --client warwel --sortie recu` depuis la bibliothèque des maquettes), puis `produire.mjs`. Les trois images Grok d'origine sont dans `recu/grok/`.
