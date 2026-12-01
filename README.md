# Fancy Collection – Frontend Jewellery Website

Pure HTML, CSS and Vanilla JavaScript. No backend, no frameworks.

## Run it locally with VS Code

1. Install VS Code from https://code.visualstudio.com
2. Unzip the project, then in VS Code choose **File > Open Folder** and pick `Fancy-Collection`.
3. Open the **Extensions** panel (Ctrl+Shift+X), search for **Live Server** (by Ritwick Dey) and click Install.
4. Right-click `index.html` and choose **Open with Live Server**. The site opens in your browser and refreshes whenever you save a file.

(You can also just double-click `index.html`, but Live Server is better.)

## Set your WhatsApp number

Open `js/products.js` and edit `STORE_CONFIG` at the top:

```js
whatsappNumber: "919876543210",   // country code + number, digits only
instagramUrl: "https://www.instagram.com/your_page/",
```

## Add or change products

All products are in the `PRODUCTS` list in `js/products.js`. Copy one line, give it a new `id`,
and change the name, category, prices and image. Use your own photos by saving them in
`assets/images/` and setting `image: "assets/images/my-photo.jpg"`.

## Files

| File | Purpose |
|------|---------|
| index.html / shop.html / cart.html | The three pages |
| css/style.css | Colours, layout, components |
| css/responsive.css | Tablet and mobile layout |
| js/products.js | Store settings + product data |
| js/cart.js | Cart, totals, WhatsApp order |
| js/wishlist.js | Wishlist |
| js/main.js | Menu, search, filters, product cards |
