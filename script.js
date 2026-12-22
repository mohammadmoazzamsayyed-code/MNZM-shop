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

const productDetailsDatabase = {
  "bootcut-pant": {
    title: "Bootcut Pant",
    price: 1499,
    description: "Bootcut denim pants with clean fit, pocket detailing, and multi-wash options.",
    defaultImages: [
      "images/bootcut1.png",
      "images/bootcut2.png",
      "images/bootcut3.png",
      "images/bootcut4.png",
      "images/bootcut5.png",
      "images/bootcut6.png"
    ],
    colorImages: {
      "Front": ["images/bootcut1.png"],
      "Back": ["images/bootcut2.png"],
      "Detail": ["images/bootcut3.png"],
      "Overall": ["images/bootcut4.png"],
      "Showy": ["images/bootcut5.png"],
      "Colors": ["images/bootcut6.png"]
    },
    colors: ["Front", "Back", "Detail", "Overall", "Showy", "Colors"],
    sizes: ["28", "30", "32"]
  },
  "polo-shirt": {
    title: "Polo Shirt",
    price: 749,
    description: "Structured men's polo shirt with clean collar, neat stitching, and multi-shade collection.",
    defaultImages: [
      "images/polo1.png",
      "images/polo2.png",
      "images/polo3.png"
    ],
    colorImages: {
      "Front View": ["images/polo1.png"],
      "Back View": ["images/polo2.png"],
      "Collection": ["images/polo3.png"]
    },
    colors: ["Front View", "Back View", "Collection"],
    sizes: ["M", "L", "XL"]
  },
  "linen-shirt": {
    title: "Linen Shirt",
    price: 749,
    description: "Breathable men's linen shirt with crisp drape, smart collar, and all-day comfort.",
    defaultImages: [
      "images/linen1.png",
      "images/linen2.png",
      "images/linen3.png"
    ],
    colorImages: {
      "Front View": ["images/linen1.png"],
      "Back View": ["images/linen2.png"],
      "Collection": ["images/linen3.png"]
    },
    colors: ["Front View", "Back View", "Collection"],
    sizes: ["M", "L", "XL"]
  },
  "vooker-tee": {
    title: "Down Shoulder Tee (Vooker)",
    price: 599,
    description: "Relaxed drop-shoulder men's t-shirt with Vooker graphic styling and front, back & side angles.",
    defaultImages: [
      "images/vooker1.png",
      "images/vooker2.png",
      "images/vooker3.png"
    ],
    colorImages: {
      "Front": ["images/vooker1.png"],
      "Back": ["images/vooker2.png"],
      "Side": ["images/vooker3.png"]
    },
    colors: ["Front", "Back", "Side"],
    sizes: ["M", "L", "XL"]
  },
  "scarface-tee": {
    title: "Down Shoulder Tee (Scarface)",
    price: 599,
    description: "Relaxed drop-shoulder men's t-shirt with Scarface graphic print and front, back & side angles.",
    defaultImages: [
      "images/scarface1.png",
      "images/scarface2.png",
      "images/scarface3.png"
    ],
    colorImages: {
      "Front": ["images/scarface1.png"],
      "Back": ["images/scarface2.png"],
      "Side": ["images/scarface3.png"]
    },
    colors: ["Front", "Back", "Side"],
    sizes: ["M", "L", "XL"]
  },
  "french-tee": {
    title: "Down Shoulder Tee (French)",
    price: 599,
    description: "Clean white drop-shoulder men's t-shirt with minimal French graphic print and front, back & side angles.",
    defaultImages: [
      "images/french1.png",
      "images/french2.png",
      "images/french3.png"
    ],
    colorImages: {
      "Front": ["images/french1.png"],
      "Back": ["images/french2.png"],
      "Side": ["images/french3.png"]
    },
    colors: ["Front", "Back", "Side"],
    sizes: ["M", "L", "XL"]
  },
  "spidey-tee": {
    title: "Down Shoulder Tee (Spidey Print)",
    price: 649,
    description: "Bold drop-shoulder men's t-shirt with Spidey graphic print and front, back & side angles.",
    defaultImages: [
      "images/spidey1.png",
      "images/spidey2.png",
      "images/spidey3.png"
    ],
    colorImages: {
      "Front": ["images/spidey1.png"],
      "Back": ["images/spidey2.png"],
      "Side": ["images/spidey3.png"]
    },
    colors: ["Front", "Back", "Side"],
    sizes: ["M", "L", "XL"]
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

  const targetSrc = prod.defaultImages[state.viewIndex] || prod.defaultImages[0];

  imgEl.onerror = function () {
    this.onerror = null;
    this.src = PLACEHOLDER_IMG;
  };
  imgEl.src = targetSrc;
}

function selectProductColor(productId, colorName, btn) {
  selectCardOption(btn);
  activeProductState[productId].color = colorName;
  const prod = productDetailsDatabase[productId];
  if (prod && prod.colors) {
    const idx = prod.colors.indexOf(colorName);
    if (idx > -1) activeProductState[productId].viewIndex = idx;
  }
  updateProductDisplay(productId);
}

function changeProductView(productId, viewIndex, btn) {
  selectCardOption(btn);
  activeProductState[productId].viewIndex = viewIndex;

  const prod = productDetailsDatabase[productId];
  if (prod && prod.colors && prod.colors[viewIndex]) {
    activeProductState[productId].color = prod.colors[viewIndex];
  }

  const imgEl = document.getElementById(`card-img-${productId}`);
  if (imgEl && prod && prod.defaultImages[viewIndex]) {
    imgEl.onerror = function () {
      this.onerror = null;
      this.src = PLACEHOLDER_IMG;
    };
    imgEl.src = prod.defaultImages[viewIndex];
  }
}

function renderCardColors() {
  Object.keys(productDetailsDatabase).forEach((productId) => {
    const prod = productDetailsDatabase[productId];
    const el = document.getElementById(`colors-${productId}`);
    if (!el) return;

    const group = el.closest(".option-group");
    if (prod.colors && prod.colors.length > 0 && el.dataset.renderCard !== "false") {
      if (group) group.style.display = "block";
      el.innerHTML = prod.colors
        .map(
          (color, idx) =>
            `<button type="button" class="opt-btn ${idx === 0 ? "selected" : ""}" onclick="selectProductColor('${productId}', '${color}', this)">${color}</button>`
        )
        .join("");
    } else if (group) {
      group.style.display = "none";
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
    updateModalImages(prod.defaultImages);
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
    const idx = prod.colors ? prod.colors.indexOf(colorName) : 0;
    if (idx > -1) activeProductState[activeModalProductId].viewIndex = idx;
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
  const selectedSize = card.querySelector(".size-options .opt-btn.selected")?.innerText || "M";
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
    ? card.querySelector(".size-options .opt-btn.selected")?.innerText || "M"
    : "M";

  const message =
    `🛍️ *ORDER - MNZM SHOP*\n\n` +
    `• Product: *${title}*\n` +
    `• View: ${selectedColor}\n` +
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
        <br><small>View: ${item.color} | Size: ${item.size}</small>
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
        `${i + 1}. *${item.title}*\n   - View: ${item.color}\n   - Size: ${item.size}\n   - Qty: ${item.qty}\n   - Price: ₹${item.price * item.qty}`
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
