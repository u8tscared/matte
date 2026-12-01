/* MATTE. — la carte du bar à matcha, la boutique et les infos (3 rue de Sèze, 69006 Lyon).
   Relevé le 2026-12-01 : boutique et horaires sur mattecoffee.fr ; carte du bar sur sa page de commande en ligne et dans la presse (CityCrunch, juin 2026).
   Prix au comptoir : Signature, coulis mangue et Coco cloud relevés au comptoir ; les autres ramenés du prix livraison (indicatifs, réglés dans Growth Gusto).
   Les id « mt-… » sont ceux de la démo Growth Gusto de MATTE. (js/demo-matte.js).
   Calques (l) d'une boisson, du bas vers le haut : [couleur, part]. Récipient (v) : can (iced 360 ml), cup (chaud 240 ml), shot (70 ml), bottle, cookie, cake. */
window.MT = {
  name: "MATTE.",
  mail: "bonjour@mattecoffee.fr",
  insta: "https://www.instagram.com/matte.lyon/",
  tiktok: "https://www.tiktok.com/@matte.lyon",
  /* 0 = dimanche */
  hours: { 0: [], 1: [["07:30", "18:00"]], 2: [["07:30", "18:00"]], 3: [["07:30", "18:00"]], 4: [["07:30", "18:00"]], 5: [["07:30", "18:00"]], 6: [["09:30", "18:00"]] },
  vegetal: 0.5,
  C: { milk: "#F4EFE4", matcha: "#7DA036", matchaD: "#56761C", fraise: "#D5435A", mangue: "#F1A83A", myrtille: "#5A3570", passion: "#E8B12C", banane: "#EED88A", coco: "#E9EEDD", cloud: "#D3E3A6", vanille: "#F5E6C4", cerise: "#9B1830", hoji: "#9B6B45", hojiD: "#7A4E2E", cafe: "#6D4025", esp: "#3A2215", pumpkin: "#D9853B" },
  carte: [
    { k: "matcha", t: "Matcha", s: "Matcha cérémoniel du Japon, fouetté minute. Lait végétal possible sur chaque latte.", items: [
      { id: "mt-m-signature", t: "Matcha Latte Signature", d: "Purée de fraise fraîche faite ici, lait, matcha fouetté.", p: 6.5, v: "can", ml: 360, l: [["fraise", .22], ["milk", .42], ["matcha", .36]], tag: "Signature", opt: 1, hero: "fraise" },
      { id: "mt-m-iced", t: "Matcha iced latte", d: "Le classique : lait froid, glaçons, matcha versé à la dernière seconde.", p: 5.6, v: "can", ml: 360, l: [["milk", .6], ["matcha", .4]], tag: "Le plus aimé", opt: 1, hero: "nature" },
      { id: "mt-m-mangue", t: "Matcha iced latte coulis mangue", d: "Coulis de mangue au fond, lait, matcha.", p: 6.5, v: "can", ml: 360, l: [["mangue", .22], ["milk", .42], ["matcha", .36]], opt: 1, hero: "mangue" },
      { id: "mt-m-myrtille", t: "Matcha iced latte coulis myrtille", d: "Coulis de myrtille, lait, matcha.", p: 6.5, v: "can", ml: 360, l: [["myrtille", .22], ["milk", .42], ["matcha", .36]], opt: 1, hero: "myrtille" },
      { id: "mt-m-passion", t: "Matcha iced latte coulis passion", d: "Coulis de fruit de la passion, lait, matcha.", p: 6.5, v: "can", ml: 360, l: [["passion", .22], ["milk", .42], ["matcha", .36]], opt: 1, hero: "passion" },
      { id: "mt-m-banane", t: "Matcha iced latte coulis banane", d: "Coulis de banane, lait, matcha.", p: 6.5, v: "can", ml: 360, l: [["banane", .22], ["milk", .42], ["matcha", .36]], opt: 1 },
      { id: "mt-m-coco", t: "Matcha Coco cloud", d: "Base eau de coco, nuage de matcha monté au lait et à la crème entiers.", p: 6.2, v: "can", ml: 360, l: [["coco", .55], ["cloud", .45]], hero: "coco" },
      { id: "mt-m-vanilla", t: "Creamy vanilla matcha", d: "Iced latte, sirop de vanille, crème vanille.", p: 7.4, v: "can", ml: 360, l: [["milk", .5], ["matcha", .3], ["vanille", .2]], opt: 1 },
      { id: "mt-m-cherry", t: "Matcha creamy cherry", d: "Iced latte, coulis de cerise, mousse cerise.", p: 7.4, v: "can", ml: 360, l: [["cerise", .2], ["milk", .4], ["matcha", .25], ["fraise", .15]], opt: 1 },
      { id: "mt-m-hot", t: "Matcha hot latte", d: "Matcha fouetté, lait chaud monté en mousse.", p: 5.2, v: "cup", ml: 240, l: [["matcha", 1]], opt: 1 },
      { id: "mt-m-p1", t: "Matcha puriste · 1 shot", d: "Le matcha seul, fouetté à l'eau à 80 °C.", p: 2.7, v: "shot", ml: 70, l: [["matchaD", 1]] },
      { id: "mt-m-p2", t: "Matcha puriste · 2 shots", d: "Double dose, pour les initiés.", p: 4.1, v: "shot", ml: 70, l: [["matchaD", 1]] },
    ] },
    { k: "hojicha", t: "Hōjicha", s: "Thé vert grillé puis moulu : notes torréfiées, très peu de caféine. L'alternative douce au café.", items: [
      { id: "mt-h-hot", t: "Hojicha hot latte", d: "Hōjicha fouetté, lait chaud.", p: 3.5, v: "cup", ml: 240, l: [["hoji", 1]], opt: 1 },
      { id: "mt-h-iced", t: "Hojicha iced latte vanille", d: "Lait froid, vanille, hōjicha.", p: 3.9, v: "can", ml: 360, l: [["vanille", .15], ["milk", .5], ["hoji", .35]], opt: 1 },
      { id: "mt-h-p1", t: "Hojicha puriste · 1 shot", d: "Le hōjicha seul, à l'eau.", p: 2.7, v: "shot", ml: 70, l: [["hojiD", 1]] },
    ] },
    { k: "cafe", t: "Café", s: "Pour ceux qui ne sont pas encore passés au vert.", items: [
      { id: "mt-c-esp", t: "Espresso double", d: "Double, serré.", p: 3, v: "shot", ml: 36, l: [["esp", 1]] },
      { id: "mt-c-cap", t: "Cappuccino", d: "Espresso, lait monté en mousse.", p: 3.9, v: "cup", ml: 240, l: [["cafe", 1]], opt: 1 },
      { id: "mt-c-iced", t: "Coffee iced latte", d: "Espresso versé sur lait froid et glaçons.", p: 4.7, v: "can", ml: 360, l: [["milk", .62], ["cafe", .38]], tag: "Très aimé", opt: 1 },
      { id: "mt-c-mac", t: "Coffee iced macchiato", d: "Lait froid, espresso en dernier, en couches.", p: 5.1, v: "can", ml: 360, l: [["milk", .55], ["cafe", .2], ["esp", .25]], opt: 1 },
      { id: "mt-c-jadkin", t: "Jad'kin", d: "Iced latte, sirop pumpkin spice et cannelle.", p: 5.6, v: "can", ml: 360, l: [["pumpkin", .2], ["milk", .45], ["cafe", .35]], tag: "De saison", opt: 1 },
    ] },
    { k: "fraicheurs", t: "Fraîcheurs", s: "En bouteille, bien fraîches.", items: [
      { id: "mt-b-gimber-mangue", t: "Gimber mangue matcha", d: "25 cl.", p: 4.2, v: "bottle", ml: 250, l: [["mangue", 1]] },
      { id: "mt-b-gimber-framboise", t: "Gimber framboise thé", d: "25 cl.", p: 4.2, v: "bottle", ml: 250, l: [["fraise", 1]] },
      { id: "mt-b-maya", t: "Maya eau de coco", d: "31 cl.", p: 5, v: "bottle", ml: 310, l: [["coco", 1]] },
      { id: "mt-b-humble", t: "Humble collagène menthe citron vert", d: "Eau au collagène marin (5 g), 33 cl.", p: 5, v: "bottle", ml: 330, l: [["cloud", 1]] },
    ] },
    { k: "douceurs", t: "Douceurs", s: "Cake et cookies de la Maison Dorner Frères, pâtissiers à Lyon.", items: [
      { id: "mt-d-marbre", t: "Cake le marbré", d: "Une tranche généreuse.", p: 4.3, v: "cake", tag: "Dorner Frères" },
      { id: "mt-d-pecan", t: "Cookie le pécan", d: "Chocolat noir, fleur de sel, noix de pécan.", p: 4.3, v: "cookie", c: "#B98A52", ch: "#3A2215" },
      { id: "mt-d-noisette", t: "Cookie lait noisette", d: "Chocolat au lait, noisettes.", p: 4.7, v: "cookie", c: "#C99A5C", ch: "#7A4A2A" },
      { id: "mt-d-redvelvet", t: "Cookie red velvet", d: "Cacao, chocolat blanc, vanille.", p: 4.7, v: "cookie", c: "#8E2332", ch: "#F4EFE4" },
      { id: "mt-d-cacahuete", t: "Cookie chocolat blanc cacahuètes", d: "Chocolat blanc, cacahuètes.", p: 4.7, v: "cookie", c: "#D2A86A", ch: "#F4EFE4" },
      { id: "mt-d-framboise", t: "Cookie chocolat blanc framboise", d: "Chocolat blanc, framboise.", p: 4.7, v: "cookie", c: "#D7B07A", ch: "#D5435A" },
    ] },
  ],
  /* la boutique (mattecoffee.fr) */
  shop: [
    { id: "mt-s-uji", t: "Uji Midori", s: "Matcha cérémoniel bio · Kyoto", d: "Variété Uji Midori, cultivée en bio dans la préfecture de Kyoto. Le cru du rituel.", p: 38.9, img: "p-uji", tag: "Cérémoniel" },
    { id: "mt-s-shizuoka", t: "Shizuoka", s: "Cérémoniel signature · quotidien", d: "Le matcha de tous les jours : rond, vert vif, fait pour le latte comme pour le bol.", p: 29.9, img: "p-shizuoka", tag: "Quotidien" },
    { id: "mt-s-chasen", t: "Chasen", s: "Fouet en bambou · 80 brindilles", d: "Taillé dans une seule tige de bambou. Pour une mousse fine en 20 secondes.", p: 18.5, img: "p-chasen" },
    { id: "mt-s-bol", t: "Bol Calamansi × MATTE.", s: "Katakuchi artisanal", d: "Bol à bec verseur, fait à la main en Espagne par l'atelier CALA MANSI, en série limitée.", p: 45, img: "p-bol", tag: "Série limitée" },
    { id: "mt-s-support", t: "Support de fouet", s: "Calamansi × MATTE.", d: "Garde la forme du chasen entre deux rituels. Céramique faite main.", p: 19, img: "p-support" },
  ],
  gift: [25, 50, 80],
};
