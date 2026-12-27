
import * as THREE from 'three';

/* =========================================
   FLEURÉ — PRODUCTS
========================================= */

const products = [
  { id: 1, name: 'روزيتا', desc: 'باقة من الورد الجوري الوردي', price: 245, category: 'roses', badge: 'الأكثر طلباً', image: 'https://images.unsplash.com/photo-1520763185298-1b434c919a10?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'بلَش', desc: 'توليب ناعم بدرجات الباستيل', price: 210, category: 'tulips', badge: 'NEW ARRIVAL', image: 'https://images.unsplash.com/photo-1528913775512-624d24b27b96?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'مِكس بلوم', desc: 'تنسيق موسمي بألوان متناغمة', price: 285, category: 'mixed', badge: 'LIMITED', image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'لوف نوت', desc: 'ورد جوري بتغليف فلوريه الخاص', price: 320, category: 'roses', badge: 'FLEURÉ SIGNATURE', image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'سبرينغ', desc: 'توليب بألوان الربيع', price: 195, category: 'tulips', badge: '', image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c35a?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'بلَش غاردن', desc: 'مزيج وردي وأبيض رقيق', price: 275, category: 'mixed', badge: '', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=85' },
  { id: 7, name: 'بيور روز', desc: 'ورد جوري أبيض كلاسيكي', price: 230, category: 'roses', badge: '', image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85' },
  { id: 8, name: 'توليب دريم', desc: 'باقة توليب وردية مختارة', price: 220, category: 'tulips', badge: '', image: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=900&q=85' }
];

let cart = [];

const $ = (selector) => document.querySelector(selector);
const money = (amount) => `${amount.toLocaleString('en-US')} ر.س`;
const grid = $('#productGrid');

/* =========================================
   PRODUCTS RENDERING
========================================= */

function renderProducts(filter = 'all') {
  if (!grid) return;

  const filteredProducts = products.filter(product =>
    filter === 'all' || product.category === filter
  );

  grid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        ${product.badge
          ? `<span class="product-badge">${product.badge}</span>`
          : ''
        }

        <button class="quick-add" data-add="${product.id}">
          أضف إلى السلة +
        </button>
      </div>

      <div class="product-info">
        <div>
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
        </div>

        <span class="product-price">${money(product.price)}</span>
      </div>
    </article>
  `).join('');
}

renderProducts();

/* =========================================
   PRODUCT FILTERS
========================================= */

$('#filters')?.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  document.querySelectorAll('.filter').forEach(filterButton => {
    filterButton.classList.toggle('active', filterButton === button);
  });

  renderProducts(button.dataset.filter);
});

/* =========================================
   CART
========================================= */

function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  renderCart();
  showToast();
}

grid?.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;

  addToCart(Number(button.dataset.add));
});

function renderCart() {
  const countElement = $('#cartCount');
  const itemsElement = $('#cartItems');
  const totalElement = $('#cartTotal');

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  if (countElement) {
    countElement.textContent = count;
  }

  if (itemsElement) {
    itemsElement.innerHTML = cart.length
      ? cart.map(item => {
          const product = products.find(p => p.id === item.id);

          return `
            <div class="cart-item">
              <img src="${product.image}" alt="${product.name}">

              <div>
                <h4>${product.name}</h4>
                <p>${money(product.price)}</p>

                <div class="qty-controls">
                  <button
                    data-qty="${product.id}"
                    data-change="-1"
                    aria-label="تقليل الكمية"
                  >−</button>

                  <span>${item.qty}</span>

                  <button
                    data-qty="${product.id}"
                    data-change="1"
                    aria-label="زيادة الكمية"
                  >+</button>
                </div>
              </div>

              <button
                class="remove-item"
                data-remove="${product.id}"
              >
                حذف
              </button>
            </div>
          `;
        }).join('')
      : '<div class="empty-cart">سلتك تنتظر أول باقة جميلة 🌷</div>';
  }

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.qty;
  }, 0);

  if (totalElement) {
    totalElement.textContent = money(total);
  }
}

$('#cartItems')?.addEventListener('click', event => {
  const quantityButton = event.target.closest('[data-qty]');
  const removeButton = event.target.closest('[data-remove]');

  if (quantityButton) {
    const id = Number(quantityButton.dataset.qty);
    const change = Number(quantityButton.dataset.change);

    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
      cart = cart.filter(product => product.id !== id);
    }

    renderCart();
  }

  if (removeButton) {
    const id = Number(removeButton.dataset.remove);

    cart = cart.filter(product => product.id !== id);
    renderCart();
  }
});

/* =========================================
   TOAST MESSAGE
========================================= */

let toastTimer;

function showToast() {
  const toast = $('#toast');
  if (!toast) return;

  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 1900);
}

/* =========================================
   CART DRAWER
========================================= */

const drawer = $('#cartDrawer');
const overlay = $('#overlay');

function openCart() {
  if (!drawer || !overlay) return;

  drawer.classList.add('open');
  overlay.classList.add('show');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  if (!drawer || !overlay) return;

  drawer.classList.remove('open');
  overlay.classList.remove('show');
  drawer.setAttribute('aria-hidden', 'true');
}

$('#cartOpen')?.addEventListener('click', openCart);
$('#cartClose')?.addEventListener('click', closeCart);
overlay?.addEventListener('click', closeCart);

/* =========================================
   MOBILE NAVIGATION
========================================= */

$('#menuToggle')?.addEventListener('click', () => {
  $('#navLinks')?.classList.toggle('show');
});

$('#navLinks')?.addEventListener('click', event => {
  if (event.target.closest('a')) {
    $('#navLinks')?.classList.remove('show');
  }
});

/* =========================================
   CHECKOUT MODAL
========================================= */

const modal = $('#checkoutModal');

$('#checkoutOpen')?.addEventListener('click', () => {
  if (!cart.length) {
    showToast();
    return;
  }

  closeCart();
  modal?.classList.add('show');
});

$('#modalClose')?.addEventListener('click', () => {
  modal?.classList.remove('show');
});

modal?.addEventListener('click', event => {
  if (event.target === modal) {
    modal.classList.remove('show');
  }
});

/* =========================================
   WHATSAPP CHECKOUT
========================================= */

// ضع رقم واتساب المتجر هنا بصيغة دولية، أرقام فقط.
// مثال توضيحي: 9665XXXXXXXX
// لا تضع علامة + أو مسافات.
const WHATSAPP_NUMBER = '';

$('#checkoutForm')?.addEventListener('submit', event => {
  event.preventDefault();

  if (!cart.length) return;

  const form = new FormData(event.currentTarget);

  const lines = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `• ${product.name} × ${item.qty} — ${money(product.price * item.qty)}`;
  }).join('\n');

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.qty;
  }, 0);

  const message = `مرحباً FLEURÉ، أود تأكيد هذا الطلب:

${lines}

الإجمالي: ${money(total)}

الاسم: ${form.get('name')}
الجوال: ${form.get('phone')}
المدينة: ${form.get('city')}
العنوان: ${form.get('address')}
ملاحظة: ${form.get('note') || 'لا يوجد'}`;

  const phone = WHATSAPP_NUMBER.replace(/\D/g, '');

  const whatsappURL = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, '_blank', 'noopener');

  modal?.classList.remove('show');
});

/* =========================================
   FLEURÉ — CINEMATIC 3D ROSE GARDEN
========================================= */

function initFlower() {
  const host = document.getElementById('flower3d');

  if (!host || !host.clientWidth || !host.clientHeight) {
    return;
  }

  let renderer;
  let animationId;
  let resizeObserver;

  try {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      host.clientWidth / host.clientHeight,
      0.1,
      100
    );

    camera.position.set(0, 0, 8.5);

    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.7)
    );

    renderer.setSize(host.clientWidth, host.clientHeight);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    host.appendChild(renderer.domElement);

    /* -------------------------------------
       LIGHTING
    ------------------------------------- */

    scene.add(new THREE.AmbientLight(0xffffff, 1.7));

    const mainLight = new THREE.DirectionalLight(0xffe8ed, 3.2);
    mainLight.position.set(3, 5, 6);
    scene.add(mainLight);

    const pinkLight = new THREE.PointLight(0xe88ca8, 22, 12);
    pinkLight.position.set(-3, 1, 4);
    scene.add(pinkLight);

    const rimLight = new THREE.PointLight(0xffd4df, 17, 10);
    rimLight.position.set(2, -2, -3);
    scene.add(rimLight);

    /* -------------------------------------
       FLOWER MATERIALS
    ------------------------------------- */

    const petalMaterials = [
      new THREE.MeshPhysicalMaterial({
        color: 0xb95d79,
        roughness: 0.42,
        metalness: 0.01,
        side: THREE.DoubleSide,
        clearcoat: 0.25
      }),

      new THREE.MeshPhysicalMaterial({
        color: 0xd986a0,
        roughness: 0.4,
        side: THREE.DoubleSide,
        clearcoat: 0.3
      }),

      new THREE.MeshPhysicalMaterial({
        color: 0xf0b5c2,
        roughness: 0.43,
        side: THREE.DoubleSide,
        clearcoat: 0.25
      }),

      new THREE.MeshPhysicalMaterial({
        color: 0xf7cbd3,
        roughness: 0.46,
        side: THREE.DoubleSide
      })
    ];

    const stemMaterial = new THREE.MeshStandardMaterial({
      color: 0x526d55,
      roughness: 0.82
    });

    const leafMaterial = new THREE.MeshStandardMaterial({
      color: 0x789174,
      roughness: 0.72,
      side: THREE.DoubleSide
    });

    const garden = new THREE.Group();
    scene.add(garden);

    /* -------------------------------------
       CURVED PETAL GEOMETRY
    ------------------------------------- */

    function createPetal(width, length, curve, material) {
      const geometry = new THREE.BufferGeometry();

      const vertices = [];
      const indices = [];

      const uSegments = 18;
      const vSegments = 24;

      for (let v = 0; v <= vSegments; v++) {
        const t = v / vSegments;

        for (let u = 0; u <= uSegments; u++) {
          const s = (u / uSegments) * 2 - 1;

          const edge = Math.pow(
            Math.sin(Math.PI * t),
            0.72
          );

          const petalWidth = width * edge * (0.45 + 0.55 * t);

          const x = s * petalWidth;
          const y = t * length;

          const cup = Math.pow(Math.abs(s), 2) * 0.19;
          const curl = Math.pow(t, 2) * curve;

          const z = cup + curl - Math.pow(t, 2) * 0.12;

          vertices.push(x, y, z);
        }
      }

      for (let v = 0; v < vSegments; v++) {
        for (let u = 0; u < uSegments; u++) {
          const a = v * (uSegments + 1) + u;
          const b = a + uSegments + 1;

          indices.push(a, b, a + 1);
          indices.push(b, b + 1, a + 1);
        }
      }

      geometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(vertices, 3)
      );

      geometry.setIndex(indices);
      geometry.computeVertexNormals();

      return new THREE.Mesh(geometry, material);
    }

    /* -------------------------------------
       BUILD A LAYERED ROSE
    ------------------------------------- */

    function createRose(size = 1) {
      const rose = new THREE.Group();

      const layers = [
        {
          count: 5,
          radius: 0.04,
          width: 0.32,
          length: 0.72,
          tilt: 0.25,
          material: 0
        },
        {
          count: 7,
          radius: 0.18,
          width: 0.31,
          length: 0.68,
          tilt: 0.48,
          material: 1
        },
        {
          count: 8,
          radius: 0.29,
          width: 0.27,
          length: 0.59,
          tilt: 0.68,
          material: 2
        },
        {
          count: 7,
          radius: 0.34,
          width: 0.21,
          length: 0.47,
          tilt: 0.85,
          material: 3
        }
      ];

      layers.forEach((layer, layerIndex) => {
        for (let i = 0; i < layer.count; i++) {
          const angle =
            (i / layer.count) * Math.PI * 2 +
            layerIndex * 0.42;

          const petal = createPetal(
            layer.width,
            layer.length,
            0.16 + layerIndex * 0.035,
            petalMaterials[layer.material]
          );

          petal.position.set(
            Math.cos(angle) * layer.radius,
            Math.sin(angle) * layer.radius,
            layerIndex * 0.045
          );

          petal.rotation.z = -angle + Math.PI / 2;
          petal.rotation.x = layer.tilt;
          petal.rotation.y = Math.cos(angle) * 0.16;

          rose.add(petal);
        }
      });

      // Inner curled petals
      for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * 2 / 5;

        const innerPetal = createPetal(
          0.12,
          0.34,
          0.13,
          petalMaterials[i % 2 === 0 ? 2 : 3]
        );

        innerPetal.position.set(
          Math.cos(angle) * 0.055,
          Math.sin(angle) * 0.055,
          0.16
        );

        innerPetal.rotation.z = -angle + Math.PI / 2;
        innerPetal.rotation.x = 0.95;

        rose.add(innerPetal);
      }

      rose.scale.setScalar(size);

      return rose;
    }

    /* -------------------------------------
       LEAVES
    ------------------------------------- */

    function createLeaf(angle, position, scale = 1) {
      const leaf = new THREE.Group();

      const leafGeometry = new THREE.SphereGeometry(
        1,
        24,
        16
      );

      leafGeometry.scale(0.48, 0.14, 0.045);

      const leafMesh = new THREE.Mesh(
        leafGeometry,
        leafMaterial
      );

      leaf.add(leafMesh);

      const vein = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.012, 0.72, 6),
        stemMaterial
      );

      vein.rotation.z = Math.PI / 2;
      vein.position.z = 0.05;

      leaf.add(vein);

      leaf.position.set(...position);
      leaf.rotation.z = angle;
      leaf.scale.setScalar(scale);

      return leaf;
    }

    /* -------------------------------------
       THREE ROSES
    ------------------------------------- */

    const mainRose = createRose(1.12);
    mainRose.position.set(0, 0.8, 0.2);
    garden.add(mainRose);

    const leftRose = createRose(0.72);
    leftRose.position.set(-1.12, 0.15, -0.35);
    leftRose.rotation.z = -0.3;
    garden.add(leftRose);

    const rightRose = createRose(0.78);
    rightRose.position.set(1.1, 0.12, -0.25);
    rightRose.rotation.z = 0.25;
    garden.add(rightRose);

    /* -------------------------------------
       NATURAL STEMS
    ------------------------------------- */

    function createStem(x, top, length, bend) {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(x, top, 0),

        new THREE.Vector3(
          x + bend,
          top - length / 2,
          -0.08
        ),

        new THREE.Vector3(
          x + bend * 0.6,
          top - length,
          0
        )
      );

      const geometry = new THREE.TubeGeometry(
        curve,
        24,
        0.027,
        8,
        false
      );

      return new THREE.Mesh(geometry, stemMaterial);
    }

    garden.add(createStem(0, 0.8, 3.5, 0.15));
    garden.add(createStem(-1.12, 0.15, 2.9, -0.12));
    garden.add(createStem(1.1, 0.12, 2.9, 0.12));

    /* -------------------------------------
       ADD LEAVES TO THE BOUQUET
    ------------------------------------- */

    garden.add(createLeaf(0.45, [-0.38, -0.65, 0.1], 1));
    garden.add(createLeaf(2.7, [0.32, -1.15, 0.15], 0.9));
    garden.add(createLeaf(0.2, [-0.9, -1.35, -0.05], 0.85));
    garden.add(createLeaf(2.9, [0.82, -1.3, 0], 0.9));
    garden.add(createLeaf(0.6, [0.15, -1.85, 0.05], 0.72));

    /* -------------------------------------
       FLOATING PETALS
    ------------------------------------- */

    const floatingPetals = [];

    for (let i = 0; i < 16; i++) {
      const petal = new THREE.Mesh(
        new THREE.SphereGeometry(
          0.035 + Math.random() * 0.035,
          10,
          8
        ),
        petalMaterials[i % petalMaterials.length]
      );

      petal.position.set(
        (Math.random() - 0.5) * 4.8,
        (Math.random() - 0.5) * 4.5,
        (Math.random() - 0.5) * 2
      );

      petal.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      scene.add(petal);

      floatingPetals.push({
        mesh: petal,
        speed: 0.3 + Math.random() * 0.5,
        offset: Math.random() * Math.PI * 2,
        baseY: petal.position.y
      });
    }

    /* -------------------------------------
       POINTER INTERACTION
    ------------------------------------- */

    let pointerX = 0;
    let pointerY = 0;

    host.addEventListener('pointermove', event => {
      const rect = host.getBoundingClientRect();

      pointerX = (
        (event.clientX - rect.left) / rect.width - 0.5
      ) * 2;

      pointerY = (
        (event.clientY - rect.top) / rect.height - 0.5
      ) * 2;
    });

    host.addEventListener('pointerleave', () => {
      pointerX = 0;
      pointerY = 0;
    });

    /* -------------------------------------
       RESPONSIVE RESIZE
    ------------------------------------- */

    function resize() {
      const width = host.clientWidth;
      const height = host.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    }

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    /* -------------------------------------
       ANIMATION
    ------------------------------------- */

    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    function animate() {
      animationId = requestAnimationFrame(animate);

      if (document.hidden) return;

      const time = clock.getElapsedTime();

      if (!reducedMotion) {
        garden.rotation.y +=
          (pointerX * 0.16 - garden.rotation.y) * 0.025;

        garden.rotation.x +=
          (-pointerY * 0.1 - garden.rotation.x) * 0.025;

        garden.position.y = Math.sin(time * 0.8) * 0.075;

        mainRose.rotation.z = Math.sin(time * 0.45) * 0.025;

        leftRose.rotation.z =
          -0.3 + Math.sin(time * 0.5) * 0.025;

        rightRose.rotation.z =
          0.25 + Math.sin(time * 0.55) * 0.025;

        floatingPetals.forEach(item => {
          const petal = item.mesh;

          petal.position.y =
            item.baseY +
            Math.sin(time * item.speed + item.offset) * 0.12;

          petal.rotation.z += 0.002;
        });
      }

      renderer.render(scene, camera);
    }

    animate();

    // Stop animation when the page is hidden.
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !animationId) {
        animate();
      }
    });

    // Cleanup if the page is unloaded.
    window.addEventListener('pagehide', () => {
      cancelAnimationFrame(animationId);

      resizeObserver?.disconnect();

      renderer.dispose();

      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose();
      });

      petalMaterials.forEach(material => material.dispose());
      stemMaterial.dispose();
      leafMaterial.dispose();
    }, { once: true });

  } catch (error) {
    console.warn('FLEURÉ 3D scene unavailable:', error);

    if (renderer) {
      renderer.dispose();
    }
  }
}

initFlower();
