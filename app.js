/* FLEURÉ — const WHATSAPP_NUMBER = "";
const products = [
  [1,"روزيتا","ورد جوري وردي بتنسيق رومانسي",245,"roses","1022"],
  [2,"بلَش","توليب ناعم بألوان هادئة",210,"tulips","1014"],
  [3,"ميكس بلوم","توليفة من الزهور الموسمية",285,"mixed","1019"],
  [4,"لوف نوت","باقة جورية بتفاصيل أنيقة",320,"roses","1016"],
  [5,"سبرينغ","ألوان ربيعية وتوليب منعش",195,"tulips","1018"],
  [6,"بلَش غاردن","مزيج فاخر من الورود والزهور",275,"mixed","1023"],
  [7,"بيور روز","تنسيق كلاسيكي من الورد",230,"roses","1020"],
  [8,"توليب دريم","توليب بأناقة بسيطة",220,"tulips","1015"]
].map(([id,name,description,price,category,img]) =>
  ({ id, name, description, price, category, image: `images/IMG_${img}.JPG` }));

const $ = id => document.getElementById(id);
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("fleure-cart") || "[]")
    .filter(i => products.some(p => p.id === i.id) && i.quantity > 0);
} catch { cart = []; }

const money = n => `${n.toLocaleString("en-US")} ر.س`;
const find = id => products.find(p => p.id === id);
const total = () => cart.reduce((s, i) => s + find(i.id).price * i.quantity, 0);
const lock = on => document.body.classList.toggle("no-scroll", on);

let timer;
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").classList.remove("show"), 2600);
}

function renderProducts(cat = "all") {
  $("productGrid").innerHTML = products
    .filter(p => cat === "all" || p.category === cat)
    .map(p => `<article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}"></div>
      <div class="product-info">
        <h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom">
          <span class="product-price">${money(p.price)}</span>
          <button class="add-to-cart" data-add="${p.id}">أضف إلى السلة</button>
        </div>
      </div>
    </article>`).join("");
}

function renderCart() {
  $("cartCount").textContent = cart.reduce((s, i) => s + i.quantity, 0);
  $("cartTotal").textContent = money(total());
  $("cartEmpty").style.display = cart.length ? "none" : "flex";
  $("cartItems").innerHTML = cart.map(i => {
    const p = find(i.id);
    return `<div class="cart-item">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <h3>${p.name}</h3><p>${money(p.price * i.quantity)}</p>
        <div class="quantity-controls">
          <button data-id="${p.id}" data-step="1">+</button>
          <span>${i.quantity}</span>
          <button data-id="${p.id}" data-step="-1">−</button>
          <button class="remove-item" data-id="${p.id}" data-step="0">حذف</button>
        </div>
      </div>
    </div>`;
  }).join("");
  $("checkoutBtn").disabled = !cart.length;
  localStorage.setItem("fleure-cart", JSON.stringify(cart));
}

$("categoryFilters").onclick = e => {
  const b = e.target.closest("[data-category]");
  if (!b) return;
  document.querySelectorAll(".filter-btn").forEach(x => x.classList.toggle("active", x === b));
  renderProducts(b.dataset.category);
};

$("productGrid").onclick = e => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const id = Number(b.dataset.add);
  const item = cart.find(i => i.id === id);
  if (item) item.quantity++; else cart.push({ id, quantity: 1 });
  renderCart();
  toast("تمت إضافة الباقة إلى سلتك");
};

$("cartItems").onclick = e => {
  const b = e.target.closest("[data-step]");
  if (!b) return;
  const item = cart.find(i => i.id === Number(b.dataset.id));
  const step = Number(b.dataset.step);
  item.quantity = step ? item.quantity + step : 0;
  cart = cart.filter(i => i.quantity > 0);
  renderCart();
};

function drawer(open) {
  $("cartDrawer").classList.toggle("open", open);
  $("drawerOverlay").classList.toggle("open", open);
  lock(open);
}
function modal(open) {
  $("checkoutModal").classList.toggle("open", open);
  lock(open);
}
$("openCart").onclick = () => drawer(true);
$("closeCart").onclick = $("drawerOverlay").onclick = () => drawer(false);
$("checkoutBtn").onclick = () => modal(true);
$("closeCheckout").onclick = () => modal(false);

function whatsapp(text) {
  if (!WHATSAPP_NUMBER) return toast("الطلب عبر واتساب غير متاح حالياً");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
}

$("checkoutForm").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = cart.map(i => `${find(i.id).name} × ${i.quantity}`).join("\n");
  whatsapp(`طلب جديد من FLEURÉ
الاسم: ${f.get("name")}
الجوال: ${f.get("phone")}
المدينة: ${f.get("city")}
العنوان: ${f.get("address")}
${lines}
الإجمالي: ${money(total())}
ملاحظة: ${f.get("note") || "لا توجد"}`);
};

$("customWhatsApp").onclick = e => {
  e.preventDefault();
  whatsapp("مرحباً FLEURÉ، أود طلب تنسيق زهور خاص.");
};

renderProducts();
renderCart();
document.body.classList.add("no-scroll");
setTimeout(() => {
  $("intro").classList.add("is-finished");
  $("siteShell").classList.add("is-visible");
  lock(false);
}, 5000); ATELIER */

/* ضع رقم واتساب المتجر بصيغة دولية دون + */
const WHATSAPP_NUMBER = "";

/* المنتجات */
const products = [
  { id: 1, name: "روزيتا", description: "ورد جوري وردي بتنسيق رومانسي", price: 245, category: "roses", image: "images/IMG_1022.JPG" },
  { id: 2, name: "بلَش", description: "توليب ناعم بألوان هادئة", price: 210, category: "tulips", image: "images/IMG_1014.JPG" },
  { id: 3, name: "ميكس بلوم", description: "توليفة من الزهور الموسمية", price: 285, category: "mixed", image: "images/IMG_1019.JPG" },
  { id: 4, name: "لوف نوت", description: "باقة جورية بتفاصيل أنيقة", price: 320, category: "roses", image: "images/IMG_1016.JPG" },
  { id: 5, name: "سبرينغ", description: "ألوان ربيعية وتوليب منعش", price: 195, category: "tulips", image: "images/IMG_1018.JPG" },
  { id: 6, name: "بلَش غاردن", description: "مزيج فاخر من الورود والزهور", price: 275, category: "mixed", image: "images/IMG_1023.JPG" },
  { id: 7, name: "بيور روز", description: "تنسيق كلاسيكي من الورد", price: 230, category: "roses", image: "images/IMG_1020.JPG" },
  { id: 8, name: "توليب دريم", description: "توليب بأناقة بسيطة", price: 220, category: "tulips", image: "images/IMG_1015.JPG" }
];

/* العناصر */
const intro = document.getElementById("intro");
const siteShell = document.getElementById("siteShell");
const productGrid = document.getElementById("productGrid");
const categoryFilters = document.getElementById("categoryFilters");
const openCartButton = document.getElementById("openCart");
const closeCartButton = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");
const toast = document.getElementById("toast");

/* السلة */
let cart = [];

try {
  const savedCart = JSON.parse(localStorage.getItem("fleure-cart") || "[]");
  if (Array.isArray(savedCart)) {
    cart = savedCart.filter(item =>
      products.some(product => product.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  }
} catch {
  cart = [];
}

/* أدوات */
function formatPrice(price) {
  return `${price.toLocaleString("en-US")} ر.س`;
}

function saveCart() {
  localStorage.setItem("fleure-cart", JSON.stringify(cart));
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* الافتتاحية */
function startIntro() {
  if (!intro || !siteShell) return;
  document.body.classList.add("no-scroll");
  setTimeout(() => {
    intro.classList.add("is-finished");
    siteShell.classList.add("is-visible");
    document.body.classList.remove("no-scroll");
  }, 5000);
}

/* عرض المنتجات */
function renderProducts(category = "all") {
  if (!productGrid) return;

  const filtered = category === "all"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="add-to-cart" data-add="${product.id}" type="button">أضف إلى السلة</button>
        </div>
      </div>
    </article>
  `).join("");
}

/* التصنيفات */
categoryFilters?.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  categoryFilters.querySelectorAll(".filter-btn")
    .forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

/* إضافة للسلة */
productGrid?.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = Number(button.dataset.add);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }
  saveCart();
  renderCart();
  showToast("تمت إضافة الباقة إلى سلتك");
});

/* فتح وإغلاق السلة */
function openCart() {
  cartDrawer?.classList.add("open");
  drawerOverlay?.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer?.classList.remove("open");
  drawerOverlay?.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

openCartButton?.addEventListener("click", openCart);
closeCartButton?.addEventListener("click", closeCart);
drawerOverlay?.addEventListener("click", closeCart);

/* تحديث السلة */
function renderCart() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (cartCount) cartCount.textContent = totalQuantity;
  if (cartTotal) cartTotal.textContent = formatPrice(totalPrice);
  if (cartEmpty) cartEmpty.style.display = cart.length ? "none" : "flex";

  if (cartItemsContainer) {
    cartItemsContainer.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return "";

      return `
