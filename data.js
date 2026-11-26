(function() {
  'use strict';

  const defaultProducts = [
    {"id":1,"name":"Éclat Solitaire Ring","category":"Rings","sizable":true,"material":"18k Gold, Diamond","price":1240,"image":"images/product/eclat_Ring.jpeg","description":"A timeless solitaire crafted in 18k gold, featuring a brilliant-cut diamond set in a delicate claw setting.","bestseller":true},
    {"id":2,"name":"Vermeil Twist Band","category":"Rings","sizable":true,"material":"Rose Gold Vermeil","price":340,"image":"images/product/Vermeil Twist Band.jpg","description":"A graceful twisted band in warm rose gold vermeil, designed for effortless everyday elegance.","bestseller":false},
    {"id":3,"name":"Lumière Pendant Necklace","category":"Necklaces","sizable":false,"material":"14k Gold, Pearl","price":890,"image":"images/product/pendant_necklace.jpeg","description":"A single freshwater pearl suspended on a fine 14k gold chain, understated and luminous.","bestseller":true},
    {"id":4,"name":"Cascade Layered Necklace","category":"Necklaces","sizable":false,"material":"Gold Plated Brass","price":210,"image":"images/product/Cascade_Layered_Necklace.jpg","description":"Three delicately layered chains that fall in a soft cascade, perfect for stacking or wearing alone.","bestseller":false},
    {"id":5,"name":"Aria Drop Earrings","category":"Earrings","sizable":false,"material":"18k Gold, Emerald","price":1560,"image":"images/product/ariadrop.jpg","description":"Emerald-cut stones set in polished gold, designed to catch the light with every movement.","bestseller":true},
    {"id":6,"name":"Petite Pearl Studs","category":"Earrings","sizable":false,"material":"Sterling Silver, Pearl","price":95,"image":"images/product/Petite.webp","description":"Classic freshwater pearl studs in sterling silver — a quiet everyday staple.","bestseller":false},
    {"id":7,"name":"Meridian Cuff Bracelet","category":"Bracelets","sizable":true,"material":"14k Gold","price":720,"image":"images/product/meridian.webp","description":"A sculptural open cuff in solid 14k gold, minimal in form and bold in presence.","bestseller":false},
    {"id":8,"name":"Whisper Chain Bracelet","category":"Bracelets","sizable":true,"material":"Rose Gold, Diamond","price":480,"image":"images/product/whisper.jpg","description":"A fine rose gold chain with a single pavé diamond charm, light enough for daily wear.","bestseller":true},
    {"id":9,"name":"Halcyon Signet Ring","category":"Rings","sizable":true,"material":"18k Gold","price":580,"image":"images/product/halcyon.webp","description":"A modern take on the classic signet, hand-engraved and cast in solid 18k gold.","bestseller":false},
    {"id":10,"name":"Solstice Choker","category":"Necklaces","sizable":false,"material":"Gold Vermeil","price":265,"image":"images/product/solstice.jpg","description":"A structured choker with a soft curve, finished in warm gold vermeil.","bestseller":false},
    {"id":11,"name":"Nocturne Hoop Earrings","category":"Earrings","sizable":false,"material":"14k Gold","price":310,"image":"images/product/nocturne.png","description":"Sleek medium hoops in polished 14k gold — versatile from day to evening.","bestseller":true},
    {"id":12,"name":"Terra Bangle Set","category":"Bracelets","sizable":true,"material":"Mixed Metal","price":195,"image":"images/product/terra.jpg","description":"A set of three slim bangles in gold, rose gold, and silver tones, designed to be stacked.","bestseller":false}
  ];

  let productsData = defaultProducts;

  function saveCart(cart) {
    localStorage.setItem('aurelia-cart', JSON.stringify(cart));
    document.dispatchEvent(new CustomEvent('cart-updated'));
  }

  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem('aurelia-wishlist')) || [];
    } catch(e) { return []; }
  }

  function saveWishlist(wishlist) {
    localStorage.setItem('aurelia-wishlist', JSON.stringify(wishlist));
    document.dispatchEvent(new CustomEvent('wishlist-updated'));
  }

  window.Store = {
    getProducts: function() {
      return productsData;
    },
    getProductById: function(id) {
      return productsData.find(p => p.id == id);
    },
    getProductsByCategory: function(category) {
      return productsData.filter(p => p.category.toLowerCase() === category.toLowerCase());
    },
    getBestsellers: function() {
      return productsData.filter(p => p.bestseller === true);
    },
    filterProducts: function({category, metal, priceRange, gemstone}) {
      let filtered = productsData;
      if (category && category !== 'All') {
        filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
      }
      if (metal && metal !== 'All') {
        filtered = filtered.filter(p => p.material.toLowerCase().includes(metal.toLowerCase()));
      }
      if (gemstone && gemstone !== 'All') {
        filtered = filtered.filter(p => p.material.toLowerCase().includes(gemstone.toLowerCase()));
      }
      if (priceRange && priceRange !== 'All') {
        if (priceRange === 'under-300') filtered = filtered.filter(p => p.price < 300);
        else if (priceRange === '300-700') filtered = filtered.filter(p => p.price >= 300 && p.price <= 700);
        else if (priceRange === '700-1000') filtered = filtered.filter(p => p.price >= 700 && p.price <= 1000);
        else if (priceRange === 'over-1000') filtered = filtered.filter(p => p.price > 1000);
      }
      return filtered;
    },
    sortProducts: function(products, sortKey) {
      let sorted = [...products];
      if (sortKey === 'price-asc') sorted.sort((a, b) => a.price - b.price);
      else if (sortKey === 'price-desc') sorted.sort((a, b) => b.price - a.price);
      else if (sortKey === 'bestselling') sorted.sort((a, b) => (a.bestseller === b.bestseller ? 0 : a.bestseller ? -1 : 1));
      else if (sortKey === 'newest') sorted.sort((a, b) => b.id - a.id);
      return sorted;
    },
    getRelatedProducts: function(productId, count) {
      const product = this.getProductById(productId);
      if (!product) return [];
      const related = productsData.filter(p => p.category === product.category && p.id != productId);
      return related.slice(0, count);
    },
    getCart: function() {
      try {
        return JSON.parse(localStorage.getItem('aurelia-cart')) || [];
      } catch (e) {
        return [];
      }
    },
    addToCart: function(product, qty, size) {
      if (!product) return;
      const cart = this.getCart();
      const existingItem = cart.find(item => item.product.id === product.id && item.size === size);
      if (existingItem) {
        existingItem.qty += (qty || 1);
      } else {
        cart.push({product, qty: (qty || 1), size});
      }
      saveCart(cart);
    },
    removeFromCart: function(index) {
      const cart = this.getCart();
      cart.splice(index, 1);
      saveCart(cart);
    },
    updateCartQty: function(index, qty) {
      const cart = this.getCart();
      if (cart[index]) {
        cart[index].qty = qty;
        saveCart(cart);
      }
    },
    getCartTotal: function() {
      return this.getCart().reduce((total, item) => total + (item.product.price * item.qty), 0);
    },
    getCartCount: function() {
      return this.getCart().reduce((count, item) => count + item.qty, 0);
    },
    clearCart: function() {
      saveCart([]);
    },
    getWishlist: getWishlist,
    toggleWishlist: function(productId) {
      let wishlist = getWishlist();
      const index = wishlist.indexOf(productId);
      let added = false;
      if (index > -1) {
        wishlist.splice(index, 1);
      } else {
        wishlist.push(productId);
        added = true;
      }
      saveWishlist(wishlist);
      return added;
    },
    isInWishlist: function(productId) {
      return getWishlist().includes(productId);
    },
    formatPrice: function(price) {
      if (typeof price !== 'number') price = Number(price) || 0;
      return '₹' + price.toLocaleString('en-IN');
    },
    productAlt: function(product) {
      if (!product) return 'Aurelia & Co. Jewelry';
      return product.name + ', ' + product.material;
    }
  };

  // Broadcast products-loaded immediately
  document.addEventListener('DOMContentLoaded', function() {
    document.dispatchEvent(new CustomEvent('products-loaded'));
    
    // Optionally fetch products.json if server environment allows
    fetch('products.json')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          productsData = data;
          document.dispatchEvent(new CustomEvent('products-loaded'));
        }
      })
      .catch(() => {
        // Fallback to defaultProducts already active
      });
  });

})();
