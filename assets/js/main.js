// Lazy load all non-hero images
document.querySelectorAll('img:not(.hero-bg img):not(.footer-logo):not(.nav-inner .logo img)').forEach(function(img) {
  if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
  if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
});

// Make product card image + name clickable → product.html
document.querySelectorAll('.product-card').forEach(function(card) {
  var img  = card.querySelector('.product-img-wrap img');
  var name = card.querySelector('.product-name');

  [img, name].forEach(function(el) {
    if (!el) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function(e) {
      // don't fire if user clicked a button inside the card
      if (e.target.closest('button')) return;
      window.location.href = 'product.html';
    });
  });
});

// Countdown Timer
(function () {
  const end = new Date().getTime() + 23 * 60 * 60 * 1000 + 45 * 60 * 1000;
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    const diff = end - new Date().getTime();
    if (diff <= 0) return;
    document.getElementById('hours').textContent = pad(Math.floor(diff / 3600000));
    document.getElementById('minutes').textContent = pad(Math.floor((diff % 3600000) / 60000));
    document.getElementById('seconds').textContent = pad(Math.floor((diff % 60000) / 1000));
  }
  tick();
  setInterval(tick, 1000);
})();

// Wishlist toggle
document.querySelectorAll('.btn-wish-toggle').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const active = this.classList.toggle('active');
    const path = this.querySelector('path');
    if (path) path.setAttribute('fill', active ? '#e53e3e' : 'none');
    if (path) path.setAttribute('stroke', active ? '#e53e3e' : 'currentColor');
  });
});

// Size badge — one active per card
document.querySelectorAll('.size-badges').forEach(group => {
  const badges = group.querySelectorAll('.size-badge');
  // set first as active by default
  if (badges.length) badges[0].classList.add('active');
  badges.forEach(badge => {
    badge.addEventListener('click', function () {
      badges.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

// Cart is handled by cart.js
