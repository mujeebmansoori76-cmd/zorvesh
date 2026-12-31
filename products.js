/* ============================================================
   ZORVESH PRODUCT LIST
   Price, naam ya photo badalna ho to sirf yeh file edit karein.

   price   : rupees mein, sirf number (comma ke baghair)
   type    : "set" (dress set), "yoke" (gala aur baazu), "hair" (balon ke liye), "stick"
   colours : har rang ka naam
             img   = poora product, saaf background (img folder se)
             close = gale ki qareeb se photo (zaroori nahin)
             photo = asal poori photo (zaroori nahin)
             worn  = model wali photo, computer se bani hui (zaroori nahin)
   more    : extra photos (zaroori nahin)
   pieces  : customer ko kya kya milega
   ============================================================ */

const WHATSAPP = "923332857393";       /* order is number par aate hain */
const SITE = "https://zorvesh.com/";   /* website ka pata */

/* ---------- SALE ----------
   Sale khatam karni ho to  on: true  ko  on: false  kar dein.
   Neeche products ki "price" hamesha asal (sale se pehle wali) qeemat rahegi,
   discount website khud lagati hai.
   ends: aakhri din, misal "2027-01-10". Khali ho to sale chalti rahegi. */
const SALE = {
  on: true,
  name: "New Year sale",
  percent: 25,
  freeDelivery: true,
  ends: ""
};

const PRODUCTS = [
  {
    id: "mirror-diamond-set", type: "set", price: 50000,
    name: "Mirror diamond",
    pieces: ["Yoke", "Two sleeves with cuffs"],
    text: "Diamonds and triangles in every thread colour, with a round mirror stitched into each triangle and a striped border all round.",
    colours: [{ name: "Multicolour on black", img: "set-mirror", close: "flat-mirror", photo: "mirror-yoke", worn: "worn-mirror" }],
    more: ["mirror-sleeve"]
  },
  {
    id: "star-mirror-set", type: "set", price: 48000,
    name: "Star and mirror",
    pieces: ["Yoke", "Two sleeves with cuffs"],
    text: "Eight-pointed stars take turns with four-colour diamonds, each diamond holding four mirrors. The sleeve carries the same pattern down to the cuff.",
    colours: [{ name: "Multicolour on black", img: "set-star", close: "flat-star", photo: "star-yoke" }],
    more: ["star-set"]
  },
  {
    id: "black-zigzag-set", type: "set", price: 45000,
    name: "Black zigzag",
    pieces: ["Yoke", "Two sleeves", "Pocket panel", "Side strips"],
    text: "Fine white stitching over black, with small mirrors ringed in bright thread. Includes the yoke, sleeves, pocket panel and side strips shown.",
    colours: [{ name: "Black and white", img: "set-night", close: "flat-night", photo: "night-yoke", worn: "worn-night" }],
    more: ["night-set", "night-panels"]
  },
  {
    id: "checkerboard-set", type: "set", price: 38000,
    name: "Checkerboard",
    pieces: ["Yoke", "Two sleeves", "Pocket panel", "Side strips"],
    text: "Solid blocks and small mirror flowers in a checkerboard, across the yoke, sleeves, pointed pocket panel and side strips.",
    colours: [
      { name: "Maroon and mustard", img: "set-check-maroon", close: "flat-check-maroon", photo: "check-maroon", worn: "worn-maroon" },
      { name: "Multicolour", img: "set-check-multi", close: "flat-check-multi", photo: "check-multi" },
      { name: "Black", img: "set-check-black", close: "flat-check-black", photo: "check-black" }
    ]
  },
  {
    id: "diamond-check-set", type: "set", price: 40000,
    name: "Diamond check",
    pieces: ["Yoke", "Two sleeves", "Pocket panel", "Side strips"],
    text: "Bright diamonds between small mirror flowers, one thread colour to each row. Yoke, sleeves, pocket panel and side strips.",
    colours: [{ name: "Multicolour on black", img: "set-diamond", close: "flat-diamond", photo: "diamondcheck-multi" }]
  },
  {
    id: "small-diamond-yoke", type: "yoke", price: 16000,
    name: "Small diamond",
    pieces: ["Yoke", "Two sleeve strips"],
    text: "Rows of small diamonds outlined in white, finished with a toothed border. One yoke with two matching sleeve strips.",
    colours: [
      { name: "Blue and black", img: "set-small-blue", close: "flat-small-blue", photo: "small-blue" },
      { name: "Maroon and black", img: "set-small-maroon", close: "flat-small-maroon", photo: "small-maroon" }
    ]
  },
  {
    id: "zigzag-diamond-yoke", type: "yoke", price: 18000,
    name: "Zigzag diamond",
    pieces: ["Yoke", "Two sleeve strips"],
    text: "Three columns of diamonds between running white zigzags. One yoke with two matching sleeve strips.",
    colours: [
      { name: "Maroon and black", img: "set-zig-maroon", close: "flat-zig-maroon", photo: "zig-maroon" },
      { name: "Multicolour", img: "set-zig-multi", close: "flat-zig-multi", photo: "zig-multi" }
    ]
  },
  {
    id: "centre-band-yoke", type: "yoke", price: 14000,
    name: "Centre band",
    pieces: ["Yoke", "Two sleeve strips"],
    text: "A straight black band down the middle, with bright triangles and zigzags on both sides. One yoke with two sleeve strips.",
    colours: [{ name: "Multicolour on black", img: "set-band", close: "flat-band", photo: "band-multi" }]
  },
  {
    id: "tassel-hair-ring", type: "hair", price: 300,
    name: "Tassel hair ring",
    pieces: ["One hair ring"],
    text: "A thick red corded ring with a round black centre, finished with little tassels in many thread colours. Made to wear in the hair.",
    colours: [{ name: "Red with multicolour tassels", img: "cut-hair", photo: "hair-photo" }]
  },
  {
    id: "handled-stick", type: "stick", price: 9000,
    name: "Shaped handle",
    pieces: ["One stick"],
    text: "A shaped wooden handle on a hand-coloured shaft of bands, diamonds and checks.",
    colours: [
      { name: "Orange handle", img: "cut-handle", photo: "stick-handle", worn: "held-stick" },
      { name: "Maroon handle", img: "cut-handle", photo: "stick-handle" }
    ]
  },
  {
    id: "straight-stick", type: "stick", price: 6000,
    name: "Straight shaft",
    pieces: ["One stick"],
    text: "Light wood left bare near the top, then bands, checks and diamonds in bright colour all the way down.",
    colours: [{ name: "Multicolour", img: "cut-straight", photo: "stick-straight" }],
    more: ["stick-many"]
  },
  {
    id: "fine-pattern-stick", type: "stick", price: 7500,
    name: "Fine pattern",
    pieces: ["One stick"],
    text: "The closest pattern of the three: petals, checks and tiny triangles cover the whole length.",
    colours: [
      { name: "Maroon and green", img: "cut-fine", photo: "stick-fine" },
      { name: "Multicolour", img: "cut-fine", photo: "stick-fine" }
    ]
  }
];
