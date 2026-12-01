/* =========================================================
   wishlist.js  -  Wishlist logic (saved in localStorage)
   ========================================================= */

const WISHLIST_KEY = "fancyCollectionWishlist";

// Read wishlist (array of product ids) from localStorage
function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
}

function isInWishlist(id) {
  return getWishlist().includes(Number(id));
}

// Add the product if missing, remove it if already there
function toggleWishlist(id) {
  id = Number(id);
  let list = getWishlist();
  let added;
  if (list.includes(id)) {
    list = list.filter(x => x !== id);
    added = false;
  } else {
    list.push(id);
    added = true;
  }
  saveWishlist(list);
  updateWishlistBadge();
  syncWishlistButtons();
  renderWishlistDrawer();
  return added;
}

// Update the number on the heart icon in the navbar
function updateWishlistBadge() {
  const count = getWishlist().length;
  document.querySelectorAll(".wishlist-count").forEach(el => {
    el.textContent = count;
    el.hidden = count === 0;
  });
}

// Make every heart button on the page match the saved wishlist
function syncWishlistButtons() {
  document.querySelectorAll("[data-action='wishlist']").forEach(btn => {
    const active = isInWishlist(btn.dataset.id);
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active);
    btn.setAttribute("aria-label", active ? "Remove from wishlist" : "Add to wishlist");
  });
}

// Fill the slide-in wishlist panel
function renderWishlistDrawer() {
  const box = document.getElementById("wishlist-items");
  if (!box) return;
  const items = getWishlist().map(getProduct).filter(Boolean);

  if (items.length === 0) {
    box.innerHTML = `<p class="empty-note">Your wishlist is empty.<br>Tap the heart on any product to save it here.</p>`;
    return;
  }

  box.innerHTML = items.map(p => `
    <div class="mini-item">
      <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src=IMAGE_FALLBACK">
      <div class="mini-info">
        <h4>${p.name}</h4>
        <p>${formatPrice(p.price)}</p>
        <button class="btn btn-small" data-action="add-cart" data-id="${p.id}">Add to Cart</button>
      </div>
      <button class="icon-btn mini-remove" data-action="wishlist" data-id="${p.id}" aria-label="Remove from wishlist">&times;</button>
    </div>`).join("");
}
