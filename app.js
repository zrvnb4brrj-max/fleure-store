import * as THREE from 'three';

const products = [
  {id:1,name:'روزيتا',desc:'باقة من الورد الجوري الوردي',price:245,category:'roses',badge:'الأكثر طلباً',image:'https://images.unsplash.com/photo-1520763185298-1b434c919a10?auto=format&fit=crop&w=900&q=85'},
  {id:2,name:'بلَش',desc:'توليب ناعم بدرجات الباستيل',price:210,category:'tulips',badge:'NEW ARRIVAL',image:'https://images.unsplash.com/photo-1528913775512-624d24b27b96?auto=format&fit=crop&w=900&q=85'},
  {id:3,name:'مِكس بلوم',desc:'تنسيق موسمي بألوان متناغمة',price:285,category:'mixed',badge:'LIMITED',image:'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85'},
  {id:4,name:'لوف نوت',desc:'ورد جوري بتغليف فلوريه الخاص',price:320,category:'roses',badge:'FLEURÉ SIGNATURE',image:'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85'},
  {id:5,name:'سبرينغ',desc:'توليب بألوان الربيع',price:195,category:'tulips',badge:'',image:'https://images.unsplash.com/photo-1520637836862-4d197d17c35a?auto=format&fit=crop&w=900&q=85'},
  {id:6,name:'بلَش غاردن',desc:'مزيج وردي وأبيض رقيق',price:275,category:'mixed',badge:'',image:'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=85'},
  {id:7,name:'بيور روز',desc:'ورد جوري أبيض كلاسيكي',price:230,category:'roses',badge:'',image:'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85'},
  {id:8,name:'توليب دريم',desc:'باقة توليب وردية مختارة',price:220,category:'tulips',badge:'',image:'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=900&q=85'}
];
let cart = [];
const $ = (s) => document.querySelector(s);
const money = (n) => `${n.toLocaleString('en-US')} ر.س`;
const grid = $('#productGrid');

function renderProducts(filter='all') {
  grid.innerHTML = products.filter(p => filter==='all' || p.category===filter).map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.badge?`<span class="product-badge">${p.badge}</span>`:''}<button class="quick-add" data-add="${p.id}">أضف إلى السلة +</button></div>
      <div class="product-info"><div><h3>${p.name}</h3><p>${p.desc}</p></div><span class="product-price">${money(p.price)}</span></div>
    </article>`).join('');
}
renderProducts();
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderProducts(b.dataset.filter)});

grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;addToCart(Number(b.dataset.add));});
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();showToast();}
function renderCart(){const count=cart.reduce((s,x)=>s+x.qty,0);$('#cartCount').textContent=count;$('#cartItems').innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><button class="remove-item" data-remove="${p.id}">حذف</button></div>`}).join(''):'<div class="empty-cart">سلتك تنتظر أول باقة جميلة 🌷</div>';$('#cartTotal').textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));}
$('#cartItems').addEventListener('click',e=>{const q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]');if(q){const x=cart.find(i=>i.id===Number(q.dataset.qty));x.qty+=Number(q.dataset.change);if(x.qty<=0)cart=cart.filter(i=>i!==x);renderCart()}if(r){cart=cart.filter(i=>i.id!==Number(r.dataset.remove));renderCart()}});
function showToast(){const t=$('#toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
const drawer=$('#cartDrawer'),overlay=$('#overlay');function openCart(){drawer.classList.add('open');overlay.classList.add('show');drawer.setAttribute('aria-hidden','false')}function closeCart(){drawer.classList.remove('open');overlay.classList.remove('show');drawer.setAttribute('aria-hidden','true')}
$('#cartOpen').addEventListener('click',openCart);$('#cartClose').addEventListener('click',closeCart);overlay.addEventListener('click',closeCart);
$('#menuToggle').addEventListener('click',()=>$('#navLinks').classList.toggle('show'));$('#navLinks').addEventListener('click',e=>{if(e.target.tagName==='A')$('#navLinks').classList.remove('show')});
const modal=$('#checkoutModal');$('#checkoutOpen').addEventListener('click',()=>{if(!cart.length){showToast();return}closeCart();modal.classList.add('show')});$('#modalClose').addEventListener('click',()=>modal.classList.remove('show'));modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
$('#checkoutForm').addEventListener('submit',e=>{e.preventDefault();if(!cart.length)return;const f=new FormData(e.currentTarget);const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `• ${p.name} × ${x.qty} — ${money(p.price*x.qty)}`}).join('\n');const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);const message=`مرحباً FLEURÉ، أود تأكيد هذا الطلب:\n${lines}\nالإجمالي: ${money(total)}\n\nالاسم: ${f.get('name')}\nالجوال: ${f.get('phone')}\nالمدينة: ${f.get('city')}\nالعنوان: ${f.get('address')}\nملاحظة: ${f.get('note')||'لا يوجد'}`;const whatsapp='https://wa.me/?text='+encodeURIComponent(message);window.open(whatsapp,'_blank','noopener');});

// Three.js: stylized floating floral sculpture, generated from geometry.
function initFlower(){const host=document.getElementById('flower3d');if(!host||!window.WebGLRenderingContext)return;const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(0,0,8);const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0xffffff,2.1));const key=new THREE.DirectionalLight(0xffe6e9,3);key.position.set(3,4,6);scene.add(key);const fill=new THREE.PointLight(0xd78b9d,32,12);fill.position.set(-3,-2,4);scene.add(fill);
const bouquet=new THREE.Group();scene.add(bouquet);const petalMat=new THREE.MeshStandardMaterial({color:0xd989a0,roughness:.42,metalness:.03,side:THREE.DoubleSide});const lightPetal=new THREE.MeshStandardMaterial({color:0xf1b9c3,roughness:.48,side:THREE.DoubleSide});const centerMat=new THREE.MeshStandardMaterial({color:0xc58a55,roughness:.7});
function makePetal(angle,scale=1){const geo=new THREE.SphereGeometry(1,24,18);geo.scale(.39*scale,.76*scale,.17*scale);const mesh=new THREE.Mesh(geo,Math.random()>.45?petalMat:lightPetal);mesh.position.set(Math.cos(angle)*.43,Math.sin(angle)*.43,0);mesh.rotation.z=angle-Math.PI/2;return mesh}
for(let bloom=0;bloom<3;bloom++){const flower=new THREE.Group();const ring=bloom===0?9:7;for(let i=0;i<ring;i++)flower.add(makePetal(i*Math.PI*2/ring, bloom===0?1:.78));const center=new THREE.Mesh(new THREE.SphereGeometry(.22,24,24),centerMat);center.position.z=.13;flower.add(center);flower.position.set((bloom-1)*1.08,(bloom===1?-.45:.55),bloom===1?.2:-.2);flower.rotation.z=bloom*.7;flower.scale.setScalar(bloom===0?1:.78);bouquet.add(flower)}
const stemMat=new THREE.MeshStandardMaterial({color:0x72866b,roughness:.8});for(let i=0;i<5;i++){const stem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.04,2.9,8),stemMat);stem.position.set((i-2)*.18,-1.25,-.25);stem.rotation.z=(i-2)*-.13;bouquet.add(stem)}
const leafMat=new THREE.MeshStandardMaterial({color:0x87977c,roughness:.8,side:THREE.DoubleSide});for(let i=0;i<5;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(1,18,12),leafMat);leaf.scale.set(.48,.16,.08);leaf.position.set((i-2)*.25,-1.2+(i%2)*.3,.1);leaf.rotation.z=(i-2)*.4;bouquet.add(leaf)}
// Fine floating petals add depth to the 3D scene.
const floaters=[];for(let i=0;i<18;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.055+Math.random()*.045,10,8),lightPetal);p.position.set((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*2);scene.add(p);floaters.push(p)}
let pointerX=0,pointerY=0;host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();pointerX=(e.clientX-r.left)/r.width-.5;pointerY=(e.clientY-r.top)/r.height-.5});function resize(){const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}new ResizeObserver(resize).observe(host);let tick=0;function animate(){requestAnimationFrame(animate);tick+=.008;bouquet.rotation.y=Math.sin(tick*.7)*.12+pointerX*.18;bouquet.rotation.x=pointerY*.12;bouquet.position.y=Math.sin(tick)*.09;floaters.forEach((p,i)=>{p.position.y+=Math.sin(tick+i)*.0018;p.rotation.z+=.003});renderer.render(scene,camera)}animate();}
try{initFlower()}catch(err){console.warn('3D scene unavailable:',err)}
