# Aurelia & Co. — Fine Jewelry Shop
### Reference spec for building in Google Antigravity

Use this doc as the source of truth. Paste the relevant section directly into your Antigravity prompt per page so it generates correctly in one shot.

---

## 1. Design System

**Brand name:** Aurelia & Co. *(feel free to rename)*

**Color palette**

Black + gold + emerald with Playfair/Inter is the single most overused "elegant AI-generated luxury brand" template right now — swapping to a warmer, less symmetrical palette so it doesn't read as generic.

| Role | Color | Hex |
|---|---|---|
| Primary background | Warm Bone | `#EFE8D8` |
| Dark section background | Espresso | `#231D19` |
| Secondary/accent background | Ink Forest | `#1F2B22` |
| Accent (primary) | Aged Brass | `#A47C3B` |
| Accent (secondary) | Oxblood | `#6E3230` |
| Text on dark | Warm Parchment | `#EDE4D2` |
| Text on light | Espresso | `#231D19` |
| Borders/dividers | Muted Brass | `#7A6435` |

Notes:
- No pure black (`#000`/`#0F0F0F`) and no bright/saturated emerald — both read as stock "AI luxury" defaults. Espresso and Ink Forest are deliberately muddier and warmer.
- Avoid gradients entirely — no gold-to-transparent overlays, no gradient buttons, no gradient text. Flat color only.
- Avoid glassmorphism (frosted/blurred panels) and soft drop-shadow "floating card" effects — use flat color blocks and hairline borders instead.

**Typography**

- Headings: `Fraunces` (serif, has quirky/imperfect ink-trap detailing — avoids the generic "Playfair Display everywhere" look) — weights 400/500, use italic for accent lines/quotes
- Body: `Public Sans` (sans-serif) — weights 300/400/500. (Deliberately not Inter — Inter paired with a display serif is the default AI-generated site combo)
- Load both via Google Fonts
- Vary heading size dramatically between sections (e.g. a huge 72px+ headline next to small 12px uppercase-tracked labels) rather than a safe, evenly-scaled type ramp — asymmetry reads as designed, not templated

**Spacing & layout rules**
- Section padding: min 80px top/bottom on desktop, 40px mobile
- Max content width: 1280px, centered
- Generous whitespace between product cards (min 32px gap)
- Thin 1px brass dividers instead of heavy borders/boxes
- Break the grid deliberately in at least 2 places (e.g. an image that bleeds past its column, an off-center section heading) — perfectly even, centered, symmetrical grids on every section is a tell of AI-generated layouts

**UI details**
- Buttons: no rounded pill shapes — sharp or slightly rounded (4px) corners, brass border, transparent fill, fills brass on hover with dark text. No gradient fills, no glow/shadow on hover.
- Product cards: subtle zoom-on-hover (scale 1.03) only — no drop shadow, no lift/translate-Y, no border-radius beyond 4px
- Nav: transparent over hero, solid espresso on scroll
- Icons: thin-line style (cart, search, wishlist heart) — avoid filled/rounded-square icon "chips" (another common default)
- Avoid stock hero pattern of centered headline + centered subhead + centered button stacked dead-center on the image — offset the text block to one side instead
- Avoid emoji, sparkle/star iconography, or rounded badge pills anywhere in the UI

---

## 2. Site Map & Page Specs

### Home (`index.html`)
- **Navbar**: Logo left, links center (Shop, Collections, About, Contact), icons right (Search, Wishlist, Cart with item count)
  - Mobile (< 768px): logo centered, hamburger icon left opens a full-screen slide-in menu (espresso background, parchment text, links stacked left-aligned not centered), icons collapse into the menu except Cart
- **Hero**: Full-bleed image (model wearing jewelry or macro shot of a necklace), headline + subheadline + CTA button "Shop the Collection" offset to the left third of the frame (not centered)
  - Image URL: `https://loremflickr.com/1600/900/jewelry,necklace?lock=100`
- **Shop by Category**: 4 cards — Rings / Necklaces / Earrings / Bracelets, each with image + label
  - Rings: `https://loremflickr.com/600/600/rings,gold?lock=10`
  - Necklaces: `https://loremflickr.com/600/600/necklace,gold?lock=11`
  - Earrings: `https://loremflickr.com/600/600/earrings,gold?lock=12`
  - Bracelets: `https://loremflickr.com/600/600/bracelet,gold?lock=13`
- **Featured Products**: carousel or grid of 4-6 bestsellers, pulled from product data
- **Brand story teaser**: short paragraph + "Our Story" link, image beside text
  - Image URL: `https://loremflickr.com/700/900/jeweler,craftsman?lock=20`
- **Footer**: newsletter signup, nav links, social icons, copyright

### Shop / Collection (`shop.html`)
- Page header: "Shop All" title + breadcrumb
- Sidebar or top filter bar: Category, Metal Type (Gold/Silver/Rose Gold/Platinum), Price Range, Gemstone
- Sort dropdown: Price (low-high/high-low), Newest, Bestselling
- Filter/sort state syncs to URL query params (e.g. `shop.html?category=rings&sort=price-asc`) so filtered views are shareable/bookmarkable and survive a page refresh
- Product grid: 3-4 columns desktop, 2 mobile — each card shows image, name, price, quick "Add to Cart" on hover
- Loading state: while product data loads, show flat placeholder blocks in the grid (image-area rectangle + two text-line bars) using the palette's border color at low opacity — no shimmer/gradient animation, just a static placeholder that swaps in once loaded
- Empty filter result state: "No pieces match these filters" + a "Clear filters" link

### Product Detail (`product.html`)
- Left: image gallery (main image + thumbnails, zoom on hover)
- Right: product name, price, star rating, short description, material/carat details, size selector (only rendered when `product.sizable === true` — see updated product data below), quantity stepper, "Add to Cart" button, "Add to Wishlist" icon
- Below: tabs or accordion — Description / Material & Care / Shipping & Returns
- Bottom: "You May Also Like" — 4 related products

### Cart (`cart.html`)
- List of items: image, name, size/variant, price, qty stepper, remove icon
- Optional: "Add a gift note / engraving" text field
- Order summary sidebar: subtotal, estimated shipping (flat "Free insured shipping"), total
- CTA: "Proceed to Checkout"
- Empty state: "Your cart is empty" + "Continue Shopping" button

### Checkout (`checkout.html`) — UI only, no real payment
- Step layout: Shipping Info → Payment (mock fields) → Review
- Order summary sidebar persists throughout
- Final step: "Place Order" button → redirects to a simple **Order Confirmed** screen with a fake order number

### About (`about.html`)
- Full-width brand image
  - Image URL: `https://loremflickr.com/1600/700/jewelry,workshop?lock=30`
- Story section: heritage/craftsmanship narrative (see copy below)
- "Our Process" — 3-4 step visual (Design → Craft → Certify → Deliver)
  - Design: `https://loremflickr.com/500/500/sketch,design?lock=32`
  - Craft: `https://loremflickr.com/500/500/goldsmith,craft?lock=33`
  - Certify: `https://loremflickr.com/500/500/gemstone,diamond?lock=34`
  - Deliver: `https://loremflickr.com/500/500/giftbox,packaging?lock=35`
- Optional: founder quote or team photo
  - Image URL: `https://loremflickr.com/500/500/portrait,jeweler?lock=31`

### 404 (`404.html`)
- Centered on Ink Forest background: small brass line-icon (broken chain link), headline "This piece isn't here", short line "The page you're looking for has moved or doesn't exist.", "Back to Shop" button

### Site-wide requirements
- **Favicon & social preview**: favicon (brass "A&Co" monogram on espresso), Open Graph image (1200×630, hero-style shot) for link previews
- **Accessibility**: every product image needs descriptive alt text pulled from `product.name` + `product.material` (e.g. "Éclat Solitaire Ring, 18k gold and diamond"); all interactive elements (buttons, links, filters) need visible focus outlines in Aged Brass, not just a browser default; verify Espresso-on-Bone and Parchment-on-Espresso both meet WCAG AA contrast (they do at the hex values above — re-check if colors are adjusted); do not convey filter/sort state through color alone, pair it with text/icon

---

## 3. Mock Product Data (JSON)

Save this as `data.js` or `products.json`. Image URLs below use LoremFlickr keyword-based placeholders (each `?lock=N` pins a consistent image per product, so they won't change on reload) — swap for real product photography when available.

```json
[
  {
    "id": 1,
    "name": "Éclat Solitaire Ring",
    "category": "Rings",
    "sizable": true,
    "material": "18k Gold, Diamond",
    "price": 1240,
    "image": "https://loremflickr.com/600/600/gold,ring?lock=1",
    "description": "A timeless solitaire crafted in 18k gold, featuring a brilliant-cut diamond set in a delicate claw setting.",
    "bestseller": true
  },
  {
    "id": 2,
    "name": "Vermeil Twist Band",
    "category": "Rings",
    "sizable": true,
    "material": "Rose Gold Vermeil",
    "price": 340,
    "image": "https://loremflickr.com/600/600/rosegold,ring?lock=2",
    "description": "A graceful twisted band in warm rose gold vermeil, designed for effortless everyday elegance.",
    "bestseller": false
  },
  {
    "id": 3,
    "name": "Lumière Pendant Necklace",
    "category": "Necklaces",
    "sizable": false,
    "material": "14k Gold, Pearl",
    "price": 890,
    "image": "https://loremflickr.com/600/600/pearl,necklace?lock=3",
    "description": "A single freshwater pearl suspended on a fine 14k gold chain, understated and luminous.",
    "bestseller": true
  },
  {
    "id": 4,
    "name": "Cascade Layered Necklace",
    "category": "Necklaces",
    "sizable": false,
    "material": "Gold Plated Brass",
    "price": 210,
    "image": "https://loremflickr.com/600/600/necklace,chain?lock=4",
    "description": "Three delicately layered chains that fall in a soft cascade, perfect for stacking or wearing alone.",
    "bestseller": false
  },
  {
    "id": 5,
    "name": "Aria Drop Earrings",
    "category": "Earrings",
    "sizable": false,
    "material": "18k Gold, Emerald",
    "price": 1560,
    "image": "https://loremflickr.com/600/600/emerald,earrings?lock=5",
    "description": "Emerald-cut stones set in polished gold, designed to catch the light with every movement.",
    "bestseller": true
  },
  {
    "id": 6,
    "name": "Petite Pearl Studs",
    "category": "Earrings",
    "sizable": false,
    "material": "Sterling Silver, Pearl",
    "price": 95,
    "image": "https://loremflickr.com/600/600/pearl,earrings?lock=6",
    "description": "Classic freshwater pearl studs in sterling silver — a quiet everyday staple.",
    "bestseller": false
  },
  {
    "id": 7,
    "name": "Meridian Cuff Bracelet",
    "category": "Bracelets",
    "sizable": true,
    "material": "14k Gold",
    "price": 720,
    "image": "https://loremflickr.com/600/600/gold,bracelet?lock=7",
    "description": "A sculptural open cuff in solid 14k gold, minimal in form and bold in presence.",
    "bestseller": false
  },
  {
    "id": 8,
    "name": "Whisper Chain Bracelet",
    "category": "Bracelets",
    "sizable": true,
    "material": "Rose Gold, Diamond",
    "price": 480,
    "image": "https://loremflickr.com/600/600/diamond,bracelet?lock=8",
    "description": "A fine rose gold chain with a single pavé diamond charm, light enough for daily wear.",
    "bestseller": true
  },
  {
    "id": 9,
    "name": "Halcyon Signet Ring",
    "category": "Rings",
    "sizable": true,
    "material": "18k Gold",
    "price": 580,
    "image": "https://loremflickr.com/600/600/signet,ring?lock=9",
    "description": "A modern take on the classic signet, hand-engraved and cast in solid 18k gold.",
    "bestseller": false
  },
  {
    "id": 10,
    "name": "Solstice Choker",
    "category": "Necklaces",
    "sizable": false,
    "material": "Gold Vermeil",
    "price": 265,
    "image": "https://loremflickr.com/600/600/choker,necklace?lock=14",
    "description": "A structured choker with a soft curve, finished in warm gold vermeil.",
    "bestseller": false
  },
  {
    "id": 11,
    "name": "Nocturne Hoop Earrings",
    "category": "Earrings",
    "sizable": false,
    "material": "14k Gold",
    "price": 310,
    "image": "https://loremflickr.com/600/600/hoop,earrings?lock=15",
    "description": "Sleek medium hoops in polished 14k gold — versatile from day to evening.",
    "bestseller": true
  },
  {
    "id": 12,
    "name": "Terra Bangle Set",
    "category": "Bracelets",
    "sizable": true,
    "material": "Mixed Metal",
    "price": 195,
    "image": "https://loremflickr.com/600/600/bangle,bracelet?lock=16",
    "description": "A set of three slim bangles in gold, rose gold, and silver tones, designed to be stacked.",
    "bestseller": false
  }
]
```

---

## 4. Copy / Content

**Hero (Home)**
- Headline: *"Timeless Pieces, Made to Be Kept"*
- Subheadline: *"Fine jewelry crafted with intention — for the moments that matter and the ones that don't need an occasion."*
- CTA button: *"Shop the Collection"*

**Brand story teaser (Home)**
> *"Every Aurelia piece begins as a sketch and ends as an heirloom. We work with master jewelers to craft each item in small batches, using ethically sourced materials and techniques passed down through generations."*
> — *"Read Our Story →"*

**About page story**
> *"Aurelia & Co. was founded on a simple belief: jewelry should be made to last a lifetime, not a season. Every piece in our collection is designed in-house and hand-finished by artisans who've spent decades perfecting their craft. We work only with recycled precious metals and responsibly sourced stones, because beauty shouldn't come at a cost we're not willing to name. From our hands to yours — this is jewelry made to be worn, loved, and one day, passed down."*

**Our Process (About)**
1. **Design** — Every piece starts as a hand-drawn sketch in our studio.
2. **Craft** — Master jewelers shape each item using traditional techniques.
3. **Certify** — Every stone is graded and certified before setting.
4. **Deliver** — Packaged in signature boxes with a certificate of authenticity.

**Trust badges (use near product/cart/checkout)**
- "Free Insured Shipping"
- "Certificate of Authenticity"
- "30-Day Returns"
- "Lifetime Warranty on Craftsmanship"

**Nav links**
Shop · Collections · About · Contact

**Footer**
- "Join our list for early access to new collections."
- Newsletter placeholder: `Enter your email`
- Links: Shop, About, Contact, FAQ, Shipping & Returns
- Copyright: `© 2026 Aurelia & Co. All rights reserved.`

**Empty cart**
- *"Your cart is empty."*
- *"Every great collection starts with one piece."*
- Button: *"Continue Shopping"*

**Order confirmation**
- *"Thank you — your order has been placed."*
- *"Order #AUR-[random number] · A confirmation has been sent to your email."*
- Button: *"Continue Shopping"*

---

## 5. How to use this in Antigravity

For each page, prompt with something like:

> "Build `index.html` (or the Home component) using this exact design system: [paste Section 1]. Use this page structure: [paste relevant part of Section 2]. Use this copy: [paste relevant part of Section 4]. Pull featured products from this data: [paste Section 3, or reference the products.json file]."

This gives the agent everything it needs in one pass — no back-and-forth, minimal token burn.
