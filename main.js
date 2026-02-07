// ================= SELECT ELEMENTS =================
const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotalEl = document.querySelector(".cart-total");
const cartValue = document.querySelector(".cart-value");

// ================= STATE =================
let productList = [];
let cart = [];

// ================= CART TOGGLE =================
cartIcon.addEventListener("click", () => {
  cartTab.classList.add("cart-tab-active");
});

closeBtn.addEventListener("click", () => {
  cartTab.classList.remove("cart-tab-active");
});

// ================= LOAD PRODUCTS =================
fetch("products.json") // tumhare folder mein ye file hai
  .then(res => res.json())
  .then(data => {
    productList = data;
    showProducts();
  })
  .catch(err => console.error("Error loading products:", err));

// ================= SHOW PRODUCTS =================
function showProducts() {
  cardList.innerHTML = "";

  productList.forEach(product => {
    const card = document.createElement("div");
    card.className = "order-card";

    card.innerHTML = `
      <div class="card-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <h4>${product.name}</h4>
      <h4 class="price">${product.price}</h4>
      <a href="#" class="btn add-cart" data-id="${product.id}">Add to cart</a>
    `;

    cardList.appendChild(card);
  });

  // Add event listeners for cart buttons
  document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      addToCart(+btn.dataset.id);
    });
  });
}

// ================= ADD TO CART =================
function addToCart(id) {
  const product = productList.find(p => p.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
}

// ================= UPDATE CART =================
function updateCart() {
  cartList.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const price = parseFloat(item.price.replace("$", ""));
    total += price * item.qty;
    count += item.qty;

    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <div class="item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div>
        <h4>${item.name}</h4>
        <h4 class="item-total">$${(price * item.qty).toFixed(2)}</h4>
      </div>
      <div class="flex">
        <a href="#" class="quantity-btn dec" data-id="${item.id}">-</a>
        <h4>${item.qty}</h4>
        <a href="#" class="quantity-btn inc" data-id="${item.id}">+</a>
      </div>
    `;

    cartList.appendChild(div);
  });

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
  cartValue.textContent = count;

  // Quantity buttons
  document.querySelectorAll(".inc").forEach(btn =>
    btn.onclick = e => {
      e.preventDefault();
      changeQty(+btn.dataset.id, 1);
    }
  );

  document.querySelectorAll(".dec").forEach(btn =>
    btn.onclick = e => {
      e.preventDefault();
      changeQty(+btn.dataset.id, -1);
    }
  );
}

// ================= CHANGE QTY =================
function changeQty(id, val) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += val;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCart();
}









