/* =========================================================
   Freedom Fashion Brand — app.js
   Shared header, footer, cart and page logic for every page.
   Needs data.js and garments.js loaded first.
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => CONFIG.currency + n.toLocaleString("en-IN");
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const PAGE = document.body.dataset.page || "home";
const SIZES = ["S", "M", "L", "XL", "XXL"];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const messengerUrl = CONFIG.facebookPageId
  ? `https://m.me/${CONFIG.facebookPageId}`
  : CONFIG.facebookUrl;

const ICONS = {
  bag: '<svg viewBox="0 0 24 24" class="ico"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  home: '<svg viewBox="0 0 24 24" class="ico"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></svg>',
  grid: '<svg viewBox="0 0 24 24" class="ico"><rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/></svg>',
  info: '<svg viewBox="0 0 24 24" class="ico"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  chat: '<svg viewBox="0 0 24 24" class="ico"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" class="ico i-moon"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" class="ico i-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  left: '<svg viewBox="0 0 24 24" class="ico"><path d="M15 5l-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" class="ico"><path d="M9 5l7 7-7 7"/></svg>',
};

const NAV = [
  { href: "index.html", label: "Home", page: "home", icon: "home" },
  { href: "shop.html", label: "Shop", page: "shop", icon: "grid" },
  { href: "about.html", label: "About", page: "about", icon: "info" },
  { href: "contact.html", label: "Contact", page: "contact", icon: "chat" },
];

/* ---------------- Layout (header, footer, cart, menu) ---------------- */
function renderLayout() {
  const active = (p) => (p === PAGE || (PAGE === "product" && p === "shop") ? "active" : "");

  const header = `
  <div class="topline" aria-hidden="true"></div>
  <header class="header" id="header">
    <div class="container nav">
      <a href="index.html" class="brand" aria-label="${CONFIG.brand} home">
        <img src="images/logo.svg" alt="" width="36" height="36" />
        <span>FREEDOM FASHION<small>BRAND · GAZIPUR</small></span>
      </a>
      <nav class="menu" aria-label="Main">
        ${NAV.map((n) => `<a href="${n.href}" class="${active(n.page)}">${n.label}</a>`).join("")}
      </nav>
      <div class="nav-actions">
        <a href="contact.html" class="nav-link">Help</a>
        <button class="theme-btn" data-theme-toggle aria-label="Switch between light and dark mode">${ICONS.moon}${ICONS.sun}</button>
        <button class="bag-btn" data-open-cart aria-label="Open bag">Bag <span class="bag-count" data-cart-count>0</span></button>
        <button class="icon-btn burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer-big">FREEDOM</div>
      <div class="footer-grid">
        <div class="footer-brand">
          <p>Wear your freedom. Modern, comfortable clothing designed in Gazipur, Bangladesh.</p>
          <div class="btn-row">
            <a href="${messengerUrl}" target="_blank" rel="noopener" class="btn btn-dark btn-sm">Messenger</a>
            <a href="https://wa.me/${CONFIG.whatsappNumber}" target="_blank" rel="noopener" class="btn btn-line btn-sm">WhatsApp</a>
            <a href="${CONFIG.facebookUrl}" target="_blank" rel="noopener" class="btn btn-line btn-sm">Facebook</a>
          </div>
        </div>
        <div><h5>Shop</h5>${Object.entries(CATEGORIES).map(([k, v]) => `<a href="shop.html?cat=${k}">${v}</a>`).join("")}</div>
        <div><h5>Company</h5><a href="about.html">About</a><a href="contact.html">Contact</a><a href="contact.html#faq">Delivery &amp; exchange</a></div>
        <div><h5>Contact</h5>
          <a href="tel:${CONFIG.phoneIntl}">${CONFIG.phone}</a>
          <a href="mailto:${CONFIG.email}" class="break">${CONFIG.email}</a>
          <a href="${CONFIG.facebookUrl}" target="_blank" rel="noopener">Facebook page</a>
          <span>${CONFIG.address}</span>
        </div>
      </div>
      <div class="copyright"><span>© ${new Date().getFullYear()} ${CONFIG.brand}</span><span>${CONFIG.addressShort}</span></div>
    </div>
  </footer>

  <nav class="drawer" id="menu" aria-label="Mobile">
    <div class="drawer-head">
      <span class="label">Menu</span>
      <button class="icon-btn" id="menuClose" aria-label="Close menu">✕</button>
    </div>
    ${NAV.map((n, i) => `<a href="${n.href}" class="drawer-link ${active(n.page)}"><span>0${i + 1}</span>${n.label}</a>`).join("")}
    <div class="drawer-foot">
      <button class="btn btn-line btn-block" data-theme-toggle>${ICONS.moon}${ICONS.sun}<span class="t-dark">Dark mode</span><span class="t-light">Light mode</span></button>
      <a href="${messengerUrl}" target="_blank" rel="noopener" class="btn btn-accent btn-block">Order on Messenger</a>
      <a href="tel:${CONFIG.phoneIntl}" class="btn btn-line btn-block">Call ${CONFIG.phone}</a>
    </div>
  </nav>

  <div class="overlay" id="overlay"></div>
  <aside class="cart" id="cart" aria-label="Shopping bag" aria-hidden="true">
    <div class="cart-head"><h3>Your bag</h3><button class="icon-btn" id="cartClose" aria-label="Close bag">✕</button></div>
    <div class="cart-items" id="cartItems"></div>
    <div class="cart-foot">
      <div class="cart-total"><span>Total</span><strong id="cartTotal">৳0</strong></div>
      <button class="btn btn-accent btn-block" id="orderWhatsapp">Order on WhatsApp</button>
      <button class="btn btn-dark btn-block" id="orderMessenger">Order on Messenger</button>
      <p class="note">Messenger: your order is copied, just paste it in the chat.</p>
    </div>
  </aside>

  <nav class="bottom-nav" aria-label="Quick">
    ${NAV.slice(0, 2).map((n) => `<a href="${n.href}" class="${active(n.page)}">${ICONS[n.icon]}<span>${n.label}</span></a>`).join("")}
    <button data-open-cart>${ICONS.bag}<span>Bag</span><i class="dot-count" data-cart-count>0</i></button>
    ${NAV.slice(2).map((n) => `<a href="${n.href}" class="${active(n.page)}">${ICONS[n.icon]}<span>${n.label}</span></a>`).join("")}
  </nav>

  <a href="${messengerUrl}" class="fab" target="_blank" rel="noopener" aria-label="Chat on Messenger">${ICONS.chat}</a>
  <div class="toast" id="toast" role="status"></div>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);
  $$(".js-messenger").forEach((a) => (a.href = messengerUrl));
  $$(".js-facebook").forEach((a) => (a.href = CONFIG.facebookUrl));
}

/* ---------------- Product card ---------------- */
const discount = (p) => (p.old ? Math.round((1 - p.price / p.old) * 100) : 0);

/* Colourful card from the first version: colour tile, white garment, badges, round + button */
function productCard(p, i = 0) {
  return `
  <article class="product" style="animation-delay:${i * 40}ms">
    <a href="product.html?id=${p.id}" class="p-media" style="--pc:${p.tile || p.color}" aria-label="${p.name}">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      ${discount(p) ? `<span class="badge badge-off">-${discount(p)}%</span>` : ""}
      ${tileArt(p)}
    </a>
    <div class="p-body">
      <small class="p-cat">${CATEGORIES[p.cat]}</small>
      <h3 class="p-name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="p-row">
        <span class="price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ""}</span>
        <button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag (size M)"><svg viewBox="0 0 24 24" class="ico"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
    </div>
  </article>`;
}

/* ---------------- Bag (cart) ---------------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("ff-cart") || "[]"); } catch { cart = []; }

function saveCart() {
  localStorage.setItem("ff-cart", JSON.stringify(cart));
  renderCart();
}
function addToCart(id, size = "M", qty = 1, { silent = false } = {}) {
  const item = cart.find((c) => c.id === id && c.size === size);
  item ? (item.qty += qty) : cart.push({ id, size, qty });
  saveCart();
  if (!silent) toast(`Added to bag — ${byId(id).name} · ${size}`);
  $$("[data-cart-count]").forEach((c) => { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); });
}
function cartItems() {
  return cart.map((c) => ({ ...c, p: byId(c.id) })).filter((c) => c.p);
}
function renderCart() {
  const items = cartItems();
  const count = items.reduce((n, c) => n + c.qty, 0);
  $$("[data-cart-count]").forEach((c) => (c.textContent = count));
  $$(".dot-count").forEach((c) => (c.hidden = count === 0));
  $("#cartTotal").textContent = money(items.reduce((n, c) => n + c.qty * c.p.price, 0));
  $("#cartItems").innerHTML = items.length
    ? items.map((c, i) => `
      <div class="cart-item" data-i="${i}">
        <a href="product.html?id=${c.p.id}" class="ci-thumb" style="--pc:${c.p.tile || c.p.color}">${tileArt(c.p)}</a>
        <div class="ci-info">
          <h5>${c.p.name}</h5>
          <small>Size ${c.size} · ${money(c.p.price)}</small>
          <div class="stepper sm"><button data-act="dec" aria-label="Less">−</button><span>${c.qty}</span><button data-act="inc" aria-label="More">+</button></div>
        </div>
        <button class="remove" data-act="del" aria-label="Remove">Remove</button>
      </div>`).join("")
    : `<div class="cart-empty"><p>Your bag is empty</p><a href="shop.html" class="btn btn-line btn-sm">Start shopping</a></div>`;
}
function orderText(items) {
  const lines = items.map((c) => `• ${c.p.name} — Size ${c.size} × ${c.qty} = ${money(c.p.price * c.qty)}`);
  const total = items.reduce((n, c) => n + c.qty * c.p.price, 0);
  return `Hello ${CONFIG.brand}! I want to order:\n${lines.join("\n")}\nTotal: ${money(total)}\n\nName:\nAddress:\nPhone:`;
}
function orderWhatsapp(items) {
  if (!items.length) return toast("Your bag is empty");
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(orderText(items))}`, "_blank");
}
async function orderMessenger(items) {
  if (!items.length) return toast("Your bag is empty");
  try { await navigator.clipboard.writeText(orderText(items)); toast("Order copied — paste it in Messenger"); } catch {}
  window.open(messengerUrl, "_blank");
}

function openCart() {
  closeMenu();
  $("#cart").classList.add("open");
  $("#cart").setAttribute("aria-hidden", "false");
  $("#overlay").classList.add("show");
  document.body.classList.add("lock");
}
function closeCart() {
  $("#cart").classList.remove("open");
  $("#cart").setAttribute("aria-hidden", "true");
  if (!$("#menu").classList.contains("open")) { $("#overlay").classList.remove("show"); document.body.classList.remove("lock"); }
}
function initCart() {
  renderCart();
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  $("#cartClose").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", () => { closeCart(); closeMenu(); });
  document.addEventListener("keydown", (e) => e.key === "Escape" && (closeCart(), closeMenu()));
  $("#cartItems").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    const row = e.target.closest(".cart-item");
    if (!btn || !row) return;
    const i = +row.dataset.i, item = cart[i], act = btn.dataset.act;
    if (act === "inc") item.qty++;
    if (act === "dec") item.qty--;
    if (act === "del" || item.qty < 1) cart.splice(i, 1);
    saveCart();
  });
  $("#orderWhatsapp").addEventListener("click", () => orderWhatsapp(cartItems()));
  $("#orderMessenger").addEventListener("click", () => orderMessenger(cartItems()));
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    e.preventDefault();
    const card = b.closest(".product");
    dropIntoBag(card ? $(".p-media", card) : b, byId(+b.dataset.add), "M");
  });
}

/* ---------------- Bag-drop animation ---------------- */
function bagMarkup() {
  return `<div class="shop-bag"><div class="shop-bag-handle"></div><div class="shop-bag-body"><img src="images/logo.svg" alt="" /><b>FREEDOM</b><small>FASHION BRAND</small></div></div>`;
}
function dropIntoBag(fromEl, p, size = "M", qty = 1) {
  addToCart(p.id, size, qty, { silent: true });
  if (reduceMotion || !fromEl) return toast(`Added to bag — ${p.name} · ${size}`);

  const stage = document.createElement("div");
  stage.className = "bag-stage";
  stage.innerHTML = bagMarkup();
  document.body.appendChild(stage);
  const bag = $(".shop-bag", stage);

  const from = fromEl.getBoundingClientRect();
  const clone = document.createElement("div");
  clone.className = "bag-clone";
  clone.innerHTML = productArt(p, { hanger: false });
  const w = Math.min(from.width, 260), h = w * 1.5;
  Object.assign(clone.style, { width: w + "px", height: h + "px", left: from.left + (from.width - w) / 2 + "px", top: from.top + (from.height - h) / 2 + "px" });
  stage.appendChild(clone);

  requestAnimationFrame(() => {
    const b = bag.getBoundingClientRect();
    const tx = b.left + b.width / 2 - (from.left + from.width / 2);
    const ty = b.top + 10 - (from.top + from.height / 2);
    bag.animate([{ transform: "translateY(120%)" }, { transform: "translateY(0)" }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" });
    clone.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${tx * 0.6}px, ${ty * 0.4 - 60}px) scale(.7) rotate(-6deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${tx}px, ${ty}px) scale(.22) rotate(4deg)`, opacity: 0 },
      ],
      { duration: 900, delay: 200, easing: "cubic-bezier(.5,0,.3,1)", fill: "forwards" }
    ).onfinish = () => {
      bag.animate([{ transform: "rotate(0)" }, { transform: "rotate(-5deg)" }, { transform: "rotate(4deg)" }, { transform: "rotate(0)" }], { duration: 450 });
      toast(`Added to bag — ${p.name} · ${size}`);
      setTimeout(() => {
        bag.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(120%)", opacity: 0 }], { duration: 400, easing: "ease-in", fill: "forwards" })
          .onfinish = () => stage.remove();
      }, 700);
    };
  });
}

/* ---------------- Menu, header, toast ---------------- */
function closeMenu() {
  if (!$("#menu").classList.contains("open")) return;
  $("#menu").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
  if (!$("#cart").classList.contains("open")) { $("#overlay").classList.remove("show"); document.body.classList.remove("lock"); }
}
function initHeader() {
  $("#burger").addEventListener("click", () => {
    $("#menu").classList.add("open");
    $("#burger").setAttribute("aria-expanded", "true");
    $("#overlay").classList.add("show");
    document.body.classList.add("lock");
  });
  $("#menuClose").addEventListener("click", closeMenu);
  $$("#menu a").forEach((a) => a.addEventListener("click", closeMenu));
  const onScroll = () => $("#header").classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  addEventListener("resize", () => innerWidth >= 1024 && closeMenu());
}
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------------- Reveal on scroll ---------------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      $$("[data-count]", en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
}
function countUp(el) {
  const end = +el.dataset.count, start = performance.now();
  const step = (now) => {
    const k = Math.min((now - start) / 1400, 1);
    el.textContent = Math.floor(end * (1 - Math.pow(1 - k, 3))).toLocaleString();
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------- Size picker (shared) ---------------- */
function sizePicker(selected = "M", small = false) {
  return `<div class="sizes${small ? " sm" : ""}">${SIZES.map((s) => `<button type="button" class="size${s === selected ? " active" : ""}" data-size="${s}">${s}</button>`).join("")}</div>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".size");
  if (!b) return;
  $$(".size", b.parentElement).forEach((x) => x.classList.toggle("active", x === b));
});

/* ---------------- Home: Shop the look ---------------- */
function initLooks() {
  let index = 0;
  const stage = $("#lookStage");
  const n = LOOKS.length;
  const pieces = (look) => look.items.map(byId).filter(Boolean);

  const render = (dir = 0) => {
    const at = (k) => LOOKS[(index + k + n) % n];
    const cur = pieces(at(0));
    stage.innerHTML = `
      <div class="look look-side look-prev" data-go="-1" aria-hidden="true">${outfitArt(pieces(at(-1)))}</div>
      <div class="look look-main ${dir ? (dir > 0 ? "from-right" : "from-left") : ""}">
        ${outfitArt(cur)}
        ${cur.map((p, i) => `<a href="product.html?id=${p.id}" class="hotspot" style="--y:${p.art === "pants" ? 72 : 22 + i * 12}%;--x:${p.art === "pants" ? 58 : 46 + i * 10}%" aria-label="View ${p.name}"><span></span><em>${p.name}</em></a>`).join("")}
      </div>
      <div class="look look-side look-next" data-go="1" aria-hidden="true">${outfitArt(pieces(at(1)))}</div>`;
    $("#lookCount").textContent = `Look ${String(index + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
  };

  const go = (d) => { index = (index + d + n) % n; render(d); };
  $("#lookPrev").addEventListener("click", () => go(-1));
  $("#lookNext").addEventListener("click", () => go(1));
  stage.addEventListener("click", (e) => {
    const side = e.target.closest("[data-go]");
    if (side) go(+side.dataset.go);
  });
  let x0 = null;
  stage.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    x0 = null;
  });
  render();
}

/* ---------------- Home: The Rail ---------------- */
function initRail() {
  const section = $("#rail");
  const track = $("#railTrack");
  const detail = $("#railDetail");
  const items = RAIL.map(byId).filter(Boolean);

  track.innerHTML = items.map((p, i) => `
    <button class="hanger" data-id="${p.id}" style="--d:${i * 70}ms" aria-label="View ${p.name}">
      ${productArt(p)}
      <span class="hanger-label">${p.name}<b>${money(p.price)}</b></span>
    </button>`).join("");

  const open = (btn) => {
    const p = byId(+btn.dataset.id);
    $$(".hanger", track).forEach((h) => h.classList.toggle("picked", h === btn));
    section.classList.add("focus");
    detail.innerHTML = `
      <div class="rd-media">${productArt(p)}</div>
      <div class="rd-info">
        <span class="label">${CATEGORIES[p.cat]} — Freedom Fashion Brand</span>
        <h3>${p.name}</h3>
        <div class="rd-price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ""}</div>
        <p>${p.desc}</p>
        <div class="rd-row"><span class="label">Size</span><a href="product.html?id=${p.id}#sizeGuide" class="label link">Size guide</a></div>
        ${sizePicker("M")}
        <div class="rd-actions">
          <button class="btn btn-accent" id="rdAdd">Add to bag</button>
          <a href="product.html?id=${p.id}" class="btn btn-line">View details</a>
        </div>
        <p class="rd-note">Cash on delivery · Delivery in 1–4 days · 3-day exchange</p>
      </div>
      <button class="rd-close" id="rdClose" aria-label="Back to the rail">${ICONS.left} Back to the rail</button>`;
    detail.hidden = false;

    // FLIP: fly the garment from the rail into the detail view
    const media = $(".rd-media", detail);
    const from = $("svg, img", btn).getBoundingClientRect();
    const to = media.getBoundingClientRect();
    if (!reduceMotion && to.width) {
      const s = from.width / to.width;
      media.animate(
        [
          { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${s})`, transformOrigin: "top left" },
          { transform: "translate(0,0) scale(1)", transformOrigin: "top left" },
        ],
        { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
      $(".rd-info", detail).animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 250, fill: "backwards" });
    }
    if (innerWidth < 900) detail.scrollIntoView({ behavior: "smooth", block: "start" });

    $("#rdAdd").addEventListener("click", () => dropIntoBag(media, p, $(".size.active", detail).textContent));
    $("#rdClose").addEventListener("click", close);
  };
  const close = () => {
    section.classList.remove("focus");
    detail.hidden = true;
    $$(".hanger", track).forEach((h) => h.classList.remove("picked"));
  };

  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".hanger");
    if (btn) open(btn);
  });
  // drag to scroll on desktop
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; track.scrollLeft = sl - dx; });
  addEventListener("pointerup", () => (down = false));
  track.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); moved = false; } }, true);
}

/* ---------------- Pages ---------------- */
const pages = {
  home() {
    initLooks();
    initRail();
    // Colourful collection cards from the first version
    const cols = [
      { cat: "tshirt", title: "T-Shirts", sub: "Everyday essentials", art: "tee", c: "c-orange" },
      { cat: "panjabi", title: "Panjabi", sub: "Festive & traditional", art: "panjabi", c: "c-red" },
      { cat: "shirt", title: "Shirts", sub: "Smart & casual", art: "shirt", c: "c-green" },
      { cat: "winter", title: "Winter", sub: "Hoodies & jackets", art: "hoodie", c: "c-blue" },
    ];
    $("#collectionsGrid").innerHTML = cols.map((k) => `
      <a href="shop.html?cat=${k.cat}" class="col-card ${k.c} reveal">
        <svg viewBox="0 20 200 270" aria-hidden="true">${garmentShape(k.art, "#ffffff", { hanger: false })}</svg>
        <h3>${k.title}</h3><p>${k.sub} →</p>
      </a>`).join("");
    const list = [...PRODUCTS.filter((p) => p.badge), ...PRODUCTS.filter((p) => !p.badge)].slice(0, 8);
    $("#featured").innerHTML = list.map(productCard).join("");
  },

  shop() {
    const params = new URLSearchParams(location.search);
    const state = { cat: CATEGORIES[params.get("cat")] ? params.get("cat") : "all", q: "", sort: "default" };
    $("#chips").innerHTML = [["all", "All"], ...Object.entries(CATEGORIES)]
      .map(([k, v]) => `<button class="chip" data-cat="${k}">${v}</button>`).join("");

    const render = () => {
      let list = PRODUCTS.filter((p) => (state.cat === "all" || p.cat === state.cat) && p.name.toLowerCase().includes(state.q));
      if (state.sort === "low") list = [...list].sort((a, b) => a.price - b.price);
      if (state.sort === "high") list = [...list].sort((a, b) => b.price - a.price);
      if (state.sort === "new") list = [...list].sort((a, b) => (b.badge === "NEW") - (a.badge === "NEW"));
      $$(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === state.cat));
      $("#count").textContent = `${list.length} piece${list.length === 1 ? "" : "s"}`;
      $("#products").innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty">No products found. Try another search.</p>`;
    };
    $("#chips").addEventListener("click", (e) => {
      const c = e.target.closest("[data-cat]");
      if (!c) return;
      state.cat = c.dataset.cat;
      history.replaceState(null, "", state.cat === "all" ? "shop.html" : `shop.html?cat=${state.cat}`);
      render();
    });
    $("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
    $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
    render();
  },

  product() {
    const id = +new URLSearchParams(location.search).get("id");
    const p = byId(id) || PRODUCTS[0];
    document.title = `${p.name} — ${CONFIG.brand}`;
    let qty = 1;
    $("#crumbName").textContent = p.name;
    $("#crumbCat").textContent = CATEGORIES[p.cat];
    $("#crumbCat").href = `shop.html?cat=${p.cat}`;
    const ghosts = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);
    $("#detail").innerHTML = `
      <div class="pd-stage">
        <div class="pd-rail" aria-hidden="true">${ghosts.map((g) => `<div>${productArt(g)}</div>`).join("")}</div>
        <div class="pd-media">${productArt(p)}</div>
      </div>
      <div class="pd-info">
        <span class="label">${CATEGORIES[p.cat]}${p.badge ? ` — ${p.badge}` : ""}</span>
        <h1>${p.name}</h1>
        <div class="pd-price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s><span class="save">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : ""}</div>
        <p class="pd-desc">${p.desc}</p>
        <div class="pd-block">
          <div class="pd-label"><span class="label">Size</span><a href="#sizeGuide" class="label link">Size guide</a></div>
          ${sizePicker("M")}
        </div>
        <div class="pd-block">
          <div class="pd-label"><span class="label">Quantity</span></div>
          <div class="stepper" id="qty"><button data-q="-1" aria-label="Less">−</button><span>1</span><button data-q="1" aria-label="More">+</button></div>
        </div>
        <div class="pd-actions">
          <button class="btn btn-accent btn-block" id="addBtn">Add to bag</button>
          <button class="btn btn-line btn-block" id="buyBtn">Buy now on WhatsApp</button>
        </div>
        <ul class="pd-perks"><li>Delivery in 1–4 days</li><li>Cash on delivery</li><li>3-day easy exchange</li></ul>
      </div>`;
    $("#qty").addEventListener("click", (e) => {
      const b = e.target.closest("[data-q]");
      if (!b) return;
      qty = Math.max(1, qty + +b.dataset.q);
      $("#qty span").textContent = qty;
    });
    const size = () => $("#detail .size.active").textContent;
    $("#addBtn").addEventListener("click", () => dropIntoBag($(".pd-media"), p, size(), qty));
    $("#buyBtn").addEventListener("click", () => orderWhatsapp([{ id: p.id, size: size(), qty, p }]));
    const related = PRODUCTS.filter((x) => x.id !== p.id).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
    $("#related").innerHTML = related.map(productCard).join("");
  },

  about() {},

  contact() {
    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const body = `Name: ${f.get("name")}\nPhone: ${f.get("phone")}\n\n${f.get("message")}`;
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Website message from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
      toast("Opening your email app…");
    });
    $("#waForm").addEventListener("click", () => {
      const f = new FormData($("#contactForm"));
      const text = `Hello ${CONFIG.brand}!\nName: ${f.get("name") || ""}\nPhone: ${f.get("phone") || ""}\n\n${f.get("message") || ""}`;
      window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
    });
  },
};

/* ---------------- Start ---------------- */
/* ---------------- Dark mode ---------------- */
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("ff-theme", theme);
  $('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0f0f10" : "#efeeeb");
}
function initTheme() {
  const saved = localStorage.getItem("ff-theme");
  const system = matchMedia("(prefers-color-scheme: dark)");
  setTheme(saved || (system.matches ? "dark" : "light"));
  if (!saved) localStorage.removeItem("ff-theme"); // keep following the phone/PC setting until the user picks
  system.addEventListener("change", (e) => !localStorage.getItem("ff-theme") && (document.documentElement.dataset.theme = e.matches ? "dark" : "light"));
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-theme-toggle]")) return;
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
}

renderLayout();
initTheme();
initHeader();
initCart();
pages[PAGE]?.();
initReveal();
