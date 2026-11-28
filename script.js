/* ============ Rukkels Foods'n'More — script.js (FINAL) ============ */

var WA = "2348136168868"; /* <-- replace with your real WhatsApp number */
var BANK = { name: "Opay", acctName: "Braide Deinyibo Donald", number: "7053403284" }; /* <-- your real bank details */
var DELIVERY_FEE = 2000;

var PRODUCTS = [
  { id: 1,  name: "Classic Vanilla Cake",        desc: "Soft, buttery layers with silky vanilla buttercream.",        price: 18000, cat: "Cakes",       icon: "\u{1F370}" },
  { id: 2,  name: "Rich Chocolate Fudge Cake",   desc: "Deep cocoa sponge under a glossy fudge frosting.",            price: 22000, cat: "Cakes",       icon: "\u{1F36B}" },
  { id: 3,  name: "Red Velvet Dream",            desc: "Our signature crimson layers with cream-cheese frosting.",    price: 25000, cat: "Cakes",       icon: "\u{1F382}" },
  { id: 4,  name: "Coconut Delight Cake",        desc: "Light sponge, toasted coconut and whipped cream.",            price: 20000, cat: "Cakes",       icon: "\u{1F965}" },
  { id: 5,  name: "Fruit & Nut Celebration Cake",desc: "Loaded with fruits and nuts for your biggest occasions.",     price: 35000, cat: "Cakes",       icon: "\u{1F38E}" },
  { id: 6,  name: "Small Chops Platter",         desc: "Samosa, spring rolls, puff puff and peppered chicken.",       price: 12000, cat: "Small Chops", icon: "\u{1F32F}" },
  { id: 7,  name: "Peppered Gizzard",            desc: "Tender gizzard tossed in our house pepper sauce.",            price: 10000, cat: "Small Chops", icon: "\u{1F336}" },
  { id: 8,  name: "Samosa & Spring Roll Box",    desc: "Crispy and golden — 20 pieces per box.",                      price: 8000,  cat: "Small Chops", icon: "\u{1F95F}" },
  { id: 9,  name: "Puff Puff Party Pack",        desc: "Fifty fluffy, golden puff puffs, made fresh.",                price: 8500,  cat: "Small Chops", icon: "\u{1F369}" },
  { id: 10, name: "Peppered Chicken Bites",      desc: "Juicy chicken bites in a sticky peppered glaze.",             price: 11000, cat: "Small Chops", icon: "\u{1F357}" },
  { id: 11, name: "Birthday Treat Tray",         desc: "Cake, chops and sweet bites styled for birthdays.",           price: 30000, cat: "Trays",       icon: "\u{1F389}" },
  { id: 12, name: "Corporate Lunch Tray",        desc: "Polished platters for office events and meetings.",           price: 45000, cat: "Trays",       icon: "\u{1F4BC}" },
  { id: 13, name: "Owambe Tray (serves 25)",     desc: "The full party spread for 25 guests.",                        price: 65000, cat: "Trays",       icon: "\u{1F38A}" },
  { id: 14, name: "Grand Owambe Tray (serves 50+)", desc: "Our biggest spread, for grand celebrations.",              price: 85000, cat: "Trays",       icon: "\u{1F451}" },
  { id: 15, name: "Dessert Table Tray",          desc: "Mini cakes, chin chin and assorted sweet bites.",             price: 55000, cat: "Trays",       icon: "\u{1F9C1}" },
  { id: 16, name: "Zobo (5 litres)",             desc: "Hibiscus brew with pineapple and ginger.",                    price: 9000,  cat: "Drinks",      icon: "\u{1F377}" },
  { id: 17, name: "Chapman (5 litres)",          desc: "The classic Nigerian party mocktail, chilled.",               price: 12000, cat: "Drinks",      icon: "\u{1F379}" },
  { id: 18, name: "Tigernut Milk (5 litres)",    desc: "Creamy, naturally sweet and dairy-free.",                     price: 10000, cat: "Drinks",      icon: "\u{1F95B}" },
  { id: 19, name: "Smoothie Pack (12 bottles)",  desc: "Fresh fruit smoothies in mixed flavours.",                    price: 15000, cat: "Drinks",      icon: "\u{1F353}" },
  { id: 20, name: "Fresh Fruit Punch (5 litres)",desc: "Chilled tropical punch for any gathering.",                   price: 11000, cat: "Drinks",      icon: "\u{1F34A}" }
];

var cart = {};
var method = "pickup";
try {
  cart = JSON.parse(localStorage.getItem("rukkels_cart")) || {};
  method = localStorage.getItem("rukkels_method") || "pickup";
} catch (e) { cart = {}; method = "pickup"; }

function saveCart() {
  try {
    localStorage.setItem("rukkels_cart", JSON.stringify(cart));
    localStorage.setItem("rukkels_method", method);
  } catch (e) {}
}
function byId(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}
function fmt(n) { return "\u20A6" + n.toLocaleString("en-NG"); }
function cartCount() {
  var c = 0; for (var k in cart) c += cart[k]; return c;
}
function cartSubtotal() {
  var s = 0; for (var k in cart) { var p = byId(+k); if (p) s += p.price * cart[k]; } return s;
}
function cartGrand() {
  return cartSubtotal() + (method === "delivery" && cartCount() > 0 ? DELIVERY_FEE : 0);
}

/* ---------- Toast ---------- */
var toastTimer;
function toast(msg) {
  var t = document.getElementById("toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
}

/* ---------- Menu ---------- */
var CATS = ["All", "Cakes", "Small Chops", "Trays", "Drinks"];
function renderFilters() {
  var f = document.getElementById("filters"); if (!f) return;
  var h = "";
  for (var i = 0; i < CATS.length; i++) {
    h += '<button class="fbtn' + (i === 0 ? " on" : "") + '" onclick="filterMenu(this,\'' + CATS[i] + "')\">" + CATS[i] + "</button>";
  }
  f.innerHTML = h;
}
function filterMenu(btn, cat) {
  var btns = document.querySelectorAll(".fbtn");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("on");
  btn.classList.add("on");
  renderGrid(cat);
}
function renderGrid(cat) {
  var g = document.getElementById("grid"); if (!g) return;
  var h = "";
  for (var i = 0; i < PRODUCTS.length; i++) {
    var p = PRODUCTS[i];
    if (cat !== "All" && p.cat !== cat) continue;
    h += '<div class="card">'
      + '<div class="card-img">' + p.icon + '</div>'
      + '<div class="card-body">'
      + '<div class="card-cat">' + p.cat + '</div>'
      + '<h3 class="card-name">' + p.name + '</h3>'
      + '<p class="card-desc">' + p.desc + '</p>'
      + '<div class="card-foot"><span class="card-price">' + fmt(p.price) + '</span>'
      + '<button class="add-btn" onclick="addToCart(' + p.id + ',this)">Add to cart</button>'
      + '</div></div></div>';
  }
  g.innerHTML = h;
}

/* ---------- Cart ---------- */
function addToCart(id, btn) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart(); renderCart();
  var p = byId(id); if (p) toast(p.name + " added to cart");
  if (btn) {
    btn.classList.add("added"); btn.textContent = "Added";
    setTimeout(function () { btn.classList.remove("added"); btn.textContent = "Add to cart"; }, 1200);
  }
}
function changeQty(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  saveCart(); renderCart();
}
function setMethod(m) { method = m; saveCart(); renderCart(); }
function renderCart() {
  var countEl = document.getElementById("cartCount");
  if (countEl) countEl.textContent = cartCount();
  var mp = document.getElementById("mPickup"), md = document.getElementById("mDelivery");
  if (mp) mp.classList.toggle("on", method === "pickup");
  if (md) md.classList.toggle("on", method === "delivery");
  var box = document.getElementById("cartItems"); if (!box) return;
  var h = "";
  for (var k in cart) {
    var p = byId(+k); if (!p) continue;
    h += '<div class="ci">'
      + '<div class="ci-ic">' + p.icon + '</div>'
      + '<div class="ci-info"><b>' + p.name + '</b><span>' + fmt(p.price) + '</span></div>'
      + '<div class="ci-qty">'
      + '<button onclick="changeQty(' + p.id + ',-1)" aria-label="Reduce">-</button>'
      + '<span>' + cart[k] + '</span>'
      + '<button onclick="changeQty(' + p.id + ',1)" aria-label="Increase">+</button>'
      + '</div></div>';
  }
  box.innerHTML = h || '<p class="cart-empty">Your cart is empty — something sweet awaits.</p>';
  var sub = document.getElementById("subTotal"); if (sub) sub.textContent = fmt(cartSubtotal());
  var feeRow = document.getElementById("feeRow");
  if (feeRow) feeRow.style.display = (method === "delivery" && cartCount() > 0) ? "flex" : "none";
  var feeVal = document.getElementById("feeVal"); if (feeVal) feeVal.textContent = fmt(DELIVERY_FEE);
  var grand = document.getElementById("grandTotal"); if (grand) grand.textContent = fmt(cartGrand());
}
function toggleCart(open) {
  var d = document.getElementById("drawer"), o = document.getElementById("overlay");
  if (!d) return;
  d.classList.toggle("open", open);
  if (o) o.classList.toggle("open", open);
}
function toggleNav(force) {
  var n = document.getElementById("nav"); if (!n) return;
  if (typeof force === "boolean") n.classList.toggle("open", force);
  else n.classList.toggle("open");
}

/* ---------- Checkout (3 steps) ---------- */
var od = {}, orderCode = "", waLink = "";
function openCheckout() {
  if (cartCount() === 0) { toast("Your cart is empty — add something sweet first."); return; }
  toggleCart(false);
  var m = document.getElementById("modal"), o = document.getElementById("overlay");
  if (m) m.classList.add("open");
  if (o) o.classList.add("open");
  renderStep(1);
}
function closeModal() {
  var m = document.getElementById("modal"), o = document.getElementById("overlay"), d = document.getElementById("drawer");
  if (m) m.classList.remove("open");
  if (o && d && !d.classList.contains("open")) o.classList.remove("open");
}
function setSteps(n) {
  var bar = document.getElementById("stepsBar"); if (!bar) return;
  for (var i = 0; i < bar.children.length; i++) {
    bar.children[i].classList.toggle("on", i < n);
  }
}
function renderStep(n) {
  setSteps(n);
  var b = document.getElementById("sheetBody"); if (!b) return;
  if (n === 1) {
    var placeLabel = (method === "delivery")
      ? "Delivery address (street, area, city)"
      : "Pickup note (anything we should know — optional)";
    b.innerHTML = '<h3 class="co-title">Your details</h3>'
      + '<p class="co-sub">Step 1 of 3 — where and when should your order reach you?</p>'
      + '<div class="field"><label>Full name</label><input id="coName" type="text" placeholder="Your name"></div>'
      + '<div class="field"><label>Phone / WhatsApp</label><input id="coPhone" type="tel" placeholder="0801 234 5678"></div>'
      + '<div class="frow">'
      + '<div class="field"><label>Date</label><input id="coDate" type="date"></div>'
      + '<div class="field"><label>Time</label><select id="coTime" style="width:100%;padding:13px 15px;border-radius:10px;border:1px solid var(--line);background:var(--bg);font-family:\'Jost\',sans-serif;font-size:.95rem;color:var(--ink);">'
      + '<option>8:00 AM</option><option>9:00 AM</option><option>10:00 AM</option><option>11:00 AM</option>'
      + '<option>12:00 PM</option><option>1:00 PM</option><option>2:00 PM</option><option>3:00 PM</option>'
      + '<option>4:00 PM</option><option>5:00 PM</option></select></div>'
      + '</div>'
      + '<div class="field"><label>' + placeLabel + '</label><textarea id="coPlace" rows="2" placeholder="e.g. 12 Woji Road, GRA, Port Harcourt"></textarea></div>'
      + '<p class="policy-note">Every product needs at least 24 hours&#39; notice. We are closed on Sundays. Payment is by bank transfer before delivery, and we cannot offer refunds within 48 hours of your delivery date.</p>'
      + '<button class="btn-gold submit" onclick="stepOne()">Continue to payment</button>';
    var cd = document.getElementById("coDate");
    if (cd) {
      var t = new Date(); t.setDate(t.getDate() + 1);
      var mm = ("0" + (t.getMonth() + 1)).slice(-2), dd = ("0" + t.getDate()).slice(-2);
      cd.min = t.getFullYear() + "-" + mm + "-" + dd;
    }
  }
  if (n === 2) {
    b.innerHTML = '<h3 class="co-title">Make payment</h3>'
      + '<p class="co-sub">Step 2 of 3 — transfer exactly this amount, then tap below.</p>'
      + '<div class="bank">'
      + '<div class="row"><span>Bank</span><b>' + BANK.name + '</b></div>'
      + '<div class="row"><span>Account name</span><b>' + BANK.acctName + '</b></div>'
      + '<div class="row"><span>Account no.</span><b>' + BANK.number + '</b><button class="copy" onclick="copyAcct()">Copy</button></div>'
      + '<div class="row"><span>Amount</span><b>' + fmt(cartGrand()) + '</b></div>'
      + '</div>'
      + '<p class="policy-note">Your order is prepared only after payment is confirmed. No refunds within 48 hours of your delivery date.</p>'
      + '<button class="btn-gold submit" onclick="finishOrder()">I have made the transfer</button>'
      + '<span class="backlink" onclick="renderStep(1)">&larr; Back to details</span>';
  }
  if (n === 3) {
    b.innerHTML = '<div class="done-badge">&#10003;</div>'
      + '<h3 class="co-title" style="text-align:center">Thank you, ' + od.name.split(" ")[0] + '!</h3>'
      + '<div class="order-code">' + orderCode + '</div>'
      + '<p class="done-sub">Your order is in. Tap below to send it to us on WhatsApp so we can confirm your payment and start preparing — remember, everything is made fresh with 24 hours&#39; notice.</p>'
      + '<a class="btn-gold submit" style="display:block;text-decoration:none" href="' + waLink + '" target="_blank" rel="noopener">Send order on WhatsApp</a>'
      + '<span class="backlink" onclick="closeModal()">Close</span>';
  }
}
function stepOne() {
  var name = gv("coName"), phone = gv("coPhone"), date = gv("coDate"),
      time = gv("coTime"), place = gv("coPlace");
  if (!name || !phone) { toast("Please fill in your name and phone number."); return; }
  if (!date) { toast("Please choose your date."); return; }
  var d = new Date(date + "T00:00:00");
  var tom = new Date(); tom.setDate(tom.getDate() + 1); tom.setHours(0, 0, 0, 0);
  if (d < tom) { toast("We need at least 24 hours' notice — please pick a later date."); return; }
  if (d.getDay() === 0) {
    toast("We are closed on Sundays — please choose another day."); return; }
  od = { name: name, phone: phone, date: date, time: time, place: place };
  renderStep(2);
}
function gv(id) {
  var el = document.getElementById(id);
  return el ? el.value.trim() : "";
}
function copyAcct() {
  var done = function () { toast("Account number copied."); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(BANK.number).then(done, function () { toast(BANK.number); });
  } else {
    var ta = document.createElement("textarea");
    ta.value = BANK.number;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { toast(BANK.number); }
    document.body.removeChild(ta);
  }
}
function finishOrder() {
  orderCode = "RKL-" + Math.floor(1000 + Math.random() * 9000);
  var items = [];
  for (var k in cart) {
    var p = byId(+k);
    if (p) items.push(cart[k] + "x " + p.name + " (" + fmt(p.price * cart[k]) + ")");
  }
  var msg = "Hello Rukkels Foods'n'More! New order " + orderCode + ":\n\n"
    + items.join("\n") + "\n\n"
    + "Subtotal: " + fmt(cartSubtotal()) + "\n"
    + (method === "delivery" ? "Delivery: " + fmt(DELIVERY_FEE) + "\n" : "Pickup (free)\n")
    + "Total: " + fmt(cartGrand()) + "\n\n"
    + "Name: " + od.name + "\n"
    + "Phone: " + od.phone + "\n"
    + "Date: " + od.date + " at " + od.time + "\n"
    + (method === "delivery" ? "Deliver to: " : "Pickup note: ") + (od.place || "-") + "\n\n"
    + "I have made the bank transfer of " + fmt(cartGrand()) + ".";
  waLink = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
  renderStep(3);
  cart = {}; saveCart(); renderCart();
}

/* ---------- Catering form ---------- */
function caterSubmit(e) {
  e.preventDefault();
  var name = gv("evName"), phone = gv("evPhone");
  if (!name || !phone) { toast("Please add your name and phone number."); return false; }
  var msg = "Hello Rukkels! Catering request:\n\n"
    + "Name: " + name + "\n"
    + "Phone: " + phone + "\n"
    + "Event: " + gv("evType") + "\n"
    + "Guests: " + (gv("evGuests") || "-") + "\n"
    + "Date: " + (gv("evDate") || "-") + "\n"
    + "Details: " + (gv("evMsg") || "-");
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank");
  toast("Opening WhatsApp with your request...");
  return false;
}

/* ---------- Sunday banner ---------- */
function closedBanner() {
  var b = document.getElementById("closedBanner"); if (!b) return;
  if (new Date().getDay() === 0) {
    b.textContent = "We are closed today (Sunday) — orders placed now will be prepared from Monday.";
    b.classList.add("show");
  }
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    for (var i = 0; i < els.length; i++) els[i].classList.add("in");
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    for (var j = 0; j < entries.length; j++) {
      if (entries[j].isIntersecting) {
        entries[j].target.classList.add("in");
        io.unobserve(entries[j].target);
      }
    }
  }, { threshold: 0.12 });
  for (var i = 0; i < els.length; i++) io.observe(els[i]);
}

/* ---------- Header shadow ---------- */
window.addEventListener("scroll", function () {
  var hd = document.getElementById("hd");
  if (hd) hd.classList.toggle("scrolled", window.scrollY > 20);
});

/* ---------- Mobile menu ---------- */
(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (!btn || !nav) return;
  btn.removeAttribute("onclick");
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    nav.classList.toggle("open");
  });
  var links = nav.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () { nav.classList.remove("open"); });
  }
})();

/* ---------- Boot ---------- */
renderFilters();
renderGrid("All");
renderCart();
closedBanner();
initReveal();
window.RUKKELS_OK = true;
