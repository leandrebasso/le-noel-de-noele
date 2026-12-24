# Le Noël de Noële

Un petit village de Noël interactif, rien que pour Noële : un sapin peint à l’aquarelle, six boules à toucher qui cachent des vœux, et six cadeaux à ouvrir au pied du sapin. Quand tous les cadeaux sont ouverts, un dernier message apparaît.

**Site en ligne :** https://leandrebasso.github.io/le-noel-de-noele/

## Personnaliser les messages

Tout le contenu se trouve dans **`cadeaux.js`** :

1. ouvrir `cadeaux.js` sur GitHub et cliquer sur l’icône crayon ;
2. remplacer seulement les textes entre guillemets (cadeaux, boules, message final) ;
3. cliquer sur **Commit changes**.

Le site se met à jour tout seul en une minute ou deux. On peut réécrire chaque cadeau, chaque vœu, changer les couleurs (`rouge`, `vert`, `or`, `creme`, `bleu`, `rose` pour les cadeaux) et déplacer les boules sur le sapin avec `x` et `y` (en % de l’image).

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` | La page |
| `style.css` | Les couleurs, les cadeaux en CSS et les animations |
| `cadeaux.js` | Les textes et réglages à personnaliser |
| `script.js` | L’interactivité : boules, cadeaux, compteur, bisous |
| `img/` | Les illustrations aquarelle |

Le site garde en mémoire, sur l’appareil de la visiteuse, les cadeaux déjà ouverts : on peut quitter la page et revenir sans perdre sa progression.

## Crédits

Illustrations peintes à l’aquarelle pour ce site. Polices : Cormorant Garamond et Nunito (Google Fonts).
