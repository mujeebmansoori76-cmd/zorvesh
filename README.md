# Zorvesh website

Yeh website GitHub Pages par chalti hai. Koi build ya server nahin chahiye.

## Qeemat ya naam badalna
1. GitHub par `products.js` kholein aur pencil (Edit) dabayein.
2. `price:` ke aage number badlein, comma ke baghair. Misal: `price: 38000`
3. **Commit changes** dabayein. Thori dair mein site par nayi qeemat aa jati hai.

## Sale lagana ya hatana
1. `products.js` mein `const SALE` wala hissa dekhein.
2. Sale khatam karni ho to `on: true` ko `on: false` kar dein.
3. `percent` discount hai, `ends` aakhri din hai (misal `"2027-01-10"`). Khali ho to sale chalti rahegi.
4. Neeche products ki `price` hamesha asal qeemat rakhein, discount website khud lagati hai.

## Naya product
1. Photo `img` folder mein upload karein.
2. `products.js` mein kisi product ka poora hissa `{ ... },` copy karein, phir `id`, `name`, `price`, `pieces` aur photo ka naam badlein.
3. `id` mein sirf chote huroof aur dash hon, aur kisi doosre product jaisa na ho.

## Files
- `index.html`: main page
- `product/`: har product ka apna page
- `products.js`: products, qeematein aur WhatsApp number
- `app.js`, `style.css`: kaam aur design
