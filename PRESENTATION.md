# Flavours of Italy

**Une carte interactive de l'Italie à table : 202 plats, 387 vins et boissons, et les saisons, dans un univers Dolce Vita.**

*Présentation du projet, à jour au 23 décembre 2026.*

## Le projet en bref

Flavours of Italy est un site qui fait découvrir la cuisine italienne par sa géographie. On part d'une carte du pays, on choisit une région, et on découvre ses plats, les lieux d'où ils viennent, ce qu'on boit avec et le moment de l'année où les goûter.

- **Pour qui :** les voyageurs, les gourmands et les amoureux de l'Italie.
- **Langue du site :** anglais, avec les noms italiens des plats.
- **Supports :** ordinateur et téléphone, dans le navigateur, sans application à installer.
- **Compte :** aucun. La progression du visiteur est gardée dans son navigateur.

## Les trois pages

### Food : la carte des plats

- Les 20 régions d'Italie, avec leurs capitales et leurs blasons.
- En ouvrant une région, la carte devient une carte en papier découpé, avec ses lieux et ses plats.
- Chaque fiche présente le plat, son origine et ses sources. Beaucoup ajoutent un profil de goût.
- Vues Map et List, recherche, filtres par catégorie, plats du mois.

### Drinks : les vins et boissons

- 357 vins et 30 autres boissons : grappa, liqueurs, vermouth, apéritifs, amari.
- 135 cépages répertoriés.
- Un carnet de cave (Cellar book), des routes, et des explications : appellations, bulles, vins volcaniques, grappa, année de la vigne.

### Seasons : les saisons

- Ce qui est de saison, mois par mois, et un calendrier de l'année entière.
- Les fêtes et les *sagre*, les fêtes gastronomiques de village.
- Des idées de plats à cuisiner et de vins à boire ce mois-ci.

## Les autres expériences

| Nom sur le site | Ce que c'est |
| --- | --- |
| Food passport | Un passeport à tamponner avec les plats goûtés |
| Plan a food trip | Un voyage gourmand jour par jour, imprimable et partageable par lien |
| Seasons and sagre | Les produits de saison et les fêtes |
| Roman pastas | Ce qui compose gricia, carbonara, cacio e pepe et amatriciana |
| Dish families | Quel plat descend de quel autre |
| Pasta shapes | Vingt formes de pâtes, leur origine et leur sauce |
| Aging timeline | Fromages, jambons et balsamique au fil des mois et des années |
| Taste borders | Beurre ou huile, riz ou pâtes, arancina ou arancino |
| Food capitals | Les cartes en papier des régions |
| Strange pizzas | Les pizzas qui étonnent les touristes |
| How it's made | La fabrication du Parmigiano Reggiano en 3D |

## Le contenu en chiffres

| Contenu | Nombre |
| --- | --- |
| Régions | 20 |
| Plats et produits | 202 |
| Vins | 357 |
| Autres boissons | 30 |
| Cépages | 135 |
| Adresses où manger | 66, dans 5 régions |
| Produits de saison | 29 |

**Les 202 plats par catégorie :** 49 primi, 32 desserts, 28 secondi, 23 charcuteries, 19 fromages, 17 produits régionaux, 13 plats de rue, 9 antipasti, 9 pains, 3 pizzas.

**Les régions avec des adresses :** Ligurie, Émilie-Romagne, Latium, Campanie et Sicile.

Chaque plat a au moins une source. Un contrôle automatique vérifie les données avant chaque publication.

## L'identité visuelle

**L'idée :** l'Italie de la Dolce Vita, classe, raffinée et nostalgique, avec l'épure d'une grande maison de mode.

- **Logo :** un citron blanc à trois feuilles. Le citron évoque la Sicile, et les trois feuilles ses trois pointes, comme sur son emblème, la Trinacria.
- **Nom :** FLAVOURS OF ITALY en capitales nettes et espacées.
- **Bandeau :** les Faraglioni de Capri, en noir et blanc.
- **Dessins :** les 202 plats sont redessinés dans un seul style, trait noir fin, blanc du papier et pastel légèrement décalé, comme une vieille affiche.
- **Règle de couleur :** le noir et le blanc pour la structure, la couleur surtout pour la carte et les plats.

| Couleur | Code | Où |
| --- | --- | --- |
| Noir | `#111111` | Textes, boutons |
| Blanc | `#ffffff` | Fonds, cartes |
| Ivoire | `#f6f3ee` | Fonds secondaires |
| Rose terracotta | `#e8c3b3` | Carte |
| Ocre clair | `#eedaa2` | Carte |
| Crème | `#f6eedc` | Carte |
| Vert sauge | `#c6d0ae` | Carte |
| Bleu-gris | `#bdd0d0` | Mer |

**Polices :** Jost pour le nom et le menu, Bodoni Moda pour les titres.

**Encore dans l'ancien style :** icônes de vins, intérieur du passeport, schémas du menu Explore, petites scènes en pixels, et les pages de plats faites pour Google.

## La technique

- **Outils :** Vite, TypeScript, D3 pour les cartes, three.js pour la 3D.
- **Pas de serveur ni de base de données :** tout le contenu est dans des fichiers JSON.
- **Pour Google :** des pages simples sont créées automatiquement pour les plats et les régions (401 adresses au total).

Pour ouvrir le site sur son ordinateur :

```bash
npm install
```

```bash
npm run dev
```

Le site s'ouvre ensuite à l'adresse http://localhost:5173. `npm run build` vérifie les données et prépare la version à publier.

| Où | Quoi |
| --- | --- |
| `data/` | Plats, vins, adresses, saisons |
| `src/theme-dolcevita.css` | Couleurs, polices et mise en page du style Dolce Vita |
| `src/dolce-dishes.ts` | Dessins des plats |
| `src/img/` | Logo et photo du bandeau |
| `src/main.ts`, `src/wine/`, `src/seasons/` | Les trois pages |
| `docs/` | Notes de travail d'origine, en polonais |

Pour revenir au style d'origine, il suffit de retirer `data-style="dolcevita"` des trois pages HTML.

## Origine et crédits

- **Projet d'origine :** [Sy-mik/food-italy](https://github.com/Sy-mik/food-italy), commencé le 2 décembre 2026. Le code, les données et les cartes viennent de ce projet.
- **Direction artistique Dolce Vita :** Lilia (liliachaibdraa1-dev), décembre 2026, réalisée avec Claude.
- **Photo du bandeau :** [« Havsklippor », Faraglioni, Capri](https://www.flickr.com/photos/59292810@N07/8111983290), par la reine Victoria de Suède, Tekniska museet, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Image assombrie et recadrée. Le crédit doit rester visible sur le site.
- **Frontières :** © ISTAT, CC BY, via [openpolis/geojson-italy](https://github.com/openpolis/geojson-italy).
- **Villes, sommets et coordonnées des adresses :** © contributeurs [OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

## À régler avant une publication

- [ ] Obtenir l'accord de Sy-mik : le projet n'a pas de fichier de licence (seulement la mention « ISC » dans `package.json`).
- [ ] Remplacer l'adresse `sy-mik.github.io` dans les trois pages HTML et dans `scripts/build-pages.ts`.
- [ ] Relier le dépôt GitHub de Lilia et y sauvegarder le travail.
- [ ] Finir les éléments restés dans l'ancien style.
