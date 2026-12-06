# Freedom Fashion Brand — Website

A multi-page website for **Freedom Fashion Brand**, a clothing brand from Gazipur, Bangladesh.
It uses plain HTML, CSS and JavaScript, so GitHub Pages can host it with no build step.
It works on phones, tablets and computers.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: hero, collections, new arrivals, reviews |
| `shop.html` | All products with category filter, search and sort (`shop.html?cat=panjabi` opens one category) |
| `product.html` | Product details: sizes, quantity, add to cart, buy on WhatsApp, size guide (`product.html?id=3`) |
| `about.html` | Brand story, numbers, values |
| `contact.html` | Phone, email, Messenger, map, message form, FAQ |

## Home page sections
- **Hero:** brand title, Shop now and Messenger buttons, and complete outfits on the right. Use the arrows, tap a side outfit, or swipe on a phone. Tap a dot to open that piece.
- **The Rail:** clothes hanging on a rail. Tap one and it comes off the rail with its details, size picker and **Add to bag**.
- **Add to bag animation:** the item drops into a Freedom shopping bag.
- **Dark mode:** the moon/sun button in the header (or in the phone menu) switches it. The choice is remembered. Until someone picks, the site follows the phone or PC setting.

## Folders
- `css/style.css`: all design. Mobile-first, with breakpoints at 640, 768 and 1024px
- `js/data.js`: **edit this file** to change contact info and products
- `js/garments.js`: draws the clothes until you add real photos
- `js/app.js`: shared header, footer, menu, bag, look viewer, rail and page logic
- `images/`: logo and your product photos

## Quick edits (all in `js/data.js`)
1. **Facebook / Messenger:** `facebookPageId` and `facebookUrl` are set to your page. Messenger buttons open m.me/<page id>.
2. **Products:** edit the `PRODUCTS` list: name, price, old price, category, badge and description.
3. **Photos:** put a photo in `images/` and set `image: "images/hoodie.png"` on that product.
   A PNG with a transparent background (just the garment, no background) looks best on the rail.
4. **Looks:** edit `LOOKS`. Each look lists product ids: outer top, inner top, then pants.
5. **Rail:** edit `RAIL`, the list of product ids that hang on the rail.
6. **Card colour:** `tile` is the colourful background of each product card in the shop. `color` is the colour of the garment itself on the rail and in the looks.

The header, footer, menu and cart are written once in `js/app.js` and appear on every page automatically.

## Put it on GitHub Pages
1. Create a new repository on GitHub (for example `freedom-fashion`).
2. Upload **everything inside this folder**, keeping the `css`, `js` and `images` folders. `index.html` must be at the top level.
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/freedom-fashion/`.
