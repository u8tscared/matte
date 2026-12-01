# MATTE. · nouveau site

Site de MATTE., bar à matcha et boutique au 3 rue de Sèze, 69006 Lyon (ouvert en 2026). Direction artistique tirée de leur identité : bordeaux, vert lime, matcha, velours vert et bois sombre, titres condensés en italique. Infos, photos, boutique et horaires relevés sur mattecoffee.fr le 01/12/2026 ; carte du bar d'après leur commande en ligne et la presse.

- `index.html` : une seule page en motion design (composeur d'iced latte animé, carte, le rituel en quatre gestes, l'univers, boutique, ateliers de cérémonie du thé, carte cadeau, infos).
- `assets/js/data.js` : la carte du bar, la boutique et les horaires. Un id par article (`mt-…`) : c'est lui que Growth Gusto reconnaît. Prix au comptoir : Signature, coulis mangue et Coco cloud relevés, les autres indicatifs.
- `assets/js/gg-link.js` : la liaison Growth Gusto. Chaque commande à emporter, commande boutique, inscription à un atelier et carte cadeau arrive en direct dans la démo Growth Gusto de MATTE. (ouverte depuis l'admin Growth Gusto, « Démos prospects »). `?gg=off` coupe la liaison.
- Logo Growth Gusto discret en haut à droite du panier, des ateliers et de la carte cadeau ; « Propulsé par Growth Gusto » en pied de page.

## Hébergement

Aucun coût : le site est copié dans le dépôt Growth Gusto (`site/imagine/matte/`) et servi sur https://growthgusto.fr/imagine/matte/ (non indexé). Ce dépôt reste la source.

Pour le voir en local : `python3 -m http.server` puis http://localhost:8000/.
