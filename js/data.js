/* =========================================================
   Freedom Fashion Brand — data.js
   EDIT THIS FILE to change contact info, products and looks.
   ========================================================= */

const CONFIG = {
  brand: "Freedom Fashion Brand",
  // Facebook page — Messenger chat opens at m.me/<id>
  facebookPageId: "100063594661405",
  facebookUrl: "https://www.facebook.com/profile.php?id=100063594661405",
  phone: "01318-564822",
  phoneIntl: "+8801318564822",
  whatsappNumber: "8801318564822",
  email: "jm.jonayedmirdha06@gmail.com",
  address: "Yakub Ali Master Tower, Mawna Chowrasta, Sreepur, Gazipur, Dhaka",
  addressShort: "Mawna Chowrasta, Sreepur, Gazipur",
  mapQuery: "Mawna Chowrasta, Sreepur, Gazipur, Bangladesh",
  currency: "৳",
};

const CATEGORIES = {
  tshirt: "T-Shirt",
  shirt: "Shirt",
  panjabi: "Panjabi",
  winter: "Winter",
  pants: "Pants",
};

/*
  PRODUCTS
  - cat:   one of the CATEGORIES keys above
  - art:   drawing used when there is no photo:
           tee, polo, shirt, panjabi, hoodie, sweat, jacket, coat, pants
  - color: main colour of the garment drawing (rail, looks, product page)
  - tile:  background colour of the product card (shop, new arrivals, bag)
  - image: put a photo in /images and write "images/your-photo.png"
           (a PNG with transparent background looks best on the rail)
  - badge: short label like "NEW" (leave "" for none)
*/
const PRODUCTS = [
  { id: 1, name: "Freedom Classic Tee", cat: "tshirt", art: "tee", price: 450, old: 600, color: "#e9e4da", tile: "#EB7F20", badge: "NEW", image: "",
    desc: "Our everyday essential. 100% combed cotton, 180 GSM, soft on the skin and holds its shape after every wash." },
  { id: 2, name: "Oversized Logo Tee", cat: "tshirt", art: "tee", price: 550, old: 700, color: "#1d1d1f", tile: "#1f2937", badge: "HOT", image: "",
    desc: "Relaxed oversized fit with drop shoulders and a heavier 220 GSM fabric. Freedom logo on the chest." },
  { id: 3, name: "Premium Cotton Panjabi", cat: "panjabi", art: "panjabi", price: 1450, old: 1800, color: "#f1ede4", tile: "#0A748F", badge: "EID", image: "",
    desc: "Elegant regular-fit panjabi in breathable premium cotton. Perfect for Eid, weddings and Friday prayers." },
  { id: 4, name: "Oxford Casual Shirt", cat: "shirt", art: "shirt", price: 990, old: 1250, color: "#9fb4cc", tile: "#37A646", badge: "", image: "",
    desc: "Classic Oxford weave with a button-down collar. Smart enough for the office, relaxed enough for weekends." },
  { id: 5, name: "Street Hoodie", cat: "winter", art: "hoodie", price: 1290, old: 1600, color: "#5b5f4a", tile: "#E3292E", badge: "WINTER", image: "",
    desc: "Brushed fleece inside, kangaroo pocket and an adjustable hood. Warm, comfy and made to be worn every day." },
  { id: 6, name: "Embroidered Panjabi", cat: "panjabi", art: "panjabi", price: 1690, old: 2100, color: "#7a2e22", tile: "#7c2d12", badge: "", image: "",
    desc: "Fine neckline embroidery on soft cotton blend. A festive look that stays comfortable all day long." },
  { id: 7, name: "Linen Blend Shirt", cat: "shirt", art: "shirt", price: 1190, old: 1450, color: "#d9cbb0", tile: "#03A4E8", badge: "NEW", image: "",
    desc: "Cool, airy linen blend that is perfect for hot Bangladeshi summers." },
  { id: 8, name: "Fleece Sweatshirt", cat: "winter", art: "sweat", price: 990, old: 1250, color: "#b9b4ab", tile: "#F5BF0A", badge: "", image: "",
    desc: "Crew-neck sweatshirt with ribbed cuffs and hem. Light, warm and easy to layer." },
  { id: 9, name: "Essential Polo", cat: "tshirt", art: "polo", price: 650, old: 800, color: "#2f4a3a", tile: "#0f766e", badge: "", image: "",
    desc: "Pique cotton polo with a clean two-button placket. A sharp alternative to a plain tee." },
  { id: 10, name: "Wool Blend Overcoat", cat: "winter", art: "coat", price: 3490, old: 4200, color: "#8a5a3b", tile: "#a16207", badge: "NEW", image: "",
    desc: "Long tailored overcoat in a warm wool blend. Notch lapels, two front pockets and a clean silhouette." },
  { id: 11, name: "Utility Jacket", cat: "winter", art: "jacket", price: 2290, old: 2790, color: "#55603f", tile: "#4c1d95", badge: "", image: "",
    desc: "Cotton twill utility jacket with chest pockets. The easy extra layer for cool evenings." },
  { id: 12, name: "Black Panjabi", cat: "panjabi", art: "panjabi", price: 1590, old: 1990, color: "#1f1f22", tile: "#334155", badge: "HOT", image: "",
    desc: "Minimal black panjabi with a mandarin collar. Bold, clean and confident." },
  { id: 13, name: "Pleated Chino Trousers", cat: "pants", art: "pants", price: 1190, old: 1490, color: "#3b3027", tile: "#57534e", badge: "", image: "",
    desc: "Relaxed pleated chinos with a tapered leg. Pairs with everything from tees to panjabi." },
  { id: 14, name: "Wide Leg Trousers", cat: "pants", art: "pants", price: 1290, old: 1590, color: "#c9c2b6", tile: "#4DB042", badge: "NEW", image: "",
    desc: "Flowing wide-leg trousers in a soft drape fabric. Comfortable and effortlessly smart." },
];

/*
  LOOKS — complete outfits shown at the top of the home page.
  items: product ids, top first, then bottom. Add as many looks as you like.
*/
const LOOKS = [
  { name: "City Winter", items: [10, 1, 13] },
  { name: "Weekend Easy", items: [11, 2, 14] },
  { name: "Smart Casual", items: [4, 9, 13] },
  { name: "Festive Edit", items: [3, 12, 14] },
];

/* THE RAIL — product ids shown hanging on the rail on the home page */
const RAIL = [10, 11, 4, 2, 6, 5, 7, 8, 13];
