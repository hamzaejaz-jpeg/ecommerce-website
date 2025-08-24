// --- CART HELPERS --- //
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// --- ADD TO CART --- //
function addToCart(name, price, image) {
  let cart = getCart();
  let existingProduct = cart.find(item => item.name === name);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }

  saveCart(cart);
  alert(`${name} added to cart!`);
}

// --- DISPLAY CART --- //
function displayCart() {
  let cart = getCart();
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (!cartItemsDiv || !cartTotal) return;

  cartItemsDiv.innerHTML = "";
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.textContent = "Total: $0.00";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    let itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");

    itemDiv.innerHTML = `
      <div class="cart-item-info">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div>
          <p><strong>${item.name}</strong></p>
          <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
        </div>
      </div>
      <div class="cart-actions">
        <button class="decrease">-</button>
        <button class="increase">+</button>
        <button class="remove">Remove</button>
      </div>
    `;

    // Quantity controls
    itemDiv.querySelector(".decrease").addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        cart.splice(index, 1);
      }
      saveCart(cart);
      displayCart();
    });

    itemDiv.querySelector(".increase").addEventListener("click", () => {
      item.quantity += 1;
      saveCart(cart);
      displayCart();
    });

    itemDiv.querySelector(".remove").addEventListener("click", () => {
      cart.splice(index, 1);
      saveCart(cart);
      displayCart();
    });

    cartItemsDiv.appendChild(itemDiv);
    total += item.price * item.quantity;
  });

  cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// --- DISPLAY CHECKOUT --- //
function displayCheckout() {
  let cart = getCart();
  const summaryDiv = document.getElementById("checkout-summary");
  const totalDiv = document.getElementById("checkout-total");

  if (!summaryDiv || !totalDiv) return;

  summaryDiv.innerHTML = "";
  if (cart.length === 0) {
    summaryDiv.innerHTML = "<p>Your cart is empty.</p>";
    totalDiv.textContent = "Total: $0.00";
    return;
  }

  let total = 0;
  cart.forEach(item => {
    let div = document.createElement("div");
    div.classList.add("checkout-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" width="60">
      <p>${item.name} - $${item.price.toFixed(2)} x ${item.quantity}</p>
      <p><strong>$${(item.price * item.quantity).toFixed(2)}</strong></p>
    `;
    summaryDiv.appendChild(div);
    total += item.price * item.quantity;
  });

  totalDiv.textContent = `Total: $${total.toFixed(2)}`;
}

// --- DISPLAY PRODUCT PAGE --- //
function displayProductPage() {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));
  if (!product) {
    document.querySelector(".product-page").innerHTML =
      "<p>No product selected. Please go back to <a href='shop.html'>Shop</a>.</p>";
    return;
  }

  // Populate product details
  document.getElementById("productImage").src = product.image;
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productPrice").textContent = product.price.toFixed(2);
  document.getElementById("productDescription").textContent =
    product.description || "No description available.";

  // Add to cart button
  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(product.name, product.price, product.image);
  });
}

// --- DOM READY --- //
document.addEventListener("DOMContentLoaded", () => {
  // Add to cart buttons (shop.html)
  document.querySelectorAll("button").forEach(button => {
    if (button.textContent.includes("Add to Cart")) {
      button.addEventListener("click", () => {
        const product = button.closest(".product, .product-item");
        const name = product.querySelector("h3").textContent;
        const priceText = product.querySelector("p").textContent.replace("$", "");
        const price = parseFloat(priceText);
        const image = product.querySelector("img")?.src || "";

        addToCart(name, price, image);
      });
    }

    // View product buttons (shop.html)
    if (button.textContent.includes("View Product")) {
      button.addEventListener("click", () => {
        const product = button.closest(".product, .product-item");
        const name = product.querySelector("h3").textContent;
        const priceText = product.querySelector("p").textContent.replace("$", "");
        const price = parseFloat(priceText);
        const image = product.querySelector("img")?.src || "";
        const description = product.querySelector(".description")?.textContent || "Great product!";

        // Save to localStorage
        localStorage.setItem(
          "selectedProduct",
          JSON.stringify({ name, price, image, description })
        );

        // Redirect
        window.location.href = "product.html";
      });
    }
  });

  // If cart.html
  if (document.getElementById("cart-items")) {
    displayCart();
  }

  // If checkout.html
  if (document.getElementById("checkout-summary")) {
    displayCheckout();

    const form = document.getElementById("checkout-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        alert("🎉 Order placed successfully!");
        localStorage.removeItem("cart");
        window.location.href = "index.html";
      });
    }
  }

  // If product.html
  if (document.querySelector(".product-page")) {
    displayProductPage();
  }

  // Checkout button on cart
  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      window.location.href = "checkout.html";
    });
  }
});
