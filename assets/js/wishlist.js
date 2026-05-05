(function () {
  const grid = document.getElementById('wishlist-grid');
  const empty = document.getElementById('wishlist-empty');
  const countEl = document.getElementById('wishlist-count');

  var wishlist = JSON.parse(localStorage.getItem('noxe_wishlist') || '[]');

  function saveWishlist() { localStorage.setItem('noxe_wishlist', JSON.stringify(wishlist)); }

  function renderWishlist() {
    if (!grid) return;
    grid.innerHTML = '';

    if (wishlist.length === 0) {
      grid.style.display = 'none';
      if (empty) empty.style.display = 'flex';
      if (countEl) countEl.style.display = 'none';
      return;
    }

    grid.style.display = 'grid';
    if (empty) empty.style.display = 'none';
    if (countEl) { countEl.textContent = wishlist.length; countEl.style.display = ''; }

    wishlist.forEach(function (item, idx) {
      var card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML =
        '<div class="product-img-wrap">' +
          '<img src="' + item.img + '" alt="' + item.name + '" loading="lazy" />' +
          '<span class="badge-new">NEW</span>' +
          '<div class="product-card-icons">' +
            '<button class="icon-btn btn-wish-toggle active" data-idx="' + idx + '" aria-label="Remove from wishlist">' +
              '<svg viewBox="0 0 24 24" fill="#e53e3e" stroke="#e53e3e" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
            '</button>' +
            '<button class="icon-btn btn-add-cart" data-idx="' + idx + '" aria-label="Add to cart">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<p class="product-name">' + item.name + '</p>' +
        '<span class="product-cat">' + item.cat + '</span>' +
        '<div class="product-price">' +
          '<span class="price-new">EGP ' + item.price + '</span>' +
          (item.oldPrice ? '<span class="price-old">EGP ' + item.oldPrice + '</span>' : '') +
        '</div>' +
        '<div class="size-badges"><span class="size-badge">S</span><span class="size-badge">M</span><span class="size-badge">L</span><span class="size-badge">XL</span></div>';

      grid.appendChild(card);
    });

    // Remove from wishlist
    grid.querySelectorAll('.btn-wish-toggle').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var idx = parseInt(this.dataset.idx);
        wishlist.splice(idx, 1);
        saveWishlist();
        renderWishlist();
      });
    });

    // Add to cart from wishlist
    grid.querySelectorAll('.btn-add-cart').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var idx = parseInt(this.dataset.idx);
        var item = wishlist[idx];
        var cart = JSON.parse(localStorage.getItem('noxe_cart') || '[]');
        var existing = cart.find(function (i) { return i.name === item.name; });
        if (existing) { existing.qty++; } else { cart.push({ name: item.name, img: item.img, price: item.price, oldPrice: item.oldPrice, qty: 1 }); }
        localStorage.setItem('noxe_cart', JSON.stringify(cart));
        // visual feedback
        btn.style.color = '#c9a84c';
        setTimeout(function () { btn.style.color = ''; }, 800);
      });
    });
  }

  renderWishlist();
})();
