
/* =========================================
   FLEURÉ — Floral Atelier
   Store, Cart & WhatsApp Checkout
========================================= */

// ضع رقم واتساب المتجر بصيغة دولية دون +
const WHATSAPP_NUMBER = "";

// المنتجات
const products = [
  {
    id: 1,
    name: "روزيتا",
    desc: "باقة من الورد الجوري الوردي",
    price: 245,
    category: "roses",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919a10?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "بلَش",
    desc: "توليب ناعم بألوان وردية",
    price: 210,
    category: "tulips",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "ميكس بلوم",
    desc: "تشكيلة متنوعة من الزهور الموسمية",
    price: 285,
    category: "mixed",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "لوف نوت",
    desc: "جوري فاخر بتفاصيل رومانسية",
    price: 320,
    category: "roses",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "سبرينغ",
    desc: "توليب بتنسيق ربيعي هادئ",
    price: 195,
    category: "tulips",
    image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "بلَش غاردن",
    desc: "مزيج من الزهور الوردية والعاجية",
    price: 275,
    category: "mixed",
    image: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "بيور روز",
    desc: "تنسيق أنيق من الورد الجوري",
    price: 230,
    category: "roses",
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "توليب دريم",
    desc: "باقة توليب بتفاصيل ناعمة",
    price: 220,
    category: "tulips",
    image: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=900&q=85"
  }
];

// أدوات مساعدة
const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

const money = value =>
  `${Number(value).toLocaleString("en-US")} ر.س`;

// عناصر الصفحة
const productGrid = $("#productGrid");
const cartDrawer = $("#cartDrawer");
const overlay = $("#overlay");
const checkoutModal = $("#checkoutModal");
const cartItems = $("#cartItems");
const cartCount = $("#cartCount");
const cartTotal = $("#cartTotal");
const toast = $("#toast");

// السلة
let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("fleure-cart")) || [];
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

// التأكد من سلامة عناصر السلة
cart = cart.filter(item => {
  return products.some(product => product.id === item.id)
    && Number.isFinite(Number(item.qty))
    && Number(item.qty) > 0;
});

function saveCart() {
  localStorage.setItem("fleure-cart", JSON.stringify(cart));
}

// عرض المنتجات
function renderProducts(filter = "all") {
  if (!productGrid) return;

  const filtered = products.filter(product => {
    return filter === "all" || product.category === filter;
  });

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">

      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.desc}</p>

        <div class="product-bottom">
          <span class="product-price">
            ${money(product.price)}
          </span>

          <button
            class="add-to-cart"
            data-id="${product.id}"
            type="button"
          >
            أضف للسلة
          </button>
        </div>
      </div>

    </article>
  `).join("");
}

// إضافة منتج
function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  showToast("تمت إضافة الباقة إلى سلتك");
}

// تحديث الكمية
function updateQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  saveCart();
  renderCart();
}

// حذف منتج
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  showToast("تم حذف المنتج من السلة");
}

// حساب الإجمالي
function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(product => product.id === item.id);
    return total + (product ? product.price * item.qty : 0);
  }, 0);
}

// عرض السلة
function renderCart() {
  if (!cartItems) return;

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <p>سلتك فارغة حاليًا</p>
        <p>اكتشف تشكيلتنا واختر باقتك المفضلة.</p>
      </div>
    `;
  } else {
    cartItems.innerHTML = cart.map(item => {
      const product = products.find(
        product => product.id === item.id
      );

      if (!product) return "";

      return `
        <div class="cart-item">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

          <div class="cart-item-info">
            <h3>${product.name}</h3>

            <p>${money(product.price)}</p>

            <div class="quantity-controls">

              <button
                type="button"
                class="quantity-decrease"
                data-id="${product.id}"
                aria-label="تقليل الكمية"
              >−</button>

              <span>${item.qty}</span>

              <button
                type="button"
                class="quantity-increase"
                data-id="${product.id}"
                aria-label="زيادة الكمية"
              >+</button>

            </div>

            <button
              type="button"
              class="remove-item"
              data-id="${product.id}"
            >
              حذف
            </button>
          </div>

        </div>
      `;
    }).join("");
  }

  if (cartTotal) {
    cartTotal.textContent = money(getCartTotal());
  }
}

// الرسائل الصغيرة
let toastTimer;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// فتح السلة
function openCart() {
  cartDrawer?.classList.add("active");
  overlay?.classList.add("active");
  document.body.style.overflow = "hidden";
}

// إغلاق السلة
function closeCart() {
  cartDrawer?.classList.remove("active");
  overlay?.classList.remove("active");
  document.body.style.overflow = "";
}

// فتح نافذة الطلب
function openCheckout() {
  if (cart.length === 0) {
    showToast("أضف باقة إلى السلة أولًا");
    return;
  }

  closeCart();
  checkoutModal?.classList.add("active");
  document.body.style.overflow = "hidden";
}

// إغلاق نافذة الطلب
function closeCheckout() {
  checkoutModal?.classList.remove("active");
  document.body.style.overflow = "";
}

// فلاتر المنتجات
$("#filters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  $$(".filter-btn").forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");

  renderProducts(button.dataset.filter);
});

// إضافة المنتجات
productGrid?.addEventListener("click", event => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;

  addToCart(Number(button.dataset.id));
});

// التحكم بالسلة
cartItems?.addEventListener("click", event => {
  const increase = event.target.closest(".quantity-increase");
  const decrease = event.target.closest(".quantity-decrease");
  const remove = event.target.closest(".remove-item");

  if (increase) {
    updateQuantity(Number(increase.dataset.id), 1);
  }

  if (decrease) {
    updateQuantity(Number(decrease.dataset.id), -1);
  }

  if (remove) {
    removeFromCart(Number(remove.dataset.id));
  }
});

// أزرار السلة
$("#cartOpen")?.addEventListener("click", openCart);
$("#cartClose")?.addEventListener("click", closeCart);

$("#checkoutOpen")?.addEventListener(
  "click",
  openCheckout
);

$("#modalClose")?.addEventListener(
  "click",
  closeCheckout
);

overlay?.addEventListener("click", closeCart);

// إغلاق النوافذ بزر Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeCheckout();
  }
});

// القائمة على الجوال
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

menuToggle?.addEventListener("click", () => {
  navLinks?.classList.toggle("active");
});

navLinks?.addEventListener("click", event => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("active");
  }
});

// تجهيز رسالة الطلب
function createOrderMessage(formData) {
  const name = formData.get("name")?.trim() || "";
  const phone = formData.get("phone")?.trim() || "";
  const city = formData.get("city")?.trim() || "";
  const address = formData.get("address")?.trim() || "";
  const note = formData.get("note")?.trim() || "";

  const lines = cart.map(item => {
    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return "";

    return `• ${product.name} — الكمية: ${item.qty} — ${money(product.price * item.qty)}`;
  }).filter(Boolean);

  return [
    "طلب جديد من FLEURÉ",
    "",
    "تفاصيل المنتجات:",
    ...lines,
    "",
    `الإجمالي: ${money(getCartTotal())}`,
    "",
    "بيانات العميل:",
    `الاسم: ${name}`,
    `الجوال: ${phone}`,
    `المدينة: ${city}`,
    `العنوان: ${address}`,
    `ملاحظة: ${note || "لا يوجد"}`
  ].join("\n");
}

// إرسال الطلب عبر واتساب
$("#checkoutForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    showToast("السلة فارغة");
    closeCheckout();
    return;
  }

  if (!WHATSAPP_NUMBER.trim()) {
    showToast("أضف رقم واتساب المتجر داخل app.js أولًا");
    return;
  }

  const formData = new FormData(event.currentTarget);
  const message = createOrderMessage(formData);

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// تشغيل المتجر
renderProducts();
renderCart();
