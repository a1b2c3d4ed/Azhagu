/* =========================================================
   main.js  -  Page behaviour: navigation, product grids,
   search, category filter, toast, drawers, animations.
   Loaded LAST (after products.js, wishlist.js, cart.js).
   ========================================================= */

/* ---------- Product card template ---------- */
function productCardHTML(p) {
  const discount = getDiscountPercent(p);
  return `
    <article class="product-card reveal">
      <div class="product-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" width="600" height="600"
             onerror="this.onerror=null;this.src=IMAGE_FALLBACK">
        <span class="badge">${discount}% OFF</span>
        ${p.isNew ? '<span class="badge badge-new">New</span>' : ""}
        <button class="wish-btn" data-action="wishlist" data-id="${p.id}"
                aria-label="Add to wishlist" aria-pressed="false">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.4 2.6 4.5 6.3 4.5c2.1 0 3.7 1.1 5.7 3.3 2-2.2 3.6-3.3 5.7-3.3 3.7 0 5.5 3.9 3.9 7.3C19.5 16.4 12 21 12 21z"/></svg>
        </button>
      </div>
      <div class="product-body">
        <p class="product-cat">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">
          <strong>${formatPrice(p.price)}</strong>
          <del>${formatPrice(p.originalPrice)}</del>
          <span class="discount">${discount}% off</span>
        </p>
        <button class="btn btn-block" data-action="add-cart" data-id="${p.id}">Add to Cart</button>
      </div>
    </article>`;
}

// Draw a list of products into a container element
function renderProducts(container, list) {
  if (!container) return;
  if (list.length === 0) {
    container.innerHTML = `<p class="empty-note wide">No products found. Try a different search or category.</p>`;
    return;
  }
  container.innerHTML = list.map(productCardHTML).join("");
  syncWishlistButtons();
  observeReveals();
}

/* ---------- Toast (small popup message) ---------- */
let toastTimer;
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- Mobile navigation ---------- */
function initNavigation() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    document.body.classList.toggle("no-scroll", open);
  });

  // Close the menu after tapping a link
  menu.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", false);
      document.body.classList.remove("no-scroll");
    })
  );
}

/* ---------- Announcement bar (rotating messages) ---------- */
function initAnnouncement() {
  const el = document.getElementById("announcement-text");
  if (!el) return;
  const messages = [
    "Special Offer! Get 10% OFF on Your First Purchase.",
    "Order easily on WhatsApp — quick & friendly service.",
    "New arrivals added every week. Shop now!"
  ];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % messages.length;
    el.classList.add("fade");
    setTimeout(() => {
      el.textContent = messages[i];
      el.classList.remove("fade");
    }, 350);
  }, 4000);
}

/* ---------- Search panel ---------- */
function initSearch() {
  const openBtn = document.getElementById("search-toggle");
  const panel = document.getElementById("search-panel");
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  if (!openBtn || !panel) return;

  openBtn.addEventListener("click", () => {
    const open = panel.classList.toggle("open");
    openBtn.setAttribute("aria-expanded", open);
    if (open) input.focus();
  });

  // On the shop page we filter live; elsewhere we go to the shop page
  form.addEventListener("submit", e => {
    e.preventDefault();
    const q = input.value.trim();
    if (document.body.dataset.page === "shop") {
      shopState.query = q;
      applyShopFilters();
    } else {
      window.location.href = "shop.html?q=" + encodeURIComponent(q);
    }
  });

  input.addEventListener("input", () => {
    if (document.body.dataset.page === "shop") {
      shopState.query = input.value.trim();
      applyShopFilters();
    }
  });
}

/* ---------- Shop page: search + category filter ---------- */
const shopState = { query: "", category: "All" };

function applyShopFilters() {
  const q = shopState.query.toLowerCase();
  const results = PRODUCTS.filter(p =>
    (shopState.category === "All" || p.category === shopState.category) &&
    p.name.toLowerCase().includes(q)
  );
  renderProducts(document.getElementById("shop-grid"), results);

  const count = document.getElementById("result-count");
  if (count) count.textContent = `${results.length} product${results.length === 1 ? "" : "s"}`;

  document.querySelectorAll(".filter-chip").forEach(chip =>
    chip.classList.toggle("active", chip.dataset.category === shopState.category)
  );
}

function initShopPage() {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;

  // Build the filter buttons from the product data
  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];
  document.getElementById("filter-bar").innerHTML = categories
    .map(c => `<button class="filter-chip" data-category="${c}">${c}</button>`).join("");

  // Read ?q= and ?category= from the web address
  const params = new URLSearchParams(window.location.search);
  shopState.query = params.get("q") || "";
  const cat = params.get("category");
  if (cat && categories.includes(cat)) shopState.category = cat;
  document.getElementById("search-input").value = shopState.query;

  document.getElementById("filter-bar").addEventListener("click", e => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    shopState.category = chip.dataset.category;
    applyShopFilters();
  });

  applyShopFilters();
}

/* ---------- Homepage sections ---------- */
function initHomePage() {
  const catGrid = document.getElementById("category-grid");
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(c => `
      <a class="category-card reveal" href="shop.html?category=${encodeURIComponent(c.name)}">
        <img src="${c.image}" alt="${c.name}" loading="lazy" width="400" height="500"
             onerror="this.onerror=null;this.src=IMAGE_FALLBACK">
        <span class="category-name">${c.name}</span>
      </a>`).join("");
  }
  renderProducts(document.getElementById("featured-grid"), PRODUCTS.filter(p => !p.isNew));
  renderProducts(document.getElementById("new-grid"), PRODUCTS.filter(p => p.isNew).slice(0, 4));
}

/* ---------- Wishlist slide-in drawer ---------- */
function openDrawer(open) {
  const drawer = document.getElementById("wishlist-drawer");
  const overlay = document.getElementById("overlay");
  if (!drawer) return;
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
  document.body.classList.toggle("no-scroll", open);
  if (open) renderWishlistDrawer();
}

/* ---------- Scroll reveal animation (subtle) ---------- */
let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}

/* ---------- One click handler for all buttons (event delegation) ---------- */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const id = btn.dataset.id;

  switch (btn.dataset.action) {
    case "add-cart":
      addToCart(id);
      showToast(`${getProduct(id).name} added to cart`);
      break;
    case "wishlist": {
      const added = toggleWishlist(id);
      showToast(added ? "Added to wishlist" : "Removed from wishlist");
      break;
    }
    case "qty-plus":      changeQuantity(id, +1); break;
    case "qty-minus":     changeQuantity(id, -1); break;
    case "remove-cart":   removeFromCart(id); break;
    case "clear-cart":    clearCart(); break;
    case "whatsapp-order": orderOnWhatsApp(); break;
    case "open-wishlist": openDrawer(true); break;
    case "close-drawer":  openDrawer(false); break;
  }
});

// Escape key closes the drawer
document.addEventListener("keydown", e => {
  if (e.key === "Escape") openDrawer(false);
});

/* ---------- Start everything when the page is ready ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initAnnouncement();
  initSearch();
  initHomePage();
  initShopPage();
  renderCartPage();
  updateCartBadge();
  updateWishlistBadge();
  syncWishlistButtons();
  observeReveals();

  // Fill the footer year and WhatsApp links
  document.querySelectorAll(".year").forEach(el => (el.textContent = new Date().getFullYear()));
  document.querySelectorAll("[data-whatsapp]").forEach(a => (a.href = getWhatsAppLink()));
  document.querySelectorAll("[data-instagram]").forEach(a => (a.href = STORE_CONFIG.instagramUrl));
});
