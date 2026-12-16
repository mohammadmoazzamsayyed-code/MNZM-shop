const OWNER_WHATSAPP = "918097527096";
let cart = JSON.parse(localStorage.getItem("mnzmCart")) || [];
let activeModalProductId = null;
let activeProductState = {};

const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
      <rect width="400" height="500" fill="#f1f5f9"/>
      <text x="50%" y="47%" dominant-baseline="middle" text-anchor="middle" fill="#64748b" font-family="Arial, sans-serif" font-size="18" font-weight="600">MNZM Photo Coming Soon</text>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="Arial, sans-serif" font-size="13">Check images/ folder</text>
    </svg>`
  );

// 5 active bottomwear items mapped to actual files in images/
const productDetailsDatabase = {
  "bonker": {
    title: "Bonker",
    price: 349,
    description: "Relaxed-fit bonker pants with elastic waist, drawstring, and clean daily-wear finish.",
    defaultImages: [
      "images/bonker1.png",
      "images/bonker2.png",
      "images/bonker3.png",
      "images/bonker4.png"
    ],
    colorImages: {
      "Charcoal Grey": ["images/bonker1.png"],
      "Black": ["images/bonker2.png"],
      "Navy Blue": ["images/bonker3.png"],
      "Olive Green": ["images/bonker4.png"]
    },
    colors: ["Charcoal Grey", "Black", "Navy Blue", "Olive Green"],
    sizes: ["XL", "XXL", "3XL"]
  },
  "cotton-plazo": {
    title: "Cotton Plazo",
    price: 199,
    description: "Soft, breathable cotton plazo with comfortable flare and easy elastic waistband.",
    defaultImages: [
      "images/cotton-plain1.png",
      "images/cotton-plain2.png",
      "images/cotton-plain3.png",
      "images/cotton-plain4.png"
    ],
    colorImages: {
      "Grey": ["images/cotton-plain1.png"],
      "Black": ["images/cotton-plain2.png"],
      "Navy Blue": ["images/cotton-plain3.png"],
      "Maroon": ["images/cotton-plain4.png"]
    },
    colors: ["Grey", "Black", "Navy Blue", "Maroon"],
    sizes: ["Free Size"]
  },
  "chikankari-plazo": {
    title: "Rinkle Bottomwear",
    price: 299,
    description: "Textured rinkle bottomwear crafted for easy drape and comfortable daily or festive wear.",
    defaultImages: [
      "images/rinkle1.png",
      "images/rinkle2.png",
      "images/rinkle3.png",
      "images/rinkle4.png"
    ],
    colorImages: {
      "Grey": ["images/rinkle1.png"],
      "Black": ["images/rinkle2.png"],
      "Navy Blue": ["images/rinkle3.png"],
      "Maroon": ["images/rinkle4.png"]
    },
    colors: ["Grey", "Black", "Navy Blue", "Maroon"],
    sizes: ["Free Size"]
  },
  "cotton-leggings": {
    title: "Cotton Leggings",
    price: 299,
    description: "Stretchable cotton leggings designed for smooth fit and all-day comfort under kurtis and tunics.",
    defaultImages: [
      "images/leggings1.png",
      "images/leggings2.png",
      "images/leggings3.png",
      "images/leggings4.png"
    ],
    colorImages: {
      "Grey": ["images/leggings1.png"],
      "Black": ["images/leggings2.png"],
      "Navy Blue": ["images/leggings3.png"],
      "Maroon": ["images/leggings4.png"]
    },
    colors: ["Grey", "Black", "Navy Blue", "Maroon"],
    sizes: ["XL", "XXL", "3XL"]
  },
  "korean-pant": {
    title: "Korean Pant",
    price: 299,
    description: "Modern relaxed-drape Korean pants offering clean structure and easy movement.",
    defaultImages: [
      "images/korean1.png",
      "images/korean2.png",
      "images/korean3.png",
      "images/korean4.png"
    ],
    colorImages: {
      "Charcoal Grey": ["images/korean1.png"],
      "Black": ["images/korean2.png"],
      "Beige": ["images/korean3.png"],
      "Olive Green": ["images/korean4.png"]
    },
    colors: ["Charcoal Grey", "Black", "Beige", "Olive Green"],
    sizes: ["XL", "XXL", "3XL"]
  }
};

window.addEventListener("DOMContentLoaded", () => {
  Object.keys(productDetailsDatabase).forEach((id) => {
    const prod = productDetailsDatabase[id];
    activeProductState[id] = {
      color: prod.colors && prod.colors.length > 0 ? prod.colors[0] : "Default",
      viewIndex: 0
    };
    updateProductDisplay(id);
  });

  renderCardColors();
  updateCartUI();
});

function updateProductDisplay(productId) {
  const imgEl = document.getElementById(`card-img-${productId}`);
  if (!imgEl) return;

  const prod = productDetailsDatabase[productId];
  const state = activeProductState[productId];
  if (!prod || !state) return;

  const imagesList =
    prod.colorImages && prod.colorImages[state.color]
      ? prod.colorImages[state.color]
      : prod.defaultImages;

  const targetSrc = imagesList[state.viewIndex] || imagesList[0] || prod.defaultImages[0];

  imgEl.onerror = function () {
    this.onerror = null;
    this.src = PLACEHOLDER_IMG;
  };
  imgEl.src = targetSrc;
}

function selectProductColor(productId, colorName, btn) {
  selectCardOption(btn);
  activeProductState[productId].color = colorName;
  updateProductDisplay(productId);
}

function changeProductView(productId, viewIndex, btn) {
  selectCardOption(btn);
  activeProductState[productId].viewIndex = viewIndex;
  updateProductDisplay(productId);
}

function renderCardColors() {
  Object.keys(productDetailsDatabase).forEach((productId) => {
    const prod = productDetailsDatabase[productId];
    const el = document.getElementById(`colors-${productId}`);
    if (!el) return;

    if (prod.colors && prod.colors.length > 0) {
      el.closest(".option-group").style.display = "block";
      el.innerHTML = prod.colors
        .map(
          (color, idx) =>
            `<button type="button" class="opt-btn ${idx === 0 ? "selected" : ""}" onclick="selectProductColor('${productId}', '${color}', this)">${color}</button>`
        )
        .join("");
    } else {
      el.closest(".option-group").style.display = "none";
    }
  });
}

function openProductDetail(productId) {
  activeModalProductId = productId;
  const prod = productDetailsDatabase[productId];
  const state = activeProductState[productId];
  if (!prod || !state) return;

  document.getElementById("detailTitle").innerText = prod.title;
  document.getElementById("detailPrice").innerText = `₹${prod.price}`;
  document.getElementById("detailDescription").innerText = prod.description;

  const colorGroupEl = document.getElementById("detailColorGroup");
  const colorContainer = document.getElementById("detailColors");

  if (prod.colors && prod.colors.length > 0) {
    colorGroupEl.style.display = "block";
    colorContainer.innerHTML = prod.colors
      .map(
        (c) =>
          `<button type="button" class="opt-btn ${c === state.color ? "selected" : ""}" onclick="selectModalColor('${c}', this)">${c}</button>`
      )
      .join("");
    const modalImages =
      prod.colorImages && prod.colorImages[state.color]
        ? prod.colorImages[state.color]
        : prod.defaultImages;
    updateModalImages(modalImages);
  } else {
    colorGroupEl.style.display = "none";
    updateModalImages(prod.defaultImages);
  }

  const sizeContainer = document.getElementById("detailSizes");
  if (sizeContainer) {
    const buttonsHTML = prod.sizes
      .map(
        (s, idx) =>
          `<button type="button" class="opt-btn ${idx === 0 ? "selected" : ""}" onclick="selectCardOption(this)">${s}</button>`
      )
      .join("");

    sizeContainer.innerHTML = `
      <div class="size-header-row">
        <span>Available Sizes:</span>
        <a href="javascript:void(0)" onclick="openSizeChartModal()" class="size-guide-link">Size Guide</a>
      </div>
      <div class="options">${buttonsHTML}</div>
    `;
  }

  const addBtn = document.getElementById("detailAddToCartBtn");
  if (addBtn) {
    addBtn.onclick = function () {
      const selectedColor = prod.colors && prod.colors.length > 0 ? state.color : "Default";
      const selectedSize =
        sizeContainer?.querySelector(".opt-btn.selected")?.innerText || prod.sizes[0];
      addToCartDirect(prod.title, prod.price, selectedColor, selectedSize);
      closeDetailModal();
    };
  }

  document.getElementById("productDetailModal").style.display = "flex";
}

function selectModalColor(colorName, btnEl) {
  selectCardOption(btnEl);
  const prod = productDetailsDatabase[activeModalProductId];
  if (prod) {
    activeProductState[activeModalProductId].color = colorName;
    const images =
      prod.colorImages && prod.colorImages[colorName]
        ? prod.colorImages[colorName]
        : prod.defaultImages;
    updateModalImages(images);
    updateProductDisplay(activeModalProductId);
  }
}

function updateModalImages(images) {
  if (!images || images.length === 0) return;

  const mainImg = document.getElementById("detailMainImg");
  if (mainImg) {
    mainImg.onerror = function () {
      this.onerror = null;
      this.src = PLACEHOLDER_IMG;
    };
    mainImg.src = images[0];
  }

  const thumbsContainer = document.getElementById("detailThumbnails");
  if (thumbsContainer) {
    thumbsContainer.innerHTML = images
      .map(
        (imgSrc, idx) =>
          `<img src="${imgSrc}" class="thumb-img ${idx === 0 ? "active" : ""}" onclick="changeDetailImage('${imgSrc}', this)" onerror="this.onerror=null; this.src='${PLACEHOLDER_IMG}';">`
      )
      .join("");
  }
}

function changeDetailImage(src, thumbEl) {
  const mainImg = document.getElementById("detailMainImg");
  if (mainImg) {
    mainImg.onerror = function () {
      this.onerror = null;
      this.src = PLACEHOLDER_IMG;
    };
    mainImg.src = src;
  }
  document.querySelectorAll(".thumb-img").forEach((t) => t.classList.remove("active"));
  if (thumbEl) thumbEl.classList.add("active");
}

function closeDetailModal() {
  document.getElementById("productDetailModal").style.display = "none";
}

function selectCardOption(btn) {
  if (!btn || !btn.parentElement) return;
  btn.parentElement.querySelectorAll(".opt-btn").forEach((b) => b.classList.remove("selected"));
  btn.classList.add("selected");
}

function addCardToCart(btn, title, price) {
  const card = btn.closest(".card");
  const prodId = card.getAttribute("data-id");
  const state = activeProductState[prodId];
  const selectedColor = state ? state.color : "Default";
  const selectedSize = card.querySelector(".size-options .opt-btn.selected")?.innerText || "Free Size";
  addToCartDirect(title, price, selectedColor, selectedSize);
}

function addToCartDirect(title, price, color, size) {
  const existingIndex = cart.findIndex(
    (item) => item.title === title && item.color === color && item.size === size
  );

  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({ title, price, color, size, qty: 1 });
  }

  saveAndUpdateCart();
  showToast(`${title} added to cart!`);
}

function buyCardViaWhatsApp(btn, title, price) {
  const card = btn.closest(".card");
  const prodId = card ? card.getAttribute("data-id") : null;
  const state = prodId ? activeProductState[prodId] : null;
  const selectedColor = state ? state.color : "As Shown";
  const selectedSize = card
    ? card.querySelector(".size-options .opt-btn.selected")?.innerText || "Free Size"
    : "Free Size";

  const message =
    `🛍️ *ORDER - MNZM SHOP*\n\n` +
    `• Product: *${title}*\n` +
    `• Color/Variant: ${selectedColor}\n` +
    `• Size: ${selectedSize}\n` +
    `• Price: ₹${price}\n\n` +
    `I would like to order this item.`;

  window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
}

function openCancelModal() {
  document.getElementById("cancelModal").style.display = "flex";
}

function closeCancelModal() {
  document.getElementById("cancelModal").style.display = "none";
}

function handleCancelSubmission(e) {
  e.preventDefault();
  const phone = document.getElementById("cancelPhone").value.trim();
  const name = document.getElementById("cancelName").value.trim();
  const reason = document.getElementById("cancelReason").value;
  const notes = document.getElementById("cancelNotes").value.trim();

  const message =
    `🚫 *ORDER CANCELLATION - MNZM SHOP*\n\n` +
    `• Name: ${name}\n` +
    `• Phone: ${phone}\n` +
    `• Reason: ${reason}\n` +
    `• Notes: ${notes || "None"}`;

  window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
  closeCancelModal();
}

function openSizeChartModal() {
  const modal = document.getElementById("sizeChartModal");
  if (modal) modal.style.display = "flex";
}

function closeSizeChartModal() {
  const modal = document.getElementById("sizeChartModal");
  if (modal) modal.style.display = "none";
}

function openPincodeChecker() {
  const modal = document.getElementById("pincodeModal");
  if (modal) modal.style.display = "flex";
}

function closePincodeModal() {
  const modal = document.getElementById("pincodeModal");
  if (modal) {
    modal.style.display = "none";
    document.getElementById("checkPincodeInput").value = "";
    document.getElementById("pincodeResult").innerHTML = "";
  }
}

function verifyPincode() {
  const pincode = document.getElementById("checkPincodeInput").value.trim();
  const resultEl = document.getElementById("pincodeResult");

  if (pincode.length !== 6 || isNaN(pincode)) {
    resultEl.style.color = "#dc2626";
    resultEl.innerHTML = "Please enter a valid 6-digit pincode.";
    return;
  }

  if (pincode.startsWith("400")) {
    resultEl.style.color = "#16a34a";
    resultEl.innerHTML = "Fast Mumbai delivery & COD available.";
  } else {
    resultEl.style.color = "#b45309";
    resultEl.innerHTML = "Delivery available (1–3 business days). COD & UPI supported.";
  }
}

function openFabricModal() {
  const modal = document.getElementById("fabricModal");
  if (modal) modal.style.display = "flex";
}

function closeFabricModal() {
  const modal = document.getElementById("fabricModal");
  if (modal) modal.style.display = "none";
}

function openPaymentInfoModal() {
  const modal = document.getElementById("paymentInfoModal");
  if (modal) modal.style.display = "flex";
}

function closePaymentInfoModal() {
  const modal = document.getElementById("paymentInfoModal");
  if (modal) modal.style.display = "none";
}

function toggleFaq(element) {
  const answer = element.nextElementSibling;
  const icon = element.querySelector("span:last-child");
  const isOpen = answer.style.display === "block";
  answer.style.display = isOpen ? "none" : "block";
  icon.innerText = isOpen ? "+" : "−";
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  if (!countEl || !listEl || !totalEl) return;

  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  countEl.innerText = totalQty;
  totalEl.innerText = totalPrice;

  if (cart.length === 0) {
    listEl.innerHTML = '<p class="empty-cart-text">No items added yet.</p>';
    return;
  }

  listEl.innerHTML = cart
    .map(
      (item, idx) => `
    <div class="cart-item">
      <div class="cart-item-details">
        <strong>${item.title}</strong>
        <br><small>Color: ${item.color} | Size: ${item.size}</small>
        <br><span class="cart-item-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</span>
      </div>
      <div class="qty-controls">
        <button type="button" onclick="changeQty(${idx}, -1)">-</button>
        <span>${item.qty}</span>
        <button type="button" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `
    )
    .join("");
}

function changeQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveAndUpdateCart();
}

function clearCart() {
  cart = [];
  saveAndUpdateCart();
}

function saveAndUpdateCart() {
  localStorage.setItem("mnzmCart", JSON.stringify(cart));
  updateCartUI();
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
}

function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }
  document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckoutModal() {
  document.getElementById("checkoutModal").style.display = "none";
  const paymentSelect = document.getElementById("custPayment");
  if (paymentSelect) paymentSelect.value = "Cash on Delivery (COD)";
  const qrBox = document.getElementById("qrContainer");
  if (qrBox) qrBox.style.display = "none";
}

function toggleQROption(paymentMethod) {
  const qrBox = document.getElementById("qrContainer");
  if (!qrBox) return;
  qrBox.style.display = paymentMethod === "UPI / Online Payment" ? "block" : "none";
}

function handleOrderSubmission(e) {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();
  const payment = document.getElementById("custPayment").value;

  const orderDetails = cart
    .map(
      (item, i) =>
        `${i + 1}. *${item.title}*\n   - Color/Variant: ${item.color}\n   - Size: ${item.size}\n   - Qty: ${item.qty}\n   - Price: ₹${item.price * item.qty}`
    )
    .join("\n\n");
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const paymentNote =
    payment === "UPI / Online Payment"
      ? "\n💳 *Payment:* UPI Prepaid (Screenshot to share in chat)"
      : "\n💳 *Payment:* Cash on Delivery (COD)";

  const message =
    `🛍️ *CART ORDER - MNZM SHOP*\n\n` +
    `👤 *Customer:*\n` +
    `• Name: ${name}\n` +
    `• Phone: ${phone}\n` +
    `• Address: ${address}\n` +
    `• Pincode: ${pincode}${paymentNote}\n\n` +
    `📦 *Items:*\n${orderDetails}\n\n` +
    `💰 *Total:* ₹${totalPrice}`;

  window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
  clearCart();
  closeCheckoutModal();
  toggleCart();
}

function filterCategory(cat, evt) {
  document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  if (evt && evt.target) evt.target.classList.add("active");

  document.querySelectorAll(".card").forEach((card) => {
    card.style.display = cat === "all" || card.getAttribute("data-category") === cat ? "flex" : "none";
  });
}

function filterProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  document.querySelectorAll(".card").forEach((card) => {
    const title = card.querySelector("h3").innerText.toLowerCase();
    card.style.display = title.includes(query) ? "flex" : "none";
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}