/* =========================================================
   products.js  -  Store settings + product data
   Loaded FIRST on every page.
   ========================================================= */

/* ---------- STORE SETTINGS (edit only here) ---------- */
const STORE_CONFIG = {
  name: "Fancy Collection",
  // WhatsApp number with country code, digits only (no +, spaces or dashes).
  // Example: 919876543210  =  +91 98765 43210
  whatsappNumber: "919876543210",
  instagramUrl: "https://www.instagram.com/",
  currency: "₹"
};

/* ---------- IMAGE HELPERS ----------
   Photos below are loaded from Unsplash (royalty-free).
   To use your own photos instead, put them in assets/images/
   and change the `image` value, e.g. "assets/images/jimikki-1.jpg".
   If any image fails to load, a pretty placeholder is shown instead. */
const img = (id, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

/* ---------- CATEGORIES (cards on the homepage) ---------- */
const CATEGORIES = [
  { name: "Jimikki",          image: img("photo-1535632066927-ab7c9ab60908") },
  { name: "Earrings",         image: img("photo-1599643478518-a784e5dc4c8f") },
  { name: "Bangles",          image: img("photo-1611591437281-460bfbe1220a") },
  { name: "Necklaces",        image: img("photo-1515562141207-7a88fb7ce338") },
  { name: "Bracelets",        image: img("photo-1573408301185-9146fe634ad0") },
  { name: "Hair Accessories", image: img("photo-1617038220319-276d3cfab638") }
];

/* ---------- PRODUCTS ----------
   price         = selling price (what the customer pays)
   originalPrice = price before discount (discount % is calculated automatically)
   isNew         = true  ->  appears in "New Arrivals"
   ------------------------------------------------ */
const PRODUCTS = [
  // ----- Featured products -----
  { id: 1, name: "Traditional Gold-Plated Jimikki", category: "Jimikki",   price: 299, originalPrice: 399, image: img("photo-1535632066927-ab7c9ab60908"), isNew: false },
  { id: 2, name: "Pearl Drop Earrings",             category: "Earrings",  price: 199, originalPrice: 249, image: img("photo-1599643478518-a784e5dc4c8f"), isNew: false },
  { id: 3, name: "Antique Temple Earrings",         category: "Earrings",  price: 349, originalPrice: 499, image: img("photo-1605100804763-247f67b3557e"), isNew: false },
  { id: 4, name: "Rose Gold Bangles",               category: "Bangles",   price: 399, originalPrice: 599, image: img("photo-1611591437281-460bfbe1220a"), isNew: false },
  { id: 5, name: "Korean Minimal Earrings",         category: "Earrings",  price: 149, originalPrice: 199, image: img("photo-1630019852942-f89202989a59"), isNew: false },
  { id: 6, name: "Traditional Stone Necklace",      category: "Necklaces", price: 599, originalPrice: 899, image: img("photo-1515562141207-7a88fb7ce338"), isNew: false },
  { id: 7, name: "Floral Design Earrings",          category: "Earrings",  price: 249, originalPrice: 349, image: img("photo-1588444837495-c6cfeb53f32d"), isNew: false },
  { id: 8, name: "Stylish Bracelet",                category: "Bracelets", price: 199, originalPrice: 299, image: img("photo-1573408301185-9146fe634ad0"), isNew: false },

  // ----- New arrivals -----
  { id: 9,  name: "Kundan Choker Necklace",   category: "Necklaces",        price: 799, originalPrice: 1099, image: img("photo-1602173574767-37ac01994b2a"), isNew: true },
  { id: 10, name: "Pearl Hair Clip Set",      category: "Hair Accessories", price: 179, originalPrice: 249,  image: img("photo-1617038220319-276d3cfab638"), isNew: true },
  { id: 11, name: "Oxidised Silver Jhumka",   category: "Jimikki",          price: 279, originalPrice: 379,  image: img("photo-1576022162998-2c9bdac4b25d"), isNew: true },
  { id: 12, name: "Layered Gold Chain",       category: "Chains",           price: 449, originalPrice: 649,  image: img("photo-1611085583191-a3b181a88401"), isNew: true },
  { id: 13, name: "Glass Bangles Set (12)",   category: "Bangles",          price: 249, originalPrice: 349,  image: img("photo-1601121141461-9d6647bca1ed"), isNew: true },
  { id: 14, name: "Meenakari Bracelet",       category: "Bracelets",        price: 329, originalPrice: 449,  image: img("photo-1611652022419-a9419f74343d"), isNew: true },
  { id: 15, name: "Satin Scrunchie Set",      category: "Hair Accessories", price: 129, originalPrice: 179,  image: img("photo-1522337360788-8b13dee7a37e"), isNew: true },
  { id: 16, name: "Chandbali Earrings",       category: "Earrings",         price: 379, originalPrice: 529,  image: img("photo-1630019852942-f89202989a59"), isNew: true }
];

/* ---------- Small helpers used everywhere ---------- */

// Find one product by its id
function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

// Discount percentage, e.g. 25
function getDiscountPercent(product) {
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}

// Format a number as Indian Rupees, e.g. 1299 -> ₹1,299
function formatPrice(amount) {
  return STORE_CONFIG.currency + Number(amount).toLocaleString("en-IN");
}

// Inline placeholder used if an image can't load (shown by onerror in HTML)
const IMAGE_FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>
       <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
         <stop offset='0' stop-color='#f8e1e4'/><stop offset='1' stop-color='#e8c1b0'/>
       </linearGradient></defs>
       <rect width='600' height='600' fill='url(#g)'/>
       <text x='300' y='330' font-size='120' text-anchor='middle' fill='#b76e79'>&#10022;</text>
     </svg>`
  );
