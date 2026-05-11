'use strict';

// ─── CART STATE ──────────────────────────────────────────────────────────────

const PACK_SIZE = 10; // units per kit — minimum enforced by model

const PRODUCT_META = {
  spirulina: { icon: '🌊', iconClass: 'spirulina', detail: '10 × 60 cápsulas' },
  matcha:    { icon: '🍵', iconClass: 'matcha',    detail: '10 × 30 sobres'   },
  nad:       { icon: '⚡', iconClass: 'nad',        detail: '10 × 60 cápsulas' },
};

let cart = JSON.parse(localStorage.getItem('gtr_cart') || '[]');

function saveCart() {
  localStorage.setItem('gtr_cart', JSON.stringify(cart));
}

function getItem(id) {
  return cart.find(i => i.id === id);
}

function addToCart(id, name, price) {
  const existing = getItem(id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price: Number(price), qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`✓ ${name.split('·')[0].trim()} agregado`);
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = getItem(id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

// ─── RENDER ──────────────────────────────────────────────────────────────────

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer    = document.getElementById('cartFooter');
  const totalEl   = document.getElementById('cartTotal');
  const countEl   = document.getElementById('cartCount');

  const totalCount = cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = totalCount;
  countEl.classList.toggle('visible', totalCount > 0);

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-drawer__empty">Tu carrito está vacío.</p>';
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  totalEl.textContent = `USD ${cartTotal()}`;

  container.innerHTML = cart.map(item => {
    const meta = PRODUCT_META[item.id] || { icon: '📦', iconClass: '', detail: '' };
    return `
      <div class="cart-item">
        <div class="cart-item__icon cart-item__icon--${meta.iconClass}">${meta.icon}</div>
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__detail">${meta.detail} · ${PACK_SIZE * item.qty} unidades totales</div>
          <div class="cart-item__controls">
            <button class="cart-item__qty-btn" data-action="dec" data-id="${item.id}" aria-label="Reducir cantidad">−</button>
            <span class="cart-item__qty">${item.qty}</span>
            <button class="cart-item__qty-btn" data-action="inc" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
            <button class="cart-item__remove" data-action="remove" data-id="${item.id}">Eliminar</button>
          </div>
        </div>
        <div class="cart-item__price">USD ${item.price * item.qty}</div>
      </div>
    `;
  }).join('');
}

// ─── CART DRAWER ─────────────────────────────────────────────────────────────

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ─── TOAST ────────────────────────────────────────────────────────────────────

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// ─── CHECKOUT (stub) ─────────────────────────────────────────────────────────

function handleCheckout() {
  if (cart.length === 0) return;
  // In production: redirect to Shopify checkout URL with cart params,
  // or call the Storefront API to create a checkout session.
  showToast('Redirigiendo al pago seguro...');
  setTimeout(() => {
    alert(`Checkout GTR\n\nTotal: USD ${cartTotal()}\nKits: ${cart.map(i => `${i.name} ×${i.qty}`).join(', ')}\n\n→ Conectar con Shopify Storefront API o pasarela de pago.`);
  }, 500);
}

// ─── EVENT DELEGATION ─────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderCart();

  // Add to cart buttons
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price);
    });
  });

  // Cart open/close
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);

  // Checkout
  document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);

  // Cart item actions (delegated)
  document.getElementById('cartItems').addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === 'inc')    changeQty(id,  1);
    if (action === 'dec')    changeQty(id, -1);
    if (action === 'remove') removeFromCart(id);
  });

  // Keyboard: close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
  });
});
