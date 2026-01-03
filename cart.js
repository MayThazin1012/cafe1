let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  const existingItem = cart.find((item) => item.name === name);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function changeQty(index, amount) {
  cart[index].qty += amount;

  if (cart[index].qty <= 0) {
    removeItem(index);
    return;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function displayCart() {
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - $${item.price} x ${item.qty}
      <button onclick="changeQty(${index}, -1)">−</button>
      <button onclick="changeQty(${index}, 1)">+</button>
      <button onclick="removeItem(${index})">Cancel</button>
    `;

    cartItems.appendChild(li);
    total += item.price * item.qty;
  });

  totalPrice.textContent = total.toFixed(2);
}

displayCart();
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  alert("Thank you for your order!");
  cart = [];
  localStorage.removeItem("cart");
  displayCart();
}
