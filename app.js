
const WHATSAPP_NUMBER = "";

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
  ({ id, name, description, price, category, image: `images/IMG_${img}.JPG` })
);

const $ = id => document.getElementById(id);

// نقل زر السلة خارج الهيدر على الجوال
const cartButton = $("openCart");
const siteHeader = document.querySelector(".site-header");
const siteShell = $("siteShell");
const mobileCartQuery = window.matchMedia("(max-width: 650px)");

function positionCartButton() {
  if (mobileCartQuery.matches) {
    if (cartButton.parentElement !== siteShell) {
      siteHeader.after(cartButton);
    }
  } else {
    if (cartButton.parentElement !== siteHeader) {
      siteHeader.appendChild(cartButton);
    }
  }
}

positionCartButton();

if (mobileCartQuery.addEventListener) {
  mobileCartQuery.addEventListener("change", positionCartButton);
} else {
  window.addEventListener("resize", positionCartButton);
}

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("fleure-cart") || "[]")
    .filter(i => products.some(p => p.id === i.id) && i.quantity > 0);
} catch {
  cart = [];
}

const money = n => `${n.toLocaleString("en-US")} ر.س`;
const find = id => products.find(p => p.id === id);
const total = () => cart.reduce((s, i) => s + find(i.id).price * i.quantity, 0);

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
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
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
        <h3>${p.name}</h3>
        <p>${money(p.price * i.quantity)}</p>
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

  document.querySelectorAll(".filter-btn")
    .forEach(x => x.classList.toggle("active", x === b));

  renderProducts(b.dataset.category);
};

$("productGrid").onclick = e => {
  const b = e.target.closest("[data-add]");
  if (!b) return;

  const id = Number(b.dataset.add);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  renderCart();
  toast("تمت إضافة الباقة إلى سلتك");
};

$("cartItems").onclick = e => {
  const b = e.target.closest("[data-step]");
  if (!b) return;

  const item = cart.find(i => i.id === Number(b.dataset.id));
  if (!item) return;

  const step = Number(b.dataset.step);
  item.quantity = step ? item.quantity + step : 0;

  cart = cart.filter(i => i.quantity > 0);
  renderCart();
};

// التحكم في السلة
function drawer(open) {
  $("cartDrawer").classList.toggle("open", open);
  $("drawerOverlay").classList.toggle("open", open);
  updateScrollLock();
}

// التحكم في نافذة الطلب
function modal(open) {
  $("checkoutModal").classList.toggle("open", open);
  updateScrollLock();
}

// منع التمرير فقط إذا كانت السلة أو نافذة الطلب مفتوحة
function updateScrollLock() {
  const cartOpen = $("cartDrawer").classList.contains("open");
  const modalOpen = $("checkoutModal").classList.contains("open");

  document.body.classList.toggle("no-scroll", cartOpen || modalOpen);
}

$("openCart").onclick = () => drawer(true);

$("closeCart").onclick = $("drawerOverlay").onclick = () => drawer(false);

// إغلاق السلة تلقائياً وفتح نموذج الطلب
$("checkoutBtn").onclick = () => {
  if (!cart.length) return;

  drawer(false);
  modal(true);
};

$("closeCheckout").onclick = () => modal(false);

function whatsapp(text) {
  if (!WHATSAPP_NUMBER) {
    return toast("الطلب عبر واتساب غير متاح حالياً");
  }

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    "_blank"
  );
}

$("checkoutForm").onsubmit = e => {
  e.preventDefault();

  const f = new FormData(e.target);
  const lines = cart
    .map(i => `${find(i.id).name} × ${i.quantity}`)
    .join("\n");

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

// بدء الموقع من أعلى الصفحة دائمًا
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (window.location.hash) {
  history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search
  );
}

window.scrollTo(0, 0);

document.body.classList.add("no-scroll");

setTimeout(() => {
  window.scrollTo(0, 0);
  $("intro").classList.add("is-finished");
  $("siteShell").classList.add("is-visible");
  updateScrollLock();
}, 5000);
