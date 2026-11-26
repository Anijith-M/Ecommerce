// app.js — Shared site-wide JavaScript for Aurelia & Co.

(function() {
  'use strict';

  // ==========================================
  // Navbar scroll behavior
  // ==========================================
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const isHeroPage = document.querySelector('.hero');
    
    if (isHeroPage) {
      navbar.classList.add('navbar--transparent');
    } else {
      navbar.classList.add('navbar--solid');
    }

    window.addEventListener('scroll', function() {
      if (!isHeroPage) return;
      if (window.scrollY > 80) {
        navbar.classList.remove('navbar--transparent');
        navbar.classList.add('navbar--solid');
      } else {
        navbar.classList.remove('navbar--solid');
        navbar.classList.add('navbar--transparent');
      }
    });
  }

  // ==========================================
  // Mobile menu
  // ==========================================
  function initMobileMenu() {
    const hamburgers = document.querySelectorAll('.navbar__hamburger, .mobile-menu-btn, .mobile-menu-toggle, #mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtns = document.querySelectorAll('.mobile-menu__close, #mobile-menu-close');
    
    if (!mobileMenu) return;

    hamburgers.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        mobileMenu.classList.add('mobile-menu--open');
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    closeBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        mobileMenu.classList.remove('mobile-menu--open');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    mobileMenu.addEventListener('click', function(e) {
      if (e.target === mobileMenu || e.target.classList.contains('mobile-menu__inner')) {
        mobileMenu.classList.remove('mobile-menu--open');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ==========================================
  // Cart count badge
  // ==========================================
  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-count, .cart-badge');
    const count = window.Store ? window.Store.getCartCount() : 0;
    badges.forEach(function(badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  // ==========================================
  // Product card HTML renderer
  // ==========================================
  window.renderProductCard = function(product) {
    if (!product) return '';
    const alt = window.Store ? window.Store.productAlt(product) : product.name;
    const inWishlist = window.Store && window.Store.isInWishlist(product.id);
    const heartFill = inWishlist ? 'var(--brass)' : 'none';
    const safeName = product.name.replace(/'/g, "\\'");
    return `
      <a href="product.html?id=${product.id}" class="product-card">
        <div class="product-card__image">
          <img src="${product.image}" alt="${alt}" loading="lazy">
        </div>
        <div class="product-card__info">
          <div class="product-card__name">${product.name}</div>
          <div class="product-card__price">₹${product.price.toLocaleString('en-IN')}</div>
        </div>
        <div class="product-card__action">
          <button class="btn btn--small btn--filled" onclick="event.preventDefault(); event.stopPropagation(); if(window.Store){ window.Store.addToCart(window.Store.getProductById(${product.id}), 1); updateCartBadge(); showNotification('${safeName} added to cart'); }" aria-label="Add ${product.name} to cart">Add to Cart</button>
          <button class="product-card__wish" onclick="event.preventDefault(); event.stopPropagation(); if(window.Store){ var added=window.Store.toggleWishlist(${product.id}); this.querySelector('svg path').style.fill=added?'var(--brass)':'none'; showNotification(added?'${safeName} saved to wishlist':'${safeName} removed from wishlist'); }" aria-label="Toggle wishlist for ${product.name}" style="background:none;border:none;padding:8px;cursor:pointer;color:var(--brass);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${heartFill}" stroke="var(--brass)" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
      </a>
    `;
  };

  // ==========================================
  // Placeholder cards (loading state)
  // ==========================================
  window.renderPlaceholderCards = function(count) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `
        <div class="placeholder-card">
          <div class="placeholder-card__image"></div>
          <div class="placeholder-card__text">
            <div class="placeholder-card__line"></div>
            <div class="placeholder-card__line placeholder-card__line--short"></div>
          </div>
        </div>
      `;
    }
    return html;
  };

  // ==========================================
  // Notification toast
  // ==========================================
  window.showNotification = function(message) {
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 32px;
      right: 32px;
      background: var(--espresso);
      color: var(--parchment);
      padding: 14px 28px;
      font-size: 13px;
      font-family: 'Public Sans', sans-serif;
      letter-spacing: 0.5px;
      z-index: 9999;
      border-radius: 4px;
      border: 1px solid var(--muted-brass);
      opacity: 0;
      transition: opacity 0.3s;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(function() {
      toast.style.opacity = '1';
    });
    setTimeout(function() {
      toast.style.opacity = '0';
      setTimeout(function() { toast.remove(); }, 300);
    }, 2500);
  };

  // ==========================================
  // Interactive Search Modal & Wishlist
  // ==========================================
  function initHeaderButtons() {
    // Search
    const searchBtns = document.querySelectorAll('button[aria-label="Search"]');
    searchBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        let searchOverlay = document.getElementById('search-overlay');
        if (!searchOverlay) {
          searchOverlay = document.createElement('div');
          searchOverlay.id = 'search-overlay';
          searchOverlay.style.cssText = `
            position: fixed; inset: 0; background: rgba(35, 29, 25, 0.95);
            z-index: 10000; display: flex; flex-direction: column;
            align-items: center; justify-content: center; padding: 20px;
          `;
          searchOverlay.innerHTML = `
            <button id="close-search" style="position: absolute; top: 30px; right: 40px; background: none; border: none; color: var(--parchment); font-size: 32px; cursor: pointer;">&times;</button>
            <h3 style="font-family: 'Fraunces', serif; color: var(--parchment); margin-bottom: 24px; font-size: 28px;">Search Our Collection</h3>
            <div style="display: flex; width: 100%; max-width: 500px; gap: 8px;">
              <input type="text" id="search-input" placeholder="Search by name, category, or metal..." style="flex: 1; padding: 14px 20px; border: 1px solid var(--muted-brass); background: transparent; color: var(--parchment); font-family: 'Public Sans', sans-serif; font-size: 16px; border-radius: 4px;">
              <button id="do-search" class="btn btn--filled">Search</button>
            </div>
          `;
          document.body.appendChild(searchOverlay);
          
          document.getElementById('close-search').addEventListener('click', () => {
            searchOverlay.style.display = 'none';
          });
          
          const performSearch = () => {
            const query = document.getElementById('search-input').value.trim();
            if (query) {
              window.location.href = 'shop.html?search=' + encodeURIComponent(query);
            }
          };

          document.getElementById('do-search').addEventListener('click', performSearch);
          document.getElementById('search-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
          });
        }
        searchOverlay.style.display = 'flex';
        const input = document.getElementById('search-input');
        if (input) input.focus();
      });
    });

    // Wishlist
    const wishlistBtns = document.querySelectorAll('button[aria-label="Wishlist"]');
    wishlistBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const wishlist = window.Store ? window.Store.getWishlist() : [];
        if (wishlist.length === 0) {
          showNotification('Your wishlist is currently empty.');
        } else {
          showNotification(`You have ${wishlist.length} item(s) saved in your wishlist.`);
        }
      });
    });
  }

  // ==========================================
  // Newsletter form
  // ==========================================
  function initNewsletter() {
    const forms = document.querySelectorAll('.newsletter-form');
    forms.forEach(function(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const input = form.querySelector('input');
        if (input && input.value) {
          input.value = '';
          showNotification('Thank you for subscribing!');
        }
      });
    });
  }

  // ==========================================
  // Init
  // ==========================================
  document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMobileMenu();
    initHeaderButtons();
    initNewsletter();
    updateCartBadge();

    // Update badge when cart changes
    document.addEventListener('cart-updated', updateCartBadge);
  });

  // Also update badge when products load
  document.addEventListener('products-loaded', updateCartBadge);

  // Expose updateCartBadge globally
  window.updateCartBadge = updateCartBadge;
})();
