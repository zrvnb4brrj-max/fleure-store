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
    image: "images/IMG_1022.JPG"
  },
  {
    id: 2,
    name: "بلَش",
    description: "توليب ناعم بألوان هادئة",
    price: 210,
    category: "tulips",
    image: "images/IMG_1014.JPG"
  },
  {
    id: 3,
    name: "ميكس بلوم",
    description: "توليفة من الزهور الموسمية",
    price: 285,
    category: "mixed",
    image: "images/IMG_1019.JPG"
  },
  {
    id: 4,
    name: "لوف نوت",
    description: "باقة جورية بتفاصيل أنيقة",
    price: 320,
    category: "roses",
    image: "images/IMG_1016.JPG"
  },
  {
    id: 5,
    name: "سبرينغ",
    description: "ألوان ربيعية وتوليب منعش",
    price: 195,
    category: "tulips",
    image: "images/IMG_1018.JPG"
  },
  {
    id: 6,
    name: "بلَش غاردن",
    description: "مزيج فاخر من الورود والزهور",
    price: 275,
    category: "mixed",
    image: "images/IMG_1023.JPG"
  },
  {
    id: 7,
    name: "بيور روز",
    description: "تنسيق كلاسيكي من الورد",
    price: 230,
    category: "roses",
    image: "images/IMG_1020.JPG"
  },
  {
    id: 8,
    name: "توليب دريم",
    description: "توليب بأناقة بسيطة",
    price: 220,
    category: "tulips",
    image: "images/IMG_1015.JPG"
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