
/* =====================================
   FLEURÉ — FLORAL ATELIER
   Store & Shopping Experience
===================================== */

/* ضع رقم واتساب المتجر بصيغة دولية دون + */
const WHATSAPP_NUMBER = "";

/* المنتجات */
const products = [
  {
    id: 1,
    name: "روزيتا",
    description: "ورد جوري وردي بتنسيق رومانسي",
    price: 245,
    category: "roses",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919a10?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "بلَش",
    description: "توليب ناعم بألوان هادئة",
    price: 210,
    category: "tulips",
    image: "https://images.unsplash.com/photo-1528913775512-624d24b27b96?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "ميكس بلوم",
    description: "توليفة من الزهور الموسمية",
    price: 285,
    category: "mixed",
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "لوف نوت",
    description: "باقة جورية بتفاصيل أنيقة",
    price: 320,
    category: "roses",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "سبرينغ",
    description: "ألوان ربيعية وتوليب منعش",
    price: 195,
    category: "tulips",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "بلَش غاردن",
    description: "مزيج فاخر من الورود والزهور",
    price: 275,
    category: "mixed",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "بيور روز",
    description: "تنسيق كلاسيكي من الورد",
    price: 230,
    category: "roses",
    image: "https://images.unsplash.com/photo-1548094967-e25a127d1e69?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "توليب دريم",
    description: "توليب بأناقة بسيطة",
    price: 220,
    category: "tulips",
    image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85"
  }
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
  const savedCart = JSON.parse(
    localStorage.getItem("fleure-cart") || "[]"
  );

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

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* الافتتاحية */
function startIntro() {
  if (!intro || !siteShell) return;

  document.body.classList.add("no-scroll");

  const INTRO_DURATION = 5000;

  setTimeout(() => {
    intro.classList.add("is-finished");
    siteShell.classList.add("is-visible");
    document.body.classList.remove("no-scroll");
  }, INTRO_DURATION);
}

/* عرض المنتجات */
function renderProducts(category = "all") {
  if (!productGrid) return;

  const filteredProducts = category === "all"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">
            ${formatPrice(product.price)}
          </span>

          <button
            class="add-to-cart"
            data-add="${product.id}"
            type="button"
          >
            أضف إلى السلة
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

/* التصنيفات */
if (categoryFilters) {
  categoryFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    categoryFilters.querySelectorAll(".filter-btn")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");

    renderProducts(button.dataset.category);
  });
}

/* إضافة للسلة */
if (productGrid) {
  productGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");

    if (!button) return;

    const id = Number(button.dataset.add);
    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        id,
        quantity: 1
      });
    }

    saveCart();
    renderCart();
    showToast("تمت إضافة الباقة إلى سلتك");
  });
}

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
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (cartTotal) {
    cartTotal.textContent = formatPrice(totalPrice);
  }

  if (cartEmpty) {
    cartEmpty.style.display = cart.length ? "none" : "flex";
  }

  if (cartItemsContainer) {
    cartItemsContainer.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      if (!product) return "";

      return `
        <div class="cart-item" data-cart-id="${item.id}">
          <img src="${product.image}" alt="${product.name}">

          <div>
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price * item.quantity)}</p>

            <div class="quantity-controls">
              <button
                type="button"
                data-increase="${item.id}"
                aria-label="زيادة الكمية"
              >+</button>

              <span>${item.quantity}</span>

              <button
                type="button"
                data-decrease="${item.id}"
                aria-label="تقليل الكمية"
              >−</button>

              <button
                type="button"
                class="remove-item"
                data-remove="${item.id}"
              >حذف</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  if (checkoutBtn) {
    checkoutBtn.disabled = cart.length === 0;
    checkoutBtn.style.opacity = cart.length ? "1" : ".5";
  }
}

/* التحكم بالكميات */
cartItemsContainer?.addEventListener("click", event => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");

  if (increase) {
    const item = cart.find(
      item => item.id === Number(increase.dataset.increase)
    );

    if (item) item.quantity++;
  }

  if (decrease) {
    const id = Number(decrease.dataset.decrease);
    const item = cart.find(item => item.id === id);

    if (item) {
      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
      }
    }
  }

  if (remove) {
    const id = Number(remove.dataset.remove);
    cart = cart.filter(item => item.id !== id);
    showToast("تم حذف الباقة من السلة");
  }

  saveCart();
  renderCart();
});

/* نافذة الطلب */
function openCheckout() {
  if (!cart.length) {
    showToast("أضف باقة إلى السلة أولاً");
    return;
  }

  checkoutModal?.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeCheckoutModal() {
  checkoutModal?.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

checkoutBtn?.addEventListener("click", openCheckout);
closeCheckout?.addEventListener("click", closeCheckoutModal);

checkoutModal?.addEventListener("click", event => {
  if (event.target === checkoutModal) {
    closeCheckoutModal();
  }
});

/* إرسال الطلب */
checkoutForm?.addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) {
    showToast("السلة فارغة");
    return;
  }

  if (!WHATSAPP_NUMBER.trim()) {
    showToast("أضف رقم واتساب المتجر في app.js أولاً");
    return;
  }

  const formData = new FormData(checkoutForm);

  const customer = {
    name: formData.get("name").trim(),
    phone: formData.get("phone").trim(),
    city: formData.get("city").trim(),
    address: formData.get("address").trim(),
    note: formData.get("note").trim()
  };

  const itemsText = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return product
      ? `• ${product.name} × ${item.quantity} — ${formatPrice(product.price * item.quantity)}`
      : "";
  }).filter(Boolean).join("\n");

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const message = `
طلب جديد من متجر FLEURÉ

الاسم: ${customer.name}
الجوال: ${customer.phone}
المدينة: ${customer.city}
العنوان: ${customer.address}

تفاصيل الطلب:
${itemsText}

الإجمالي: ${formatPrice(total)}

ملاحظة:
${customer.note || "لا توجد"}
  `.trim();

  const phone = WHATSAPP_NUMBER.replace(/\D/g, "");

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");

  closeCheckoutModal();
});

/* زر التنسيق الخاص */
const customWhatsApp = document.getElementById("customWhatsApp");

customWhatsApp?.addEventListener("click", event => {
  if (!WHATSAPP_NUMBER.trim()) {
    event.preventDefault();
    showToast("رقم واتساب المتجر غير مضاف حالياً");
    return;
  }

  customWhatsApp.href =
    `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=` +
    encodeURIComponent("مرحباً FLEURÉ، أود طلب تنسيق زهور خاص.");
});

/* إغلاق النوافذ بزر Escape */
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeCheckoutModal();
  }
});

/* تشغيل المتجر */
renderProducts();
renderCart();
startIntro();
