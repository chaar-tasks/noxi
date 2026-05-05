// Demo data — seeds cart and wishlist in localStorage for preview
(function () {
  var DEMO_PRODUCTS = [
    {
      id: 'p1',
      name: 'Under Watch Tee — Black',
      img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80',
      price: 649,
      oldPrice: 779,
      size: 'M',
      cat: 'OVERSIZED TEES'
    },
    {
      id: 'p2',
      name: 'Invisible Eye Tee — Pink',
      img: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=400&q=80',
      price: 649,
      oldPrice: 779,
      size: 'L',
      cat: 'OVERSIZED TEES'
    },
    {
      id: 'p3',
      name: 'Long Sleeve "Pretty" Tee — White',
      img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80',
      price: 679,
      oldPrice: 849,
      size: 'S',
      cat: "WOMEN'S LONG SLEEVES"
    }
  ];

  // Seed cart (2 items) if empty
  if (!localStorage.getItem('noxe_cart')) {
    var cart = [
      { id: 'p1', name: DEMO_PRODUCTS[0].name, img: DEMO_PRODUCTS[0].img, price: DEMO_PRODUCTS[0].price, oldPrice: DEMO_PRODUCTS[0].oldPrice, size: 'M', qty: 2 },
      { id: 'p3', name: DEMO_PRODUCTS[2].name, img: DEMO_PRODUCTS[2].img, price: DEMO_PRODUCTS[2].price, oldPrice: DEMO_PRODUCTS[2].oldPrice, size: 'S', qty: 1 }
    ];
    localStorage.setItem('noxe_cart', JSON.stringify(cart));
  }

  // Seed wishlist (2 items) if empty
  if (!localStorage.getItem('noxe_wishlist')) {
    var wishlist = [
      { id: 'p1', name: DEMO_PRODUCTS[0].name, img: DEMO_PRODUCTS[0].img, price: DEMO_PRODUCTS[0].price, oldPrice: DEMO_PRODUCTS[0].oldPrice, cat: DEMO_PRODUCTS[0].cat },
      { id: 'p2', name: DEMO_PRODUCTS[1].name, img: DEMO_PRODUCTS[1].img, price: DEMO_PRODUCTS[1].price, oldPrice: DEMO_PRODUCTS[1].oldPrice, cat: DEMO_PRODUCTS[1].cat }
    ];
    localStorage.setItem('noxe_wishlist', JSON.stringify(wishlist));
  }
})();
