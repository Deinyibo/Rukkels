/* ============ Rukkels Foods'n'More — script.js ============ */

var WA = "2348012345678";   // WhatsApp number, country code, no +
var DELIVERY_FEE = 2000;    // delivery fee in naira; pickup is free
var BANK = {                // TODO: replace with your real account details
  bank: "GTBank",
  num: "0123 456 789",
  name: "Rukkels Foods'n'More"
};

var CATS = ["All", "Cakes", "Small Chops", "Trays", "Drinks"];

var PRODUCTS = [
  // --- Cakes ---
  { id: 1,  cat: "Cakes",      icon: "🎂", name: "Vanilla Celebration Cake", price: 22000, desc: "Fluffy vanilla layers with silky buttercream — the classic party centrepiece." },
  { id: 2,  cat: "Cakes",      icon: "❤️", name: "Red Velvet Cake",          price: 28000, desc: "Rich crimson layers with smooth cream cheese frosting." },
  { id: 3,  cat: "Cakes",      icon: "🍫", name: "Chocolate Fudge Cake",     price: 26000, desc: "Deep, moist chocolate sponge under a glossy fudge ganache." },
  { id: 4,  cat: "Cakes",      icon: "🍓", name: "Strawberry Dream Cake",    price: 27000, desc: "Light sponge layered with fresh strawberries and whipped cream." },
  { id: 5,  cat: "Cakes",      icon: "🥥", name: "Coconut Delight Cake",     price: 24000, desc: "Tender coconut sponge with toasted flakes and cream frosting." },
  { id: 6,  cat: "Cakes",      icon: "👑", name: "Royal Fruit Cake",         price: 32000, desc: "Rich, slow-baked fruitcake soaked and matured — fit for royalty." },
  // --- Small Chops ---
  { id: 7,  cat: "Small Chops", icon: "🍤", name: "Classic Small Chops",      price: 8000,  desc: "Samosa, spring rolls, puff puff and peppered chicken bites." },
  { id: 8,  cat: "Small Chops", icon: "🌶️", name: "Peppered Gizzard Platter", price: 12000, desc: "Soft gizzard tossed in fiery pepper sauce — a crowd favourite." },
  { id: 9,  cat: "Small Chops", icon: "🥟", name: "Spring Rolls & Samosa Box", price: 9000, desc: "Crispy, golden and generously filled. Perfect for sharing." },
  { id: 10, cat: "Small Chops", icon: "🟡", name: "Puff Puff Party Pack",     price: 8000,  desc: "Soft, pillowy puff puff in a party-sized pack." },
  { id: 11, cat: "Small Chops", icon: "🍗", name: "Grilled Chicken Bites",    price: 15000, desc: "Marinated, grilled and glazed — juicy in every bite." },
  { id: 12, cat: "Small Chops", icon: "✨", name: "Deluxe Small Chops Platter", price: 20000, desc: "Our fullest spread: everything in the Classic, plus gizzard and grills." },
  // --- Trays ---
  { id: 13, cat: "Trays",      icon: "🥂", name: "Mini Party Tray",          price: 35000, desc: "Serves 15–20 guests. A neat spread for intimate gatherings." },
  { id: 14, cat: "Trays",      icon: "👨‍👩‍👧", name: "Family Feast Tray",        price: 50000, desc: "Serves 25–35 guests. Generous and crowd-pleasing." },
  { id: 15, cat: "Trays",      icon: "🎉", name: "Celebration Tray",         price: 65000, desc: "Serves 40–50 guests. Birthdays, showers and send-forths." },
  { id: 16, cat: "Trays",      icon: "💃", name: "Grand Owambe Tray",        price: 85000, desc: "Serves 60+ guests. The full owambe experience on one tray." },
  // --- Drinks ---
  { id: 17, cat: "Drinks",     icon: "🌺", name: "Fresh Zobo (5L)",          price: 10000, desc: "Chilled hibiscus brew with ginger and pineapple." },
  { id: 18, cat: "Drinks",     icon: "🍹", name: "Chapman Pitcher",          price: 12000, desc: "The Nigerian classic — fruity, fizzy and refreshing." },
  { id: 19, cat: "Drinks",     icon: "🥛", name: "Tigernut Milk (5L)",       price: 11000, desc: "Creamy, naturally sweet kunun aya, made fresh." },
  { id: 20, cat: "Drinks",     icon: "🍍", name: "Fruit Punch (5L)",         price: 15000, desc: "A vibrant blend of tropical fruits, served chilled." }
];

/* ---------- helpers ---------- */
function $(id){ return document.getElementById(id); }
function fmt(n){ return "\u20A6" + n.toLocaleString("en-NG"); }
function prod(id){
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
}
function cartCount(){
  var n = 0;
  for (var k in cart) n += cart[k];
  return n;
}
function subtotal(){
  var s = 0;
  for (var k in cart) s += prod(+k).price * cart[k];
  return s;
}
function fee(){ return (method === "delivery" && cartCount()) ? DELIVERY_FEE : 0; }

/* ---------- state ---------- */
var method = "pickup";
var cart = loadCart();
var order = {};
var activeCat = "All";

/* ---------- menu ---------- */
function renderFilters(){
  $("filters").innerHTML = CATS.map(function(c){
    return '<button class="fbtn' + (c === activeCat ? " on" : "") + '" onclick="setCat(\'' + c + '\')">' + c + '</button>';
  }).join("");
}
function setCat(c){ activeCat = c; renderFilters(); renderMenu(); }

function renderMenu(){
  var list = PRODUCTS.filter(function(p){ return activeCat === "All" || p.cat === activeCat; });
  $("grid").innerHTML = list.map(function(p){
    return '<div class="card">'
      + '<div class="card-img">' + p.icon + '</div>'
      + '<div class="card-body">'
      + '<div class="card-cat">' + p.cat + '</div>'
      + '<h3 class="card-name">' + p.name + '</h3>'
      + '<p class="card-desc">' + p.desc + '</p>'
      + '<div class="card-foot"><span class="card-price">' + fmt(p.price) + '</span>'
      + '<button class="add-btn" onclick="addToCart(' + p.id + ',this)">Add to cart</button></div>'
      + '</div></div>';
  }).join("");
}

/* ---------- cart ---------- */
function addToCart(id, btn){
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  if (btn){
    btn.classList.add("added");
    btn.textContent = "Added \u2713";
    setTimeout(function(){
      btn.classList.remove("added");
      btn.textContent = "Add to cart";
    }, 900);
  }
  toast(prod(id).name + " added to your cart");
}
function changeQty(id, d){
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}
function renderCart(){
  var n = cartCount();
  $("cartCount").textContent = n;
  var keys = Object.keys(cart);
  if (!keys.length){
    $("cartItems").innerHTML = '<div class="cart-empty">Your cart is empty &mdash;<br>add something delicious.</div>';
  } else {
    $("cartItems").innerHTML = keys.map(function(k){
      var p = prod(+k);
      return '<div class="ci">'
        + '<div class="ci-ic">' + p.icon + '</div>'
        + '<div class="ci-info"><b>' + p.name + '</b><span>' + fmt(p.price) + ' each</span></div>'
        + '<div class="ci-qty">'
        + '<button onclick="changeQty(' + p.id + ',-1)">&minus;</button>'
        + '<span>' + cart[k] + '</span>'
        + '<button onclick="changeQty(' + p.id + ',1)">+</button>'
        + '</div></div>';
    }).join("");
  }
  var sub = subtotal();
  $("subTotal").textContent = fmt(sub);
  $("feeRow").style.display = (method === "delivery" && n) ? "flex" : "none";
  $("feeVal").textContent = fmt(fee());
  $("grandTotal").textContent = fmt(sub + fee());
  saveCart();
}
function setMethod(m){
  method = m;
  $("mPickup").classList.toggle("on", m === "pickup");
  $("mDelivery").classList.toggle("on", m === "delivery");
  saveCart();
  renderCart();
}
function toggleCart(force){
  var open = (typeof force === "boolean") ? force : !$("drawer").classList.contains("open");
  $("drawer").classList.toggle("open", open);
  $("overlay").classList.toggle("open", open || $("modal").classList.contains("open"));
}
function toggleNav(force){
  var n = $("nav");
  if (typeof force === "boolean") n.classList.toggle("open", force);
  else n.classList.toggle("open");
}

/* ---------- checkout ---------- */
function minDateTime(){
  var d = new Date(Date.now() + 24 * 3600 * 1000);
  function p(x){ return (x < 10 ? "0" : "") + x; }
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate())
       + "T" + p(d.getHours()) + ":" + p(d.getMinutes());
}
function openCheckout(){
  if (!cartCount()){ toast("Your cart is empty \u2014 add something delicious first"); return; }
  toggleCart(false);
  order = { step: 1, code: "" };
  renderStep();
  $("modal").classList.add("open");
  $("overlay").classList.add("open");
}
function closeModal(){
  $("modal").classList.remove("open");
  if (!$("drawer").classList.contains("open")) $("overlay").classList.remove("open");
}
function renderStep(){
  var bar = $("stepsBar").children, i;
  for (i = 0; i < 3; i++) bar[i].className = i < order.step ? "on" : "";
  if (order.step === 1){
    $("sheetBody").innerHTML =
      '<h3 class="co-title">Your details</h3>'
      + '<p class="co-sub">Step 1 of 3 \u2014 tell us where and when</p>'
      + '<div class="field"><label>Your name</label><input id="coName" type="text" placeholder="Full name"></div>'
      + '<div class="field"><label>Phone / WhatsApp</label><input id="coPhone" type="tel" placeholder="0801 234 5678"></div>'
      + '<div class="field"><label>' + (method === "delivery" ? "Delivery" : "Pickup") + ' date &amp; time</label><input id="coWhen" type="datetime-local" min="' + minDateTime() + '"></div>'
      + (method === "delivery" ? '<div class="field"><label>Delivery address</label><textarea id="coAddr" rows="2" placeholder="Street, area, nearest landmark"></textarea></div>' : '')
      + '<div class="policy-note">Everything is made fresh: we need at least 24 hours&#39; notice, and we rest on Sundays.</div>'
      + '<button class="btn-gold submit" onclick="toPayment()">Continue to payment</button>';
  } else if (order.step === 2){
    $("sheetBody").innerHTML =
      '<h3 class="co-title">Payment</h3>'
      + '<p class="co-sub">Step 2 of 3 \u2014 bank transfer only, before delivery</p>'
      + '<div class="bank">'
      + '<div class="row"><span>Bank</span><b>' + BANK.bank + '</b></div>'
      + '<div class="row"><span>Account number</span><b>' + BANK.num + '</b><button class="copy" onclick="copyAcct()">Copy</button></div>'
      + '<div class="row"><span>Account name</span><b>' + BANK.name + '</b></div>'
      + '<div class="row"><span>Amount</span><b>' + fmt(order.total) + '</b></div>'
      + '</div>'
      + '<div class="policy-note">Transfer the exact amount, then confirm \u2014 your order goes to the kitchen and to our WhatsApp. No refunds within 48 hours of your delivery date.</div>'
      + '<button class="btn-gold submit" onclick="toConfirm()">I&#39;ve paid \u2014 confirm order</button>'
      + '<a class="backlink" href="#" onclick="order.step=1;renderStep();return false;">&larr; Back to details</a>';
  } else {
    $("sheetBody").innerHTML =
      '<div class="done-badge">&#10003;</div>'
      + '<div class="order-code">' + order.code + '</div>'
      + '<p class="done-sub">Thank you, ' + order.name.split(" ")[0] + '! Your order is with the kitchen.<br>Tap below to send it to our WhatsApp so we can confirm your ' + (method === "delivery" ? "delivery" : "pickup") + ' time.</p>'
      + '<button class="btn-gold submit" onclick="sendOrderWA()">Send order on WhatsApp</button>'
      + '<a class="backlink" href="#" onclick="closeModal();return false;">Done</a>';
  }
}
function toPayment(){
  var name = $("coName").value.trim(), phone = $("coPhone").value.trim(), when = $("coWhen").value;
  var addr = method === "delivery" ? $("coAddr").value.trim() : "";
  if (!name || !phone || !when){ toast("Please fill in your name, phone and date"); return; }
  if (method === "delivery" && !addr){ toast("Please add your delivery address"); return; }
  var d = new Date(when);
  if (d.getDay() === 0){ toast("We rest on Sundays \u2014 please pick Monday to Saturday"); return; }
  if (d.getTime() < Date.now() + 24 * 3600 * 1000){ toast("We need at least 24 hours\u2019 notice \u2014 please pick a later time"); return; }
  order.name = name; order.phone = phone; order.when = when; order.addr = addr;
  order.sub = subtotal(); order.fee = fee(); order.total = order.sub + order.fee;
  order.step = 2; renderStep();
}
function orderLines(){
  return Object.keys(cart).map(function(k){
    var p = prod(+k);
    return "\u2022 " + cart[k] + "\u00D7 " + p.name + " \u2014 " + fmt(p.price * cart[k]);
  }).join("\n");
}
function toConfirm(){
  order.code = "RKL-" + Math.floor(1000 + Math.random() * 9000);
  order.msg = "Hello Rukkels! New order " + order.code + "\n\n"
    + orderLines() + "\n\n"
    + "Subtotal: " + fmt(order.sub) + "\n"
    + (method === "delivery" ? "Delivery: " + fmt(order.fee) + "\n" : "Pickup: free\n")
    + "Total: " + fmt(order.total) + "\n\n"
    + "Name: " + order.name + "\n"
    + "Phone: " + order.phone + "\n"
    + (method === "delivery"
        ? "Delivery: " + order.when.replace("T", " at ") + "\nAddress: " + order.addr + "\n"
        : "Pickup: " + order.when.replace("T", " at ") + "\n")
    + "\nPaid by bank transfer (" + BANK.bank + ").";
  order.step = 3; renderStep();
  cart = {}; renderCart();
}
function sendOrderWA(){
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(order.msg), "_blank");
}

/* ---------- catering form ---------- */
function caterSubmit(e){
  e.preventDefault();
  var name = $("evName").value.trim(), phone = $("evPhone").value.trim();
  var type = $("evType").value, guests = $("evGuests").value;
  var date = $("evDate").value, msg = $("evMsg").value.trim();
  if (!name || !phone || !date){ toast("Please add your name, phone and event date"); return false; }
  var d = new Date(date + "T12:00:00");
  if (d.getDay() === 0){ toast("We rest on Sundays \u2014 please pick another date"); return false; }
  var soon = new Date(); soon.setDate(soon.getDate() + 1); soon.setHours(0, 0, 0, 0);
  if (d < soon){ toast("We need at least 24 hours\u2019 notice \u2014 please pick a later date"); return false; }
  var text = "Hello Rukkels! Catering request\n\n"
    + "Name: " + name + "\nPhone: " + phone + "\n"
    + "Event: " + type + "\nGuests: " + guests + "\nDate: " + date + "\n"
    + (msg ? "Details: " + msg + "\n" : "")
    + "\nSent from the website.";
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank");
  toast("Opening WhatsApp \u2014 press send and we\u2019ll take it from there");
  e.target.reset();
  return false;
}

/* ---------- small utilities ---------- */
function copyAcct(){
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(BANK.num);
  }
  toast("Account number copied \u2014 " + BANK.num);
}
var toastT;
function toast(msg){
  var t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(function(){ t.classList.remove("show"); }, 2600);
}

/* ---------- extras: cart memory + closed banner ---------- */
function loadCart(){
  try{
    var m = localStorage.getItem("rukkels_method");
    if (m === "delivery" || m === "pickup") method = m;
    var raw = localStorage.getItem("rukkels_cart");
    if (raw){
      var parsed = JSON.parse(raw), clean = {};
      for (var k in parsed){
        if (prod(+k) && parsed[k] > 0) clean[k] = parsed[k];
      }
      return clean;
    }
  } catch(e){}
  return {};
}
function saveCart(){
  try{
    localStorage.setItem("rukkels_cart", JSON.stringify(cart));
    localStorage.setItem("rukkels_method", method);
  } catch(e){}
}
function closedCheck(){
  var now = new Date(), day = now.getDay(), hr = now.getHours();
  var b = $("closedBanner");
  if (!b) return;
  if (day === 0){
    b.textContent = "We rest on Sundays \u2014 orders placed now will be prepared from Monday. \uD83D\uDC9B";
    b.classList.add("show");
  } else if (hr < 8 || hr >= 17){
    b.textContent = "We\u2019re closed right now (Mon\u2013Sat, 8am\u20135pm) \u2014 orders placed now start from 8am.";
    b.classList.add("show");
  } else {
    b.classList.remove("show");
  }
}

/* ---------- page behaviour ---------- */
var io = new IntersectionObserver(function(es){
  es.forEach(function(e){
    if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

window.addEventListener("scroll", function(){
  $("hd").classList.toggle("scrolled", window.scrollY > 10);
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape"){ closeModal(); toggleCart(false); toggleNav(false); }
});

/* ---------- init ---------- */
$("evDate").min = minDateTime().slice(0, 10);
renderFilters();
renderMenu();
setMethod(method);
closedCheck();
setInterval(closedCheck, 60000);
```

This version has everything: the 20 products, cart and checkout, all your business rules, **plus** the three extras (cart memory, closed banner, WhatsApp preview support) and the testimonials wiring. The very last line must be `setInterval(closedCheck, 60000);` — if your file ends there, the copy is complete.

After saving, open `index.html` and you should see the full body again. It's about 8:45am now, so the closed banner should be hidden — but if you open the site before 8am, after 5pm, or tomorrow (Sunday), you'll see the notice bar at the top. Let me know how it looks, Ma'am.
