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
    image: "images/IMG_1022.jpeg"
  },
  {
    id: 2,
    name: "بلَش",
    description: "توليب ناعم بألوان هادئة",
    price: 210,
    category: "tulips",
    image: "images/IMG_1014.jpeg"
  },
  {
    id: 3,
    name: "ميكس بلوم",
    description: "توليفة من الزهور الموسمية",
    price: 285,
    category: "mixed",
    image: "images/IMG_1019.jpeg"
  },
  {
    id: 4,
    name: "لوف نوت",
    description: "باقة جورية بتفاصيل أنيقة",
    price: 320,
    category: "roses",
    image: "images/IMG_1016.jpeg"
  },
  {
    id: 5,
    name: "سبرينغ",
    description: "ألوان ربيعية وتوليب منعش",
    price: 195,
    category: "tulips",
    image: "images/IMG_1018.jpeg"
  },
  {
    id: 6,
    name: "بلَش غاردن",
    description: "مزيج فاخر من الورود والزهور",
    price: 275,
    category: "mixed",
    image: "images/IMG_1023.jpeg"
  },
  {
    id: 7,
    name: "بيور روز",
    description: "تنسيق كلاسيكي من الورد",
    price: 230,
    category: "roses",
    image: "images/IMG_1020.jpeg"
  },
  {
    id: 8,
    name: "توليب دريم",
    description: "توليب بأناقة بسيطة",
    price: 220,
    category: "tulips",
    image: "images/IMG_1015.jpeg"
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
    cart = savedCart