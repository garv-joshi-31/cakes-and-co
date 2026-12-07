/* ===========================================================
   Cakes & Co.: settings. Edit CONFIG and PRODUCTS to match the bakery.
   =========================================================== */
const CONFIG = {
  phone: "9302180480",
  waNumber: "919302180480",
  address: "Aakriti Eco City, Bawadiya Kalan, Bhopal, Madhya Pradesh",
  timeZone: "Asia/Kolkata",
  // Sample hours until the owner confirms. [open, close] in 24h format.
  hours: {
    Mon:["10:00","21:00"], Tue:["10:00","21:00"], Wed:["10:00","21:00"],
    Thu:["10:00","21:00"], Fri:["10:00","21:00"], Sat:["10:00","21:30"], Sun:["10:00","21:30"]
  },
  upiId: "",            // add the bakery's UPI ID to show the "Pay with UPI app" link
  upiName: "Cakes & Co",
  birthdayDiscount: 0.25,
  cakesForFreeBento: 5
};

// Sample menu and prices until the owner confirms. base = price of the first size.
const PRODUCTS = [
  { id:"chocolate-truffle", name:"Chocolate Truffle", cat:"Classic", base:550, sizes:"cake", img:"images/chocolate-truffle.jpg",
    desc:"Chocolate sponge with chocolate ganache.", body:"#6B3F2F", cream:"#4A2C22", top:"cherry" },
  { id:"red-velvet", name:"Red Velvet", cat:"Classic", base:650, sizes:"cake", img:"images/red-velvet.jpg",
    desc:"Red sponge with cream cheese frosting.", body:"#B63A4B", cream:"#FFF4EE", top:"crumb" },
  { id:"butterscotch", name:"Butterscotch", cat:"Classic", base:500, sizes:"cake", img:"images/butterscotch.jpg",
    desc:"Cream cake with a butterscotch caramel drizzle.", body:"#E8B86A", cream:"#F6DDA0", top:"praline" },
  { id:"black-forest", name:"Black Forest", cat:"Classic", base:550, sizes:"cake", img:"images/black-forest.jpg",
    desc:"Chocolate sponge, whipped cream and cherries.", body:"#5A3326", cream:"#FFF6EC", top:"cherry" },
  { id:"white-forest", name:"White Forest", cat:"Classic", base:550, sizes:"cake", img:"images/white-forest.jpg",
    desc:"Vanilla sponge with whipped cream and a chocolate drizzle.", body:"#FFF6EC", cream:"#FFFFFF", top:"crumb" },
  { id:"pineapple", name:"Pineapple", cat:"Fruity", base:480, sizes:"cake", img:"images/pineapple.jpg",
    desc:"Vanilla sponge with pineapple pieces.", body:"#F5E2A5", cream:"#FFFBEA", top:"pineapple" },
  { id:"fresh-fruit", name:"Fresh Fruit", cat:"Fruity", base:650, sizes:"cake", img:"images/fresh-fruit.jpg",
    desc:"Whipped cream cake topped with fresh fruit.", body:"#F9E8D2", cream:"#FFFFFF", top:"berries" },
  { id:"blueberry", name:"Blueberry", cat:"Fruity", base:650, sizes:"cake", img:"images/blueberry.jpg",
    desc:"Cream cake with a blueberry layer, topped with fresh blueberries.", body:"#9C8BC9", cream:"#F1ECFB", top:"berries" },
  { id:"hazelnut-cheesecake", name:"Hazelnut Cheesecake", cat:"Cheesecake", base:700, sizes:"cake", img:"images/hazelnut-cheesecake.jpg",
    desc:"Cheesecake on a biscuit base with a chocolate top and hazelnuts.", body:"#F6E6CF", cream:"#6B3F2F", top:"crumb" },
  { id:"bento-choco", name:"Bento Cake, Chocolate", cat:"Bento", base:250, sizes:"bento", tag:"250 g", img:"images/bento-choco.jpg",
    desc:"A small single-serve chocolate cake.", body:"#6B3F2F", cream:"#F6B8C4", top:"cherry" },
  { id:"bento-strawberry", name:"Bento Cake, Strawberry", cat:"Bento", base:250, sizes:"bento", tag:"250 g", img:"images/bento-strawberry.jpg",
    desc:"A small single-serve cake topped with fresh strawberries.", body:"#F4A6B5", cream:"#FFF3F6", top:"berries" },
  { id:"cupcakes", name:"Cupcakes, box of 6", cat:"Treats", base:360, sizes:"box", treat:true, img:"images/cupcakes.jpg",
    desc:"Frosted cupcakes with sprinkles.", body:"#E8B86A", cream:"#F6B8C4", top:"sprinkles" },
  { id:"brownies", name:"Brownies, box of 6", cat:"Treats", base:320, sizes:"box", treat:true, img:"images/brownies.jpg",
    desc:"Chocolate brownies with a chocolate drizzle.", body:"#4A2C22", cream:"#4A2C22", top:"crumb" }
];

const SIZE_OPTIONS = {
  cake:  [{ label:"500 g", mult:1 }, { label:"1 kg", mult:1.9 }],
  bento: [{ label:"250 g", mult:1 }],
  box:   [{ label:"Box of 6", mult:1 }]
};

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const rupee = n => "₹" + Math.round(n).toLocaleString("en-IN");
const priceFor = (p, i) => Math.round(p.base * SIZE_OPTIONS[p.sizes][i].mult / 10) * 10;
const isCake = p => !p.treat;
const cleanPhone = v => v.replace(/\D/g, "").slice(-10);
const sameDayMonth = (a, b) => !!a && !!b && a.slice(5) === b.slice(5);   // "YYYY-MM-DD" strings

function to12h(t){
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return h + (m ? ":" + String(m).padStart(2, "0") : "") + " " + ap;
}

function cakeSVG(p){
  const { body, cream, top } = p;
  const crumb = cream === "#4A2C22" ? "#7A4A38" : "#FFF4EE";
  const tops = {
    cherry: `<circle cx="100" cy="62" r="8" fill="#C0273D"/><path d="M100 55 q4 -12 12 -14" stroke="#3F6B3A" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    berries: `<circle cx="86" cy="65" r="7" fill="#D8344F"/><circle cx="102" cy="60" r="7" fill="#5B4A9E"/><circle cx="117" cy="66" r="7" fill="#D8344F"/>`,
    pineapple: `<path d="M84 67 q16 -20 32 0z" fill="#F2C94C" stroke="#C99A1E" stroke-width="1.5"/>`,
    praline: `<path d="M82 68 l7 -11 l7 11z M97 67 l8 -13 l8 13z M111 68 l6 -9 l6 9z" fill="#B8742F"/>`,
    crumb: `<circle cx="86" cy="66" r="3.5" fill="${crumb}"/><circle cx="99" cy="61" r="4.5" fill="${crumb}"/><circle cx="113" cy="65" r="3.5" fill="${crumb}"/><circle cx="106" cy="70" r="2.5" fill="${crumb}"/>`,
    sprinkles: `<g stroke-width="2.5" stroke-linecap="round"><path d="M82 68 l5 -2" stroke="#FFD166"/><path d="M93 63 l4 3" stroke="#7AD3B0"/><path d="M104 66 l5 -2" stroke="#fff"/><path d="M115 63 l4 3" stroke="#FFD166"/></g>`
  };
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Drawing of ${p.name}">
    <ellipse cx="100" cy="160" rx="74" ry="11" fill="#fff" stroke="#6B4A46" stroke-width="1.8"/>
    <path d="M44 100 v52 q56 18 112 0 v-52z" fill="${body}" stroke="#6B4A46" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M44 124 q56 16 112 0" fill="none" stroke="${cream}" stroke-width="6" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="100" cy="100" rx="56" ry="15" fill="${cream}" stroke="#6B4A46" stroke-width="1.8"/>
    ${tops[top] || ""}
  </svg>`;
}

// Real photo when the product has one, otherwise the drawing.
function photoHTML(p){
  return p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : cakeSVG(p);
}

function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2800);
}

async function copyText(text, okMsg){
  try { await navigator.clipboard.writeText(text); toast(okMsg); }
  catch (e) { toast("Couldn't copy. Please select the text and copy it."); }
}

/* ---------- storage (per-device convenience; always guarded) ---------- */
function readJSON(key, fallback){
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch (e) { return fallback; }
}
function writeJSON(key, val){ try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

/* ---------- shop ---------- */
let activeCat = "All";

function renderFilters(){
  const cats = ["All", ...new Set(PRODUCTS.map(p => p.cat))];
  $("#filters").innerHTML = cats.map(c =>
    `<button class="chip" type="button" role="tab" aria-selected="${c === activeCat}" data-cat="${c}">${c}</button>`).join("");
}

function renderProducts(){
  const list = PRODUCTS.filter(p => activeCat === "All" || p.cat === activeCat);
  $("#productGrid").innerHTML = list.map(p => {
    const opts = SIZE_OPTIONS[p.sizes];
    const select = opts.length > 1
      ? `<select aria-label="Size for ${p.name}" data-size="${p.id}">${opts.map((o, i) => `<option value="${i}">${o.label}</option>`).join("")}</select>`
      : `<small class="tiny">${opts[0].label}</small>`;
    return `<article class="product">
      <div class="photo">${photoHTML(p)}${p.tag ? `<span class="tag">${p.tag}</span>` : ""}</div>
      <div class="pinfo">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="prow">${select}<span class="price" data-price="${p.id}">${rupee(priceFor(p, 0))}</span></div>
        <button class="btn small add" type="button" data-add="${p.id}">Add to cart</button>
      </div>
    </article>`;
  }).join("");
}

$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  activeCat = b.dataset.cat;
  renderFilters();
  renderProducts();
});
$("#productGrid").addEventListener("change", e => {
  const id = e.target.dataset.size;
  if (!id) return;
  const p = PRODUCTS.find(x => x.id === id);
  $(`[data-price="${id}"]`).textContent = rupee(priceFor(p, +e.target.value));
});
$("#productGrid").addEventListener("click", e => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const id = b.dataset.add;
  const sel = $(`[data-size="${id}"]`);
  addToCart(id, sel ? +sel.value : 0);
});

/* ---------- cart ---------- */
let cart = readJSON("cc_cart", []);
if (!Array.isArray(cart)) cart = [];
cart = cart.filter(i => i && PRODUCTS.some(p => p.id === i.id) && Number.isInteger(i.qty) && i.qty > 0 &&
  Number.isInteger(i.size) && i.size >= 0 && i.size < SIZE_OPTIONS[PRODUCTS.find(p => p.id === i.id).sizes].length);

const saveCart = () => writeJSON("cc_cart", cart);

function addToCart(id, size){
  const row = cart.find(i => i.id === id && i.size === size);
  if (row) row.qty++; else cart.push({ id, size, qty:1 });
  saveCart(); renderCart(); toast("Added to cart");
}
function changeQty(id, size, d){
  const row = cart.find(i => i.id === id && i.size === size);
  if (!row) return;
  row.qty += d;
  if (row.qty <= 0) cart = cart.filter(i => i !== row);
  saveCart(); renderCart();
}

/* loyalty stamps, kept on this device and keyed by phone number */
const loadLoyalty = () => { const v = readJSON("cc_loyalty", {}); return v && typeof v === "object" ? v : {}; };
const cakesBefore = phone => { const n = loadLoyalty()[phone]; return Number.isInteger(n) && n > 0 ? n : 0; };

function renderStamps(count, text){
  const per = CONFIG.cakesForFreeBento;
  const filled = count % per;
  let html = "";
  for (let i = 1; i <= per; i++){
    html += i === per ? `<i class="gift" title="Free bento cake">Free</i>`
                      : `<i class="${i <= filled ? "on" : ""}">${i}</i>`;
  }
  $("#stampCard").innerHTML = html;
  if (text) $("#stampText").textContent = text;
}

function computeOrder(){
  const lines = cart.map(i => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return { p, size:i.size, qty:i.qty, unit:priceFor(p, i.size), label:SIZE_OPTIONS[p.sizes][i.size].label };
  });
  const subtotal = lines.reduce((s, l) => s + l.unit * l.qty, 0);
  const cakeCount = lines.filter(l => isCake(l.p)).reduce((s, l) => s + l.qty, 0);
  const phone = cleanPhone($("#cPhone").value);
  const before = phone.length === 10 ? cakesBefore(phone) : 0;
  const per = CONFIG.cakesForFreeBento;
  const freeBentos = phone.length === 10 ? Math.floor((before + cakeCount) / per) - Math.floor(before / per) : 0;
  const birthday = sameDayMonth($("#cDob").value, $("#cDate").value);
  const discount = birthday ? Math.round(subtotal * CONFIG.birthdayDiscount) : 0;
  return { lines, subtotal, cakeCount, phone, before, freeBentos, birthday, discount, total: subtotal - discount };
}

function renderCart(){
  $("#sendBox").hidden = true;
  const n = cart.reduce((s, i) => s + i.qty, 0);
  $("#cartCount").textContent = n;
  const empty = cart.length === 0;
  $("#cartEmpty").hidden = !empty;
  $("#checkout").hidden = empty;

  const o = computeOrder();
  $("#cartItems").innerHTML = o.lines.map(l => `
    <li class="item">
      <div class="th">${photoHTML(l.p)}</div>
      <div>
        <b>${l.p.name}</b>
        <small>${l.label} · ${rupee(l.unit)}</small>
        <div class="qty">
          <button type="button" aria-label="Fewer ${l.p.name}" data-q="-1" data-id="${l.p.id}" data-size="${l.size}">−</button>
          <span>${l.qty}</span>
          <button type="button" aria-label="More ${l.p.name}" data-q="1" data-id="${l.p.id}" data-size="${l.size}">+</button>
        </div>
      </div>
      <div class="ip">${rupee(l.unit * l.qty)}</div>
    </li>`).join("") +
    (o.freeBentos > 0 ? `
    <li class="item">
      <div class="th">${photoHTML(PRODUCTS.find(p => p.id === "bento-strawberry"))}</div>
      <div><b>Bento Cake, 250 g</b><small>Free with your ${CONFIG.cakesForFreeBento}th cake</small></div>
      <div class="ip free">Free</div>
    </li>` : "");

  let t = `<div><dt>Subtotal</dt><dd>${rupee(o.subtotal)}</dd></div>`;
  if (o.discount) t += `<div class="save"><dt>Birthday discount (25%)</dt><dd>−${rupee(o.discount)}</dd></div>`;
  if (o.freeBentos) t += `<div class="save"><dt>Free bento cake</dt><dd>${rupee(0)}</dd></div>`;
  t += `<div class="grand"><dt>Total</dt><dd>${rupee(o.total)}</dd></div>`;
  $("#totals").innerHTML = t;

  const msgs = [];
  if ($("#cDob").value && $("#cDate").value && !o.birthday)
    msgs.push("The birthday discount applies when your pickup date is your birthday.");
  if (o.phone.length === 10 && !o.freeBentos && o.cakeCount){
    const per = CONFIG.cakesForFreeBento;
    const left = per - ((o.before + o.cakeCount) % per);
    msgs.push(`${left} more cake${left > 1 ? "s" : ""} after this order to get a free bento cake.`);
  }
  const perk = $("#perkMsg");
  perk.hidden = msgs.length === 0;
  perk.textContent = msgs.join(" ");

  if (o.phone.length === 10)
    renderStamps(o.before, `Stamps on this device for ${o.phone}: ${o.before % CONFIG.cakesForFreeBento} of ${CONFIG.cakesForFreeBento - 1}.`);
}

$("#cartItems").addEventListener("click", e => {
  const b = e.target.closest("[data-q]");
  if (b) changeQty(b.dataset.id, +b.dataset.size, +b.dataset.q);
});
["cPhone","cDob","cDate","cTime","cMsg","cName"].forEach(id => $("#" + id).addEventListener("input", renderCart));

/* drawer */
let lastFocus = null;
function openCart(){
  lastFocus = document.activeElement;
  $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden","false"); $("#scrim").hidden = false;
  renderCart(); $("#closeCart").focus();
}
function closeCart(){
  $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden","true"); $("#scrim").hidden = true;
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#scrim").addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#drawer").classList.contains("open")) closeCart(); });

/* checkout: review, then send through real links */
function validate(){
  const name = $("#cName").value.trim();
  const phone = cleanPhone($("#cPhone").value);
  if (!name){ toast("Please add your name"); $("#cName").focus(); return null; }
  if (phone.length !== 10){ toast("Please enter a 10-digit phone number"); $("#cPhone").focus(); return null; }
  if (!$("#cDate").value){ toast("Please choose a pickup date"); $("#cDate").focus(); return null; }
  return { name, phone };
}

function orderText(o, who){
  const lines = o.lines.map(l => `• ${l.p.name} (${l.label}) x${l.qty} = ${rupee(l.unit * l.qty)}`);
  if (o.freeBentos) lines.push(`• FREE Bento Cake 250 g x${o.freeBentos} (5th cake offer)`);
  const msg = $("#cMsg").value.trim();
  const time = $("#cTime").value;
  return [
    "Hi Cakes & Co., I'd like to place an order:", "",
    ...lines, "",
    o.discount ? `Birthday discount: -${rupee(o.discount)}` : null,
    `Total: ${rupee(o.total)}`, "",
    `Name: ${who.name}`,
    `Phone: ${who.phone}`,
    `Pickup: ${$("#cDate").value}${time ? " at " + to12h(time) : ""}`,
    msg ? `Message on cake: ${msg}` : null,
    o.discount ? "(Birthday order)" : null
  ].filter(x => x !== null).join("\n");
}

let pending = null;
$("#reviewBtn").addEventListener("click", () => {
  const who = validate();
  if (!who) return;
  const o = computeOrder();
  const text = orderText(o, who);
  pending = { o, who, text };
  $("#orderPre").textContent = text;
  $("#waSend").href = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(text)}`;
  const upi = $("#upiSend");
  if (CONFIG.upiId){
    upi.hidden = false;
    upi.href = "upi://pay?" + new URLSearchParams({ pa:CONFIG.upiId, pn:CONFIG.upiName, am:String(o.total), cu:"INR", tn:"Cakes & Co order" });
  } else upi.hidden = true;
  $("#sendBox").hidden = false;
  $("#sendBox").scrollIntoView({ behavior:"smooth", block:"nearest" });
});
$("#copyOrder").addEventListener("click", () => pending && copyText(pending.text, "Order copied. Paste it into WhatsApp."));

$("#waSend").addEventListener("click", () => {
  if (!pending) return;
  const { o, who } = pending;
  const db = loadLoyalty();
  db[who.phone] = o.before + o.cakeCount;
  writeJSON("cc_loyalty", db);
  setTimeout(() => {                         // let the link open first
    renderStamps(db[who.phone]);
    cart = []; saveCart(); pending = null;
    renderCart(); closeCart();
    toast("WhatsApp is opening. Send the message to place your order.");
  }, 400);
});

/* ---------- info sections ---------- */
const ORDER = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
function bakeryNow(){
  const parts = new Intl.DateTimeFormat("en-US", { timeZone:CONFIG.timeZone, weekday:"short", hour:"2-digit", minute:"2-digit", hour12:false }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  return { day:get("weekday"), mins:(+get("hour") % 24) * 60 + +get("minute") };
}
function renderInfo(){
  $("#addr").textContent = CONFIG.address;
  const pretty = CONFIG.phone.replace(/(\d{5})(\d{5})/, "$1 $2");
  $("#phoneText").textContent = pretty;
  $("#phoneLink").href = "tel:+91" + CONFIG.phone;
  $("#waLink").href = "https://wa.me/" + CONFIG.waNumber;
  $("#copyPhone").addEventListener("click", () => copyText(CONFIG.phone, "Number copied"));

  const now = bakeryNow();
  $("#hoursTable").innerHTML = ORDER.map(d => {
    const [o, c] = CONFIG.hours[d];
    return `<tr class="${d === now.day ? "today" : ""}"><td>${d}</td><td>${to12h(o)} – ${to12h(c)}</td></tr>`;
  }).join("");

  const [o, c] = CONFIG.hours[now.day];
  const toM = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const open = now.mins >= toM(o) && now.mins < toM(c);
  $("#openNow").innerHTML = open
    ? `<b class="on"></b>Open now, closes at ${to12h(c)}`
    : `<b class="off"></b>Closed right now. Today's hours: ${to12h(o)} – ${to12h(c)}`;
}

$("#inquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const text = `Hi Cakes & Co., I'm ${$("#iName").value.trim()} (${$("#iPhone").value.trim()}).\n\n${$("#iMsg").value.trim()}`;
  $("#inqLink").href = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(text)}`;
  $("#inqBox").hidden = false;
});

/* ---------- init ---------- */
renderFilters(); renderProducts(); renderInfo(); renderStamps(0); renderCart();
const todayISO = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("#cDate").min = todayISO;
