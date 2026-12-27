        <div class="cart-item" data-cart-id="${item.id}">
          <img src="${product.image}" alt="${product.name}">

          <div>
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price * item.quantity)}</p>

            <div class="quantity-controls">
              <button type="button" data-increase="${item.id}" aria-label="زيادة الكمية">+</button>
              <span>${item.quantity}</span>
              <button type="button" data-decrease="${item.id}" aria-label="تقليل الكمية">−</button>
              <button type="button" class="remove-item" data-remove="${item.id}">حذف</button>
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
    const item = cart.find(item => item.id === Number(increase.dataset.increase));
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
  if (event.target === checkoutModal) closeCheckoutModal();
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