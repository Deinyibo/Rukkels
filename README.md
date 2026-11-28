# Rukkels Foods'n'More — Website README

# Rukkels Foods'n'More — Website README

A single-page website for **Rukkels Foods'n'More** — celebration cakes, small chops, event trays and drinks, made fresh to order in Port Harcourt, Rivers State, Nigeria (est. 2021).

Built as plain HTML, CSS and JavaScript — no frameworks, no build tools, no server code. It runs by simply opening the page in a browser.

---

## 1. Files in this project

| File | What it does |
|---|---|
| `index.html` | The page itself: header, hero, ticker, why-us, menu section, catering form, testimonials, footer, cart drawer, checkout modal. |
| `styles.css` | All styling: blush/gold palette, Cormorant Garamond + Jost fonts, cards, drawer, modal, animations, mobile layouts. |
| `script.js` | All behaviour: the 20-product menu, category filters, cart (saved in the browser), checkout, business rules, closed banner. |
| `README.md` | This file. |

All three code files must stay **in the same folder**, with these exact names, each saved as **UTF-8** (in Notepad: File → Save As → Encoding: UTF-8).

---

## 2. How to run the site

1. Put `index.html`, `styles.css` and `script.js` in one folder.
2. Double-click `index.html` — it opens in your default browser.
3. If the page was already open, press **Ctrl + F5** to force the browser to load the newest files (browsers hold on to old copies).

No installation, no internet connection required (apart from Google Fonts, which need internet on first load).

---

## 3. Features

- **Hero section** with arched artwork, floating badges and call-to-action buttons.
- **Scrolling ticker** with the business's key facts.
- **Why-us cards**: fresh to order, 24 hours' notice, bank transfer, delivery or pickup.
- **Menu**: 20 products across categories (cakes, small chops, trays, drinks and more), ₦8,000–₦85,000, with category filter buttons. The menu is rendered by `script.js` from the `PRODUCTS` array — edit products there, not in the HTML.
- **Cart drawer**: add items, change quantities, remove items. The cart is saved in the visitor's browser (`localStorage` key `rukkels_cart`) so it survives a page refresh. Pickup (free) or Delivery (₦2,000) toggle.
- **3-step checkout**: customer details → bank transfer instructions → confirmation with an order code (`RKL-####`). The order summary is sent to the business via WhatsApp.
- **Catering request form**: opens WhatsApp with the customer's event details pre-filled.
- **Testimonials** section.
- **Closed banner**: appears automatically outside opening hours and all day Sunday.
- **Fully responsive** at 960px and 640px breakpoints, with a mobile menu.
- **Safety nets**: an `IntersectionObserver` fallback and a `window.RUKKELS_OK` reveal guard, so the page body can never render blank even if something fails.

---

## 4. Business rules coded into the site

- Open **Monday–Saturday, 8am–5pm**. Closed Sundays — Sunday delivery dates are blocked at checkout, and the closed banner shows automatically.
- **24 hours' notice** required per product.
- **Payment by bank transfer only**, confirmed **before** delivery.
- **No refunds within 48 hours** of the delivery date (stated in the cart and at checkout).
- **Delivery** is on an agreed date, time and place with the customer — flat ₦2,000; pickup is free.
- **Order notifications arrive via WhatsApp** (the checkout's final step opens a WhatsApp message to the business with the full order).

---

## 5. Placeholders to replace before going live

| Placeholder | Where it lives | Replace with |
|---|---|---|
| `WA = "2348012345678"` | Top of `script.js` | The real WhatsApp number, international format without the `+` (e.g. `2348012345678`). |
| `BANK { ... }` — GTBank, 0123 456 789 | `script.js` | The real bank name, account number and account name. |
| `href="#"` social links | Footer of `index.html` | Real Instagram, Facebook and TikTok URLs. |
| `hello@rukkels.ng`, `+234 801 234 5678` | Footer of `index.html` | Real email address and phone number. |
| `Port Harcourt, Rivers State` | Footer of `index.html` | Full street address. |
| `https://www.rukkels.ng/og-image.jpg` | `<head>` of `index.html` | A real 1200×630 photo uploaded to the live host (this is the image shown when the link is shared on WhatsApp/social media). |
| Testimonial quotes | `#love` section of `index.html` | Real customer words and names. |

---

## 6. Editing the menu

Products live at the top of `script.js` in the `PRODUCTS` array. Each entry looks like:

```js
{ id: 1, name: "Vanilla Celebration Cake", cat: "Cakes", price: 25000, desc: "...", icon: "🎂" },
```

- `price` is in naira, digits only (no commas).
- `cat` must match one of the filter categories.
- `icon` is the emoji shown on the product tile — swap for real photos later by replacing the `.card-img` block.

---

## 7. Troubleshooting

- **Blank page:** check the three filenames are exact, all files are in the same folder, all saved as UTF-8, then press Ctrl + F5. (The script now has two safety guards, so a blank body should be impossible.)
- **Odd boxes or symbols instead of emoji:** the file was not saved as UTF-8 — resave it.
- **Cart emptied:** the visitor cleared their browser data; the cart is stored per-browser, not on a server.
- **Closed banner showing at the wrong time:** the visitor's device clock is wrong — the banner reads the device's own time.

---

## 8. Going live

Any static host works — Netlify, Vercel, GitHub Pages, or ordinary cPanel hosting. Upload the three files (plus `og-image.jpg`) and point `www.rukkels.ng` at the host. No database or backend is needed: orders arrive via WhatsApp.

---

## 9. Built with

- Vanilla HTML, CSS and JavaScript — no frameworks.
- Fonts: **Cormorant Garamond** and **Jost** via Google Fonts.
- Palette: rose `#b96e8c`, gold `#b8913f` / `#e2c98d`, ink `#33262b`, plum `#3c2634`, blush `#faf1f4`.

**Version 1.0 — November 2026.**
