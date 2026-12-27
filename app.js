
/* =========================================
   FLEURÉ — FLORAL ATELIER
   Three.js 3D + E-commerce
========================================= */

const WHATSAPP_NUMBER = "";
// ضع رقم واتساب المتجر بصيغة دولية دون +
// مثال: 9665XXXXXXXX

/* =========================================
   PRODUCTS
========================================= */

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

/* =========================================
   HELPERS
========================================= */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const money = value =>
  `${value.toLocaleString("en-US")} ر.س`;

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* =========================================
   CART STORAGE
========================================= */

let cart = [];

try {
  const savedCart = JSON.parse(
    localStorage.getItem("fleure-cart") || "[]"
  );

  cart = Array.isArray(savedCart)
    ? savedCart.filter(item =>
        Number.isInteger(item.id) &&
        Number.isInteger(item.qty) &&
        item.qty > 0 &&
        products.some(product => product.id === item.id)
      )
    : [];

} catch {
  cart = [];
}

const productGrid = $("#productGrid");
const cartDrawer = $("#cartDrawer");
const overlay = $("#overlay");
const checkoutModal = $("#checkoutModal");
const toast = $("#toast");

/* =========================================
   PRODUCTS RENDERING
========================================= */

function renderProducts(filter = "all") {

  const shown = filter === "all"
    ? products
    : products.filter(product =>
        product.category === filter
      );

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

/* =========================================
   CART
========================================= */

function saveCart() {

  localStorage.setItem(
    "fleure-cart",
    JSON.stringify(cart)
  );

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

    const product = products.find(
      p => p.id === item.id
    );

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

    const product = products.find(
      p => p.id === item.id
    );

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

/* =========================================
   TOAST
========================================= */

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2300);
}

/* =========================================
   CART DRAWER
========================================= */

function openCart() {

  cartDrawer.classList.add("open");
  overlay.classList.add("show");

  cartDrawer.setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.classList.add("no-scroll");
}

function closeCart() {

  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");

  cartDrawer.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.classList.remove("no-scroll");
}

/* =========================================
   CHECKOUT
========================================= */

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

/* =========================================
   FILTERS
========================================= */

$("#filters").addEventListener("click", event => {

  const button = event.target.closest("[data-filter]");

  if (!button) return;

  $$(".filter").forEach(item => {

    item.classList.toggle(
      "active",
      item === button
    );

  });

  renderProducts(button.dataset.filter);
});

/* =========================================
   ADD PRODUCT
========================================= */

productGrid.addEventListener("click", event => {

  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(Number(button.dataset.add));
});

/* =========================================
   QUANTITY AND REMOVE
========================================= */

$("#cartItems").addEventListener("click", event => {

  const qtyButton = event.target.closest("[data-qty]");

  const removeButton = event.target.closest("[data-remove]");

  if (qtyButton) {

    const id = Number(qtyButton.dataset.qty);

    const item = cart.find(entry => entry.id === id);

    if (item) {

      item.qty += Number(
        qtyButton.dataset.change
      );

      if (item.qty <= 0) {

        cart = cart.filter(
          entry => entry.id !== id
        );

      }

      saveCart();
    }
  }

  if (removeButton) {

    cart = cart.filter(
      entry =>
        entry.id !== Number(removeButton.dataset.remove)
    );

    saveCart();
  }
});

/* =========================================
   BUTTON EVENTS
========================================= */

$("#cartOpen").addEventListener(
  "click",
  openCart
);

$("#cartClose").addEventListener(
  "click",
  closeCart
);

overlay.addEventListener(
  "click",
  closeCart
);

$("#checkoutOpen").addEventListener(
  "click",
  openCheckout
);

$("#modalClose").addEventListener(
  "click",
  closeCheckout
);

checkoutModal.addEventListener("click", event => {

  if (event.target === checkoutModal) {
    closeCheckout();
  }

});

/* =========================================
   ESCAPE KEY
========================================= */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeCart();
    closeCheckout();

  }

});

/* =========================================
   MOBILE MENU
========================================= */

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

/* =========================================
   WHATSAPP ORDER
========================================= */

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

    const product = products.find(
      p => p.id === item.id
    );

    return sum + (
      product ? product.price * item.qty : 0
    );

  }, 0);

  const lines = cart.map(item => {

    const product = products.find(
      p => p.id === item.id
    );

    return product
      ? `${product.name} — الكمية: ${item.qty} — ${money(product.price * item.qty)}`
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

/* =========================================
   THREE.JS — 3D FLOWER ATELIER
========================================= */

async function initFlowerScene() {

  const container = $("#flower3d");
  const heroWrap = $("#heroVisual");

  if (!container || !heroWrap) return;

  try {

    const THREE = await import(
      "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
    );

    const scene = new THREE.Scene();

    scene.background = null;

    /* Camera */

    const camera = new THREE.PerspectiveCamera(
      34,
      1,
      0.1,
      100
    );

    camera.position.set(0, 1.65, 7.5);

    camera.lookAt(0, 1.65, 0);

    /* Renderer */

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.7)
    );

    renderer.shadowMap.enabled = true;

    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.15;

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    /* Lighting */

    const ambient = new THREE.HemisphereLight(
      0xffeee8,
      0x6b3b43,
      2.1
    );

    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(
      0xffeee8,
      3.2
    );

    keyLight.position.set(-3, 6, 5);

    keyLight.castShadow = true;

    keyLight.shadow.mapSize.set(1024, 1024);

    scene.add(keyLight);

    const pinkLight = new THREE.PointLight(
      0xe8a6aa,
      13,
      10
    );

    pinkLight.position.set(3, 3, 2);

    scene.add(pinkLight);

    const rimLight = new THREE.DirectionalLight(
      0xffd8c8,
      2.2
    );

    rimLight.position.set(4, 3, -4);

    scene.add(rimLight);

    /* Materials */

    const materials = {

      burgundy: new THREE.MeshPhysicalMaterial({
        color: 0x642d42,
        roughness: 0.38,
        metalness: 0.02,
        clearcoat: 0.3
      }),

      rose: new THREE.MeshPhysicalMaterial({
        color: 0xd98d9d,
        roughness: 0.38,
        metalness: 0.01,
        clearcoat: 0.28
      }),

      blush: new THREE.MeshPhysicalMaterial({
        color: 0xf0c4c4,
        roughness: 0.42,
        clearcoat: 0.2
      }),

      pale: new THREE.MeshPhysicalMaterial({
        color: 0xf4ddd2,
        roughness: 0.45
      }),

      leaf: new THREE.MeshStandardMaterial({
        color: 0x526a50,
        roughness: 0.72
      }),

      leafLight: new THREE.MeshStandardMaterial({
        color: 0x84916c,
        roughness: 0.7
      }),

      paper: new THREE.MeshPhysicalMaterial({
        color: 0xe9d6c6,
        roughness: 0.8,
        side: THREE.DoubleSide
      }),

      paperDark: new THREE.MeshStandardMaterial({
        color: 0xb98c84,
        roughness: 0.78,
        side: THREE.DoubleSide
      }),

      gold: new THREE.MeshStandardMaterial({
        color: 0xb48a59,
        metalness: 0.65,
        roughness: 0.35
      }),

      center: new THREE.MeshStandardMaterial({
        color: 0xc58a68,
        roughness: 0.65
      })

    };

    /* Main bouquet group */

    const bouquet = new THREE.Group();

    scene.add(bouquet);

    /* Floor shadow */

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.4, 48),
      new THREE.MeshBasicMaterial({
        color: 0x80615b,
        transparent: true,
        opacity: 0.12,
        depthWrite: false
      })
    );

    shadow.rotation.x = -Math.PI / 2;

    shadow.position.y = -0.05;

    shadow.scale.set(1.2, 0.52, 1);

    bouquet.add(shadow);

    /* Bouquet wrapping */

    const wrapGroup = new THREE.Group();

    bouquet.add(wrapGroup);

    const wrap = new THREE.Mesh(
      new THREE.ConeGeometry(
        1.05,
        1.85,
        64,
        1,
        true
      ),
      materials.paper
    );

    wrap.position.y = 0.78;

    wrap.rotation.z = Math.PI;

    wrapGroup.add(wrap);

    const innerWrap = new THREE.Mesh(
      new THREE.ConeGeometry(
        0.88,
        1.55,
        48,
        1,
        true
      ),
      materials.paperDark
    );

    innerWrap.position.set(0, 0.91, 0);

    innerWrap.rotation.z = Math.PI;

    wrapGroup.add(innerWrap);

    /* Front paper fold */

    const frontFold = new THREE.Mesh(
      new THREE.ConeGeometry(
        0.95,
        1.6,
        48,
        1,
        true
      ),
      materials.paper
    );

    frontFold.position.set(0, 0.82, 0.09);

    frontFold.rotation.z = Math.PI;

    frontFold.scale.set(1.03, 1, 0.95);

    wrapGroup.add(frontFold);

    /* Ribbon */

    const ribbon = new THREE.Mesh(
      new THREE.TorusGeometry(
        0.34,
        0.035,
        10,
        48
      ),
      materials.burgundy
    );

    ribbon.position.set(0, 0.48, 0.72);

    ribbon.rotation.x = Math.PI / 2;

    bouquet.add(ribbon);

    const ribbonKnot = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 20, 16),
      materials.gold
    );

    ribbonKnot.position.set(0, 0.49, 0.78);

    ribbonKnot.scale.set(1.2, 0.55, 0.8);

    bouquet.add(ribbonKnot);

    /* Stem material */

    const stemMaterial = new THREE.MeshStandardMaterial({
      color: 0x53674b,
      roughness: 0.8
    });

    /* Stem builder */

    function createStem(start, end, bend = 0) {

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(start.x, start.y, start.z),
        new THREE.Vector3(
          start.x + bend,
          (start.y + end.y) * 0.48,
          start.z
        ),
        new THREE.Vector3(end.x, end.y, end.z)
      ]);

      const geometry = new THREE.TubeGeometry(
        curve,
        24,
        0.025,
        8,
        false
      );

      const mesh = new THREE.Mesh(
        geometry,
        stemMaterial
      );

      mesh.castShadow = true;

      bouquet.add(mesh);
    }

    /* Leaf builder */

    const leafGeometry = new THREE.SphereGeometry(
      1,
      20,
      16
    );

    function createLeaf(position, rotation, scale = 1, light = false) {

      const leaf = new THREE.Mesh(
        leafGeometry,
        light ? materials.leafLight : materials.leaf
      );

      leaf.position.copy(position);

      leaf.rotation.set(
        rotation.x,
        rotation.y,
        rotation.z
      );

      leaf.scale.set(
        0.12 * scale,
        0.42 * scale,
        0.035 * scale
      );

      leaf.castShadow = true;

      bouquet.add(leaf);

      return leaf;
    }

    /* Rose builder */

    const sphereGeometry = new THREE.SphereGeometry(
      1,
      20,
      16
    );

    function createRose(position, size, color) {

      const flower = new THREE.Group();

      flower.position.copy(position);

      const petalMaterial = color;

      /* Outer petals */

      for (let i = 0; i < 9; i++) {

        const angle = (i / 9) * Math.PI * 2;

        const petal = new THREE.Mesh(
          sphereGeometry,
          petalMaterial
        );

        petal.position.set(
          Math.cos(angle) * 0.23,
          0.015,
          Math.sin(angle) * 0.23
        );

        petal.scale.set(
          0.23 * size,
          0.115 * size,
          0.16 * size
        );

        petal.rotation.y = -angle;

        petal.rotation.z = -0.2;

        petal.castShadow = true;

        flower.add(petal);
      }

      /* Middle petals */

      for (let i = 0; i < 7; i++) {

        const angle = (i / 7) * Math.PI * 2 + 0.2;

        const petal = new THREE.Mesh(
          sphereGeometry,
          petalMaterial
        );

        petal.position.set(
          Math.cos(angle) * 0.12,
          0.08,
          Math.sin(angle) * 0.12
        );

        petal.scale.set(
          0.17 * size,
          0.11 * size,
          0.14 * size
        );

        petal.rotation.y = -angle;

        flower.add(petal);
      }

      /* Rose center */

      const center = new THREE.Mesh(
        sphereGeometry,
        materials.burgundy
      );

      center.position.y = 0.12;

      center.scale.set(
        0.105 * size,
        0.095 * size,
        0.105 * size
      );

      flower.add(center);

      bouquet.add(flower);

      return flower;
    }

    /* Tulip builder */

    function createTulip(position, size, color) {

      const flower = new THREE.Group();

      flower.position.copy(position);

      const cup = new THREE.Mesh(
        new THREE.SphereGeometry(
          0.23 * size,
          32,
          24
        ),
        color
      );

      cup.scale.set(
        1,
        1.3,
        0.95
      );

      cup.position.y = 0.08;

      flower.add(cup);

      /* Tulip petals */

      for (let i = 0; i < 5; i++) {

        const angle = (i / 5) * Math.PI * 2;

        const petal = new THREE.Mesh(
          sphereGeometry,
          color
        );

        petal.position.set(
          Math.cos(angle) * 0.15 * size,
          0.2 * size,
          Math.sin(angle) * 0.15 * size
        );

        petal.scale.set(
          0.12 * size,
          0.28 * size,
          0.11 * size
        );

        petal.rotation.z =
          Math.cos(angle) * 0.22;

        petal.rotation.x =
          Math.sin(angle) * 0.2;

        flower.add(petal);
      }

      bouquet.add(flower);

      return flower;
    }

    /* Flower positions */

    const flowers = [

      {
        x: -0.72,
        y: 2.55,
        z: 0.02,
        type: "rose",
        size: 0.95,
        color: materials.rose
      },

      {
        x: 0,
        y: 2.85,
        z: -0.18,
        type: "rose",
        size: 1.12,
        color: materials.blush
      },

      {
        x: 0.72,
        y: 2.53,
        z: 0,
        type: "tulip",
        size: 1.05,
        color: materials.pale
      },

      {
        x: -0.38,
        y: 2.15,
        z: 0.42,
        type: "tulip",
        size: 0.94,
        color: materials.blush
      },

      {
        x: 0.42,
        y: 2.13,
        z: 0.45,
        type: "rose",
        size: 0.92,
        color: materials.rose
      },

      {
        x: -0.98,
        y: 1.95,
        z: -0.05,
        type: "rose",
        size: 0.78,
        color: materials.pale
      },

      {
        x: 0.96,
        y: 1.96,
        z: -0.05,
        type: "tulip",
        size: 0.9,
        color: materials.blush
      },

      {
        x: 0,
        y: 2.03,
        z: 0.72,
        type: "rose",
        size: 0.85,
        color: materials.pale
      }

    ];

    /* Create flowers and stems */

    flowers.forEach((data, index) => {

      const headPosition = new THREE.Vector3(
        data.x,
        data.y,
        data.z
      );

      const stemEnd = new THREE.Vector3(
        data.x * 0.48,
        0.85,
        data.z * 0.4
      );

      createStem(
        stemEnd,
        headPosition,
        data.x * 0.12
      );

      if (data.type === "rose") {

        createRose(
          headPosition,
          data.size,
          data.color
        );

      } else {

        createTulip(
          headPosition,
          data.size,
          data.color
        );

      }

      /* Leaves along stems */

      if (index % 2 === 0) {

        createLeaf(
          new THREE.Vector3(
            data.x * 0.48 - 0.18,
            1.15 + index * 0.025,
            data.z * 0.4 + 0.04
          ),
          new THREE.Euler(0.2, 0.4, -0.8),
          1.05,
          index % 3 === 0
        );

      } else {

        createLeaf(
          new THREE.Vector3(
            data.x * 0.48 + 0.16,
            1.38,
            data.z * 0.4
          ),
          new THREE.Euler(-0.2, -0.4, 0.85),
          0.9,
          true
        );

      }

    });

    /* Extra foliage */

    createLeaf(
      new THREE.Vector3(-0.88, 1.2, 0.1),
      new THREE.Euler(0.1, 0.2, -0.9),
      1.3
    );

    createLeaf(
      new THREE.Vector3(0.88, 1.27, 0.1),
      new THREE.Euler(-0.1, -0.3, 0.9),
      1.2,
      true
    );

    createLeaf(
      new THREE.Vector3(-0.45, 1.65, -0.22),
      new THREE.Euler(0.2, 0.2, -0.65),
      0.9
    );

    createLeaf(
      new THREE.Vector3(0.48, 1.6, -0.22),
      new THREE.Euler(-0.2, -0.2, 0.7),
      1
    );

    /* Bouquet position */

    bouquet.position.y = -0.35;

    bouquet.rotation.y = -0.12;

    /* Responsive sizing */

    function resizeScene() {

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      renderer.setSize(
        width,
        height,
        false
      );

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.7)
      );

      if (width < 650) {

        camera.position.set(0, 1.75, 8.6);

      } else {

        camera.position.set(0, 1.65, 7.5);

      }

      camera.lookAt(0, 1.65, 0);
    }

    const resizeObserver = new ResizeObserver(
      resizeScene
    );

    resizeObserver.observe(container);

    resizeScene();

    /* Pointer interaction */

    let pointerX = 0;
    let pointerY = 0;

    let targetX = 0;
    let targetY = 0;

    function onPointerMove(event) {

      const rect = container.getBoundingClientRect();

      pointerX =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

      pointerY =
        ((event.clientY - rect.top) / rect.height) * 2 - 1;

      targetY = pointerX * 0.16;

      targetX = pointerY * 0.07;
    }

    container.addEventListener(
      "pointermove",
      onPointerMove,
      { passive: true }
    );

    container.addEventListener(
      "pointerleave",
      () => {
        targetX = 0;
        targetY = 0;
      },
      { passive: true }
    );

    /* Animation */

    const clock = new THREE.Clock();

    let animationFrame = null;

    let isVisible = true;

    let isPageVisible = true;

    const observer = new IntersectionObserver(entries => {

      isVisible = entries[0].isIntersecting;

    });

    observer.observe(container);

    document.addEventListener(
      "visibilitychange",
      () => {
        isPageVisible = !document.hidden;
      }
    );

    function animate() {

      animationFrame = requestAnimationFrame(animate);

      if (!isVisible || !isPageVisible) return;

      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {

        bouquet.rotation.y +=
          (targetY - bouquet.rotation.y) * 0.025;

        bouquet.rotation.x +=
          (targetX - bouquet.rotation.x) * 0.025;

        bouquet.position.y =
          -0.35 + Math.sin(elapsed * 0.65) * 0.035;

      }

      renderer.render(scene, camera);
    }

    animate();

    /* Mark 3D scene ready */

    heroWrap.classList.add("is-3d-ready");

    /* Cleanup */

    window.addEventListener("pagehide", () => {

      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      observer.disconnect();

      container.removeEventListener(
        "pointermove",
        onPointerMove
      );

      renderer.dispose();

    }, { once: true });

  } catch (error) {

    console.error(
      "FLEURÉ 3D scene could not be initialized:",
      error
    );

    // The fallback image remains visible.
    // The shopping features continue working.

  }
}

/* =========================================
   INITIALIZE
========================================= */

renderProducts();

renderCart();

initFlowerScene();
