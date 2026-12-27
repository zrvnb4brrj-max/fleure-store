
const WHATSAPP_NUMBER = ""; 
// ضع رقم واتساب المتجر بصيغة دولية دون + مثال: 9665XXXXXXXX

const products = [
  {
    id: 1,
    name: "روزيتا",
    desc: "ورد جوري وردي بتنسيق كلاسيكي",
    price: 245,
    category: "roses",
    badge: "الأكثر طلباً",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919a10?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "بلَش",
    desc: "توليب ناعم بدرجات الوردي",
    price: 210,
    category: "tulips",
    badge: "",
    image: "https://images.unsplash.com/photo-1528913775512-624d24b27b96?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "ميكس بلوم",
    desc: "مزيج موسمي بألوان متوازنة",
    price: 285,
    category: "mixed",
    badge: "تنسيق موسمي",
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "لوف نوت",
    desc: "جوري مختار للمناسبات الخاصة",
    price: 320,
    category: "roses",
    badge: "",
    image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "سبرينغ",
    desc: "توليب بألوان ربيعية هادئة",
    price: 195,
    category: "tulips",
    badge: "",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "بلَش غاردن",
    desc: "تنسيق متنوع بلمسة وردية",
    price: 275,
    category: "mixed",
    badge: "",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "بيور روز",
    desc: "جوري أنيق بتفاصيل بسيطة",
    price: 230,
    category: "roses",
    badge: "",
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "توليب دريم",
    desc: "باقة توليب بتنسيق ناعم",
    price: 220,
    category: "tulips",
    badge: "",
    image: "https://images.unsplash.com/photo-1528913775512-624d24b27b96?auto=format&fit=crop&w=900&q=85"
  }
];

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const money = value =>
  `${value.toLocaleString("en-US")} ر.س`;

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("fleure-cart") || "[]");
} catch {
  cart = [];
}

const productGrid = $("#productGrid");
const cartDrawer = $("#cartDrawer");
const overlay = $("#overlay");
const checkoutModal = $("#checkoutModal");
const toast = $("#toast");

/* PRODUCTS */

function renderProducts(filter = "all") {
  const shown = filter === "all"
    ? products
    : products.filter(product => product.category === filter);

  productGrid.innerHTML = shown.map(product => `
    <article class="product-card" data-product="${product.id}">

      <div class="product-image">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        ${
          product.badge
            ? `<span class="product-badge">${product.badge}</span>`
            : ""
        }

        <button
          class="quick-add"
          type="button"
          data-add="${product.id}"
        >
          أضف إلى السلة
        </button>

      </div>

      <div class="product-info">

        <div>
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
        </div>

        <span class="product-price">
          ${money(product.price)}
        </span>

      </div>

    </article>
  `).join("");
}

/* CART */

function saveCart() {
  localStorage.setItem("fleure-cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const item = cart.find(entry => entry.id === id);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({
      id,
      qty: 1
    });
  }

  saveCart();
  showToast("أُضيفت الباقة إلى السلة.");
}

function renderCart() {
  const count = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);

    return sum + (
      product ? product.price * item.qty : 0
    );
  }, 0);

  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = money(total);

  if (!cart.length) {
    $("#cartItems").innerHTML = `
      <div class="empty-cart">
        لم تضف أي باقة بعد.
      </div>
    `;
    return;
  }

  $("#cartItems").innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    return `
      <div class="cart-item">

        <img
          src="${product.image}"
          alt="${product.name}"
        >

        <div>

          <h4>${product.name}</h4>

          <p>${money(product.price)}</p>

          <div class="qty-controls">

            <button
              type="button"
              aria-label="زيادة الكمية"
              data-qty="${product.id}"
              data-change="1"
            >
              +
            </button>

            <span>${item.qty}</span>

            <button
              type="button"
              aria-label="تقليل الكمية"
              data-qty="${product.id}"
              data-change="-1"
            >
              −
            </button>

          </div>

        </div>

        <button
          class="remove-item"
          type="button"
          data-remove="${product.id}"
        >
          حذف
        </button>

      </div>
    `;
  }).join("");
}

/* NOTIFICATIONS */

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

/* DRAWER */

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");

  cartDrawer.setAttribute("aria-hidden", "false");

  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");

  cartDrawer.setAttribute("aria-hidden", "true");

  document.body.classList.remove("no-scroll");
}

/* CHECKOUT */

function openCheckout() {
  if (!cart.length) {
    showToast("أضف باقة إلى السلة أولاً.");
    return;
  }

  closeCart();

  checkoutModal.classList.add("show");

  document.body.classList.add("no-scroll");
}

function closeCheckout() {
  checkoutModal.classList.remove("show");

  document.body.classList.remove("no-scroll");
}

/* FILTERS */

$("#filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");

  if (!button) return;

  $$(".filter").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderProducts(button.dataset.filter);
});

/* ADD PRODUCT */

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(Number(button.dataset.add));
});

/* CHANGE QUANTITY AND REMOVE */

$("#cartItems").addEventListener("click", event => {
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");

  if (qtyButton) {
    const id = Number(qtyButton.dataset.qty);

    const item = cart.find(entry => entry.id === id);

    if (item) {
      item.qty += Number(qtyButton.dataset.change);

      if (item.qty <= 0) {
        cart = cart.filter(entry => entry.id !== id);
      }

      saveCart();
    }
  }

  if (removeButton) {
    cart = cart.filter(
      entry => entry.id !== Number(removeButton.dataset.remove)
    );

    saveCart();
  }
});

/* BUTTON EVENTS */

$("#cartOpen").addEventListener("click", openCart);

$("#cartClose").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

$("#checkoutOpen").addEventListener("click", openCheckout);

$("#modalClose").addEventListener("click", closeCheckout);

checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) {
    closeCheckout();
  }
});

/* ESCAPE KEY */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeCheckout();
  }
});

/* MOBILE MENU */

$("#menuToggle").addEventListener("click", () => {
  const nav = $("#navLinks");

  const expanded =
    $("#menuToggle").getAttribute("aria-expanded") === "true";

  $("#menuToggle").setAttribute(
    "aria-expanded",
    String(!expanded)
  );

  nav.classList.toggle("show", !expanded);
});

$("#navLinks").addEventListener("click", event => {
  if (event.target.closest("a")) {
    $("#navLinks").classList.remove("show");

    $("#menuToggle").setAttribute(
      "aria-expanded",
      "false"
    );
  }
});

/* WHATSAPP ORDER */

$("#checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) {
    closeCheckout();
    showToast("السلة فارغة.");
    return;
  }

  if (!WHATSAPP_NUMBER.trim()) {
    showToast(
      "أضف رقم واتساب المتجر داخل app.js أولاً."
    );
    return;
  }

  const form = new FormData(event.currentTarget);

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);

    return sum + (
      product ? product.price * item.qty : 0
    );
  }, 0);

  const lines = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return product
      ? `• ${product.name} — الكمية: ${item.qty} — ${money(product.price * item.qty)}`
      : "";
  }).filter(Boolean);

  const message = [
    "طلب جديد من متجر FLEURÉ",
    "",
    ...lines,
    "",
    `الإجمالي: ${money(total)}`,
    `الاسم: ${form.get("name")}`,
    `رقم الجوال: ${form.get("phone")}`,
    `المدينة: ${form.get("city")}`,
    `العنوان: ${form.get("address")}`,
    `ملاحظة الهدية: ${form.get("note") || "لا يوجد"}`
  ].join("\n");

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  window.open(
    whatsappURL,
    "_blank",
    "noopener,noreferrer"
  );
});

/* INITIALIZE */

renderProducts();
renderCart();
