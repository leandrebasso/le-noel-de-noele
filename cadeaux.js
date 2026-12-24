/* ============================================================
   LE NOËL DE NOËLE — tout se personnalise ici.

   Tu peux réécrire librement chaque cadeau et chaque boule :
   remplace seulement les textes entre guillemets, sans toucher
   aux virgules, aux deux-points ni aux accolades.

   Champs d’un cadeau :
   - titre   : le titre affiché quand on ouvre le cadeau
   - couleur : "rouge", "vert", "or", "creme", "bleu" ou "rose"
   - image   : l’illustration affichée dans le cadeau
   - alt     : la description de l’image (pour les lecteurs d’écran)
   - texte   : le message qui s’affiche

   Champs d’une boule :
   - mot     : le mot affiché en rouge
   - voeu    : la phrase qui suit
   - couleur : "or", "rouge", "bleu", "perle", "rose" ou "prune"
   - x, y    : la position sur le sapin, en % de l’image

   Après modification, enregistre ce fichier dans le dépôt GitHub :
   le site se met à jour tout seul en une minute ou deux.
   ============================================================ */

window.NOEL = {

  "signature": "Ton enfant qui t’aime",

  "cadeaux": [
    {
      "titre": "Un câlin bien au chaud",
      "couleur": "rouge",
      "image": "img/cadeau-1.jpg",
      "alt": "Deux plaids en laine tricotée, l’un crème et l’un rouge, et une tasse de chocolat chaud fumant",
      "texte": "Celui-là ne s’use pas et ne se perd pas. Il se prend quand tu veux, le matin, le soir, les jours où tout va bien et surtout les autres. Tu peux le garder aussi longtemps que tu veux : je ne compte pas."
    },
    {
      "titre": "Le petit déjeuner au lit",
      "couleur": "vert",
      "image": "img/cadeau-2.jpg",
      "alt": "Un plateau en bois avec un chocolat chaud, deux croissants, un jus d’orange et une branche de sapin",
      "texte": "Un matin, quand tu veux, je débarque avec le plateau : chocolat chaud, croissants et le journal. Toi, tu n’as rien à faire. Tu restes sous la couette, tu tends la main, et tu choisis ce qu’on écoute à la radio."
    },
    {
      "titre": "Une soirée rien qu’à toi",
      "couleur": "or",
      "image": "img/cadeau-3.jpg",
      "alt": "Un fauteuil crème avec un plaid écossais, un livre ouvert, une lampe allumée et un chat roux endormi",
      "texte": "Un fauteuil bien rembourré, une couverture en laine, un bon livre ou un vieux film, et le chat qui ronronne à côté. Cette soirée-là est à toi, entière, sans personne pour te demander quoi que ce soit."
    },
    {
      "titre": "Un souvenir rien qu’à nous",
      "couleur": "creme",
      "image": "img/cadeau-4.jpg",
      "alt": "Une boule à neige en verre avec une petite maison aux fenêtres dorées sous la neige",
      "texte": "Tu te souviens des Noëls où tu passais la soirée debout, à tout préparer, à faire semblant de ne pas être fatiguée ? Moi, je me souviens surtout de ton rire dans la cuisine et des odeurs qui montaient jusqu’à ma chambre. C’est ça, mon plus beau Noël."
    },
    {
      "titre": "Une promesse pour après",
      "couleur": "bleu",
      "image": "img/cadeau-5.jpg",
      "alt": "Une petite maison sous la neige, la nuit, sous une grande étoile dorée dans un ciel étoilé",
      "texte": "Pour l’année qui vient : être un peu plus souvent là, t’appeler plus longtemps, et t’écouter quand tu dis que tout va bien alors que ce n’est pas tout à fait vrai. Promis."
    },
    {
      "titre": "Un bisou, et même deux",
      "couleur": "rose",
      "image": "img/cadeau-6.jpg",
      "alt": "Une branche de gui givrée avec des baies blanches, un ruban rouge, une clochette dorée et deux petits cœurs",
      "texte": "Le premier est dans ce cadeau : attrape-le au passage, il est tout chaud. Le second, tu me le réclames la prochaine fois, et tu n’auras même pas besoin de demander deux fois."
    }
  ],

  "boules": [
    { "mot": "Joie", "voeu": "Que cette année soit pleine de ces petits rires qui font du bien longtemps après.", "couleur": "or", "x": 39, "y": 32 },
    { "mot": "Douceur", "voeu": "Des matins tranquilles, des gestes tendres, et du temps rien qu’à toi.", "couleur": "rose", "x": 61, "y": 29 },
    { "mot": "Santé", "voeu": "La santé, surtout. Pour toi, et pour tous ceux que tu aimes.", "couleur": "rouge", "x": 31, "y": 48 },
    { "mot": "Amour", "voeu": "Tout celui que je te porte, et celui de tous ceux qui t’entourent.", "couleur": "prune", "x": 69, "y": 47 },
    { "mot": "Paix", "voeu": "Des journées sans tempête, et des nuits qui reposent vraiment.", "couleur": "bleu", "x": 27, "y": 65 },
    { "mot": "Lumière", "voeu": "Pour éclairer les jours gris, comme tu éclaires les miens.", "couleur": "perle", "x": 73, "y": 66 }
  ],

  "final": {
    "surtitre": "Le dernier cadeau",
    "titre": "Celui qui ne rentre dans aucune boîte",
    "texte": "Tu as ouvert les six cadeaux. Alors il ne m’en reste qu’un à te dire, et celui-là, aucune boîte ne peut le contenir : ma plus grande chance dans cette vie, c’est d’être ton enfant. Merci pour tout, maman.",
    "signature": "Joyeux Noël, Noële. Je t’aime."
  }
};
