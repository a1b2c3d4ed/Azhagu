/* =========================================================
   cart.js  -  Shopping cart + WhatsApp ordering
   Cart is saved in localStorage as: [{ id: 1, qty: 2 }, ...]
   ========================================================= */

const CART_KEY = "fancyCollectionCart";

/* ---------- Storage ---------- */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

/* ---------- Cart actions ---------- */

// Add one piece of a product (or increase its quantity)
function addToCart(id) {
  id = Number(id);
  const cart = getCart();
  const line = cart.find(item => item.id === id);
  if (line) {
    line.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart(cart);
}

function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== Number(id)));
  renderCartPage();
}

// change = +1 or -1. If quantity reaches 0 the item is removed.
function changeQuantity(id, change) {
  const cart = getCart();
  const line = cart.find(item => item.id === Number(id));
  if (!line) return;
  line.qty += change;
  const updated = line.qty <= 0 ? cart.filter(item => item !== line) : cart;
  saveCart(updated);
  renderCartPage();
}

function clearCart() {
  saveCart([]);
  renderCartPage();
}

/* ---------- Calculations ---------- */
function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => {
    const product = getProduct(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
}

function getCartSavings() {
  return getCart().reduce((sum, item) => {
    const product = getProduct(item.id);
    return product ? sum + (product.originalPrice - product.price) * item.qty : sum;
  }, 0);
}

// Update the number on the bag icon in the navbar
function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
    el.hidden = count === 0;
  });
}

/* ---------- WhatsApp ordering ---------- */

// Builds a pre-filled WhatsApp message with items and total
function buildWhatsAppMessage() {
  const lines = getCart().map((item, i) => {
    const p = getProduct(item.id);
    if (!p) return "";
    return `${i + 1}. ${p.name} x ${item.qty} = ${formatPrice(p.price * item.qty)}`;
  }).filter(Boolean);

  return [
    `Hello ${STORE_CONFIG.name}! I would like to order:`,
    "",
    ...lines,
    "",
    `Total: ${formatPrice(getCartTotal())}`,
    "",
    "Please confirm availability and delivery details. Thank you!"
  ].join("\n");
}

function orderOnWhatsApp() {
  if (getCart().length === 0) {
    showToast("Your cart is empty");
    return;
  }
  const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
  window.open(url, "_blank", "noopener");
}

// Simple "ask about this product" link used on the homepage footer etc.
function getWhatsAppLink(text = "Hello! I have a question about your jewellery.") {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/* ---------- Cart page rendering (cart.html only) ---------- */
function renderCartPage() {
  const list = document.getElementById("cart-items");
  if (!list) return; // not on the cart page

  const cart = getCart().filter(item => getProduct(item.id));
  const summary = document.getElementById("cart-summary");
  const emptyBox = document.getElementById("cart-empty");
  const layout = document.getElementById("cart-layout");

  if (cart.length === 0) {
    layout.hidden = true;
    emptyBox.hidden = false;
    return;
  }
  layout.hidden = false;
  emptyBox.hidden = true;

  list.innerHTML = cart.map(item => {
    const p = getProduct(item.id);
    return `
      <article class="cart-item">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src=IMAGE_FALLBACK">
        <div class="cart-item-info">
          <h3>${p.name}</h3>
          <p class="muted">${p.category}</p>
          <p class="price-now">${formatPrice(p.price)} <del>${formatPrice(p.originalPrice)}</del></p>
        </div>
        <div class="qty-control" aria-label="Quantity">
          <button data-action="qty-minus" data-id="${p.id}" aria-label="Decrease quantity">&minus;</button>
          <span>${item.qty}</span>
          <button data-action="qty-plus" data-id="${p.id}" aria-label="Increase quantity">+</button>
        </div>
        <p class="line-total">${formatPrice(p.price * item.qty)}</p>
        <button class="icon-btn" data-action="remove-cart" data-id="${p.id}" aria-label="Remove ${p.name}">&times;</button>
      </article>`;
  }).join("");

  summary.innerHTML = `
    <h2>Order Summary</h2>
    <div class="summary-row"><span>Items</span><span>${getCartCount()}</span></div>
    <div class="summary-row saving"><span>You save</span><span>${formatPrice(getCartSavings())}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(getCartTotal())}</span></div>
    <p class="muted small">Delivery charges (if any) will be confirmed on WhatsApp.</p>
    <button class="btn btn-whatsapp btn-block" data-action="whatsapp-order">Order on WhatsApp</button>
    <button class="btn btn-outline btn-block" data-action="clear-cart">Clear Cart</button>`;
}
