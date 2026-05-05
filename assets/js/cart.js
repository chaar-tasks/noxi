(function () {
  // ── PROMO BAR ──────────────────────────────────────────────────────────────
  function renderPromoBar() {
    if (document.getElementById('promo-bar')) return; // already rendered
    var banners = [];
    try { banners = JSON.parse(localStorage.getItem('virex_banners') || '[]'); } catch(e) {}
    if (!banners.length) {
      // fallback default
      banners = [{ id: 'b1', type: 'promo', title: 'FLASH SALE — UP TO 30% OFF', subtitle: 'Use code NOXE30', cta: 'SHOP NOW', ctaLink: 'oversized-tees.html', color: '#e53e3e', active: true }];
    }
    var promo = banners.find(function(b) { return b.type === 'promo' && b.active; });
    if (!promo) return;
    var bar = document.createElement('div');
    bar.id = 'promo-bar';
    bar.className = 'promo-bar';
    bar.style.background = promo.color;
    bar.innerHTML =
      '<div class="promo-bar-inner"><span class="promo-bar-text">' + promo.title +
      (promo.subtitle ? ' &nbsp;·&nbsp; <strong>' + promo.subtitle + '</strong>' : '') +
      '</span><a href="' + (promo.ctaLink || '#') + '" class="promo-bar-cta">' + (promo.cta || 'SHOP NOW') + ' →</a></div>' +
      '<button class="promo-bar-close" aria-label="Close" onclick="(function(b){b.style.display=\'none\';var n=document.querySelector(\'.navbar\');if(n)n.style.top=\'0\';})(this.parentElement)">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>';
    document.body.insertBefore(bar, document.body.firstChild);
    var navbar = document.querySelector('.navbar');
    if (navbar) navbar.style.top = '38px';
  }

  // Run after DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderPromoBar);
  } else {
    renderPromoBar();
  }

  // ── CART DRAWER ────────────────────────────────────────────────────────────
  if (!document.getElementById('cart-drawer')) {
    var html =
      '<div class="cart-overlay" id="cart-overlay"></div>' +
      '<div class="cart-drawer" id="cart-drawer">' +
        '<div class="cart-drawer-header">' +
          '<h3><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> YOUR CART</h3>' +
          '<button class="cart-close-btn" id="cart-close" aria-label="Close cart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' +
        '</div>' +
        '<div class="cart-drawer-body" id="cart-drawer-body">' +
          '<div class="cart-items" id="cart-items"></div>' +
          '<div class="cart-empty-state" id="cart-empty-state">' +
            '<svg class="cart-empty-icon" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
            '<p class="cart-empty-text">Your cart is empty.</p>' +
          '</div>' +
        '</div>' +
        '<div class="cart-drawer-footer" id="cart-drawer-footer" style="display:none;">' +
          '<div class="cart-subtotal-row"><span>Subtotal</span><span id="cart-subtotal">EGP 0</span></div>' +
          '<p class="cart-shipping-note">Shipping calculated at checkout</p>' +
          '<a href="checkout.html" class="btn btn-gold cart-checkout-btn">CHECKOUT</a>' +
          '<button class="cart-continue-btn" id="cart-continue">CONTINUE SHOPPING</button>' +
        '</div>' +
      '</div>';
    document.body.insertAdjacentHTML('beforeend', html);
  }

  var overlay     = document.getElementById('cart-overlay');
  var drawer      = document.getElementById('cart-drawer');
  var closeBtn    = document.getElementById('cart-close');
  var continueBtn = document.getElementById('cart-continue');
  var cartIcon    = document.querySelector('.nav-icon[aria-label="Cart"]');
  var cartItemsEl = document.getElementById('cart-items');
  var cartEmptyEl = document.getElementById('cart-empty-state');
  var cartFooterEl= document.getElementById('cart-drawer-footer');
  var cartSubtotalEl = document.getElementById('cart-subtotal');
  var cartBadgeEl = document.getElementById('cart-count');

  var cart = JSON.parse(localStorage.getItem('noxe_cart') || '[]');

  function saveCart() { localStorage.setItem('noxe_cart', JSON.stringify(cart)); }

  function updateBadge() {
    var total = cart.reduce(function(s, i) { return s + i.qty; }, 0);
    if (cartBadgeEl) { cartBadgeEl.textContent = total; cartBadgeEl.style.display = total ? '' : 'none'; }
    // also update any cart icon badge
    var badges = document.querySelectorAll('.cart-badge');
    badges.forEach(function(b) { b.textContent = total; b.style.display = total ? '' : 'none'; });
  }

  function openCart() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCart() {
    if (!cartItemsEl) return;
    cartItemsEl.innerHTML = '';

    if (cart.length === 0) {
      if (cartEmptyEl) cartEmptyEl.style.display = 'flex';
      if (cartFooterEl) cartFooterEl.style.display = 'none';
      updateBadge();
      return;
    }

    if (cartEmptyEl) cartEmptyEl.style.display = 'none';
    if (cartFooterEl) cartFooterEl.style.display = 'flex';

    var subtotal = 0;
    cart.forEach(function(item, idx) {
      subtotal += item.price * item.qty;
      var el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML =
        '<div class="cart-item-img"><img src="' + item.img + '" alt="' + item.name + '" /></div>' +
        '<div class="cart-item-info">' +
          '<p class="cart-item-name">' + item.name + '</p>' +
          '<p class="cart-item-variant">' + (item.size || 'M') + ' / Default</p>' +
          '<div class="cart-item-price-row">' +
            '<span class="cart-item-price">EGP ' + item.price + '</span>' +
            (item.oldPrice ? '<span class="cart-item-price-old">EGP ' + item.oldPrice + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="cart-item-actions">' +
          '<button class="cart-item-remove" data-idx="' + idx + '">Remove</button>' +
          '<div class="cart-item-qty">' +
            '<button class="cart-qty-btn" data-idx="' + idx + '" data-action="minus">−</button>' +
            '<span class="cart-qty-num">' + item.qty + '</span>' +
            '<button class="cart-qty-btn" data-idx="' + idx + '" data-action="plus">+</button>' +
          '</div>' +
        '</div>';
      cartItemsEl.appendChild(el);
    });

    if (cartSubtotalEl) cartSubtotalEl.textContent = 'EGP ' + subtotal;
    updateBadge();

    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(function(btn) {
      btn.addEventListener('click', function() {
        cart.splice(parseInt(this.dataset.idx), 1);
        saveCart(); renderCart();
      });
    });

    cartItemsEl.querySelectorAll('.cart-qty-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx = parseInt(this.dataset.idx);
        if (this.dataset.action === 'plus') { cart[idx].qty++; }
        else { cart[idx].qty--; if (cart[idx].qty <= 0) cart.splice(idx, 1); }
        saveCart(); renderCart();
      });
    });
  }

  // Add to cart from product cards (quick add button)
  document.querySelectorAll('.product-card-icons .icon-btn:last-child').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      var card = this.closest('.product-card');
      if (!card) return;
      var name = (card.querySelector('.product-name') || {}).textContent || 'Product';
      var img  = (card.querySelector('.product-img-wrap img') || {}).src || '';
      var priceText    = (card.querySelector('.price-new') || {}).textContent || '0';
      var oldPriceText = (card.querySelector('.price-old') || {}).textContent || '';
      var price    = parseInt(priceText.replace(/[^0-9]/g, ''));
      var oldPrice = parseInt(oldPriceText.replace(/[^0-9]/g, '')) || null;
      var existing = cart.find(function(i) { return i.name === name; });
      if (existing) { existing.qty++; } else { cart.push({ name: name, img: img, price: price, oldPrice: oldPrice, qty: 1 }); }
      saveCart(); renderCart(); openCart();
    });
  });

  if (cartIcon) cartIcon.addEventListener('click', function(e) { e.preventDefault(); openCart(); });
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  if (overlay)  overlay.addEventListener('click', closeCart);
  if (continueBtn) continueBtn.addEventListener('click', closeCart);

  renderCart();
})();
