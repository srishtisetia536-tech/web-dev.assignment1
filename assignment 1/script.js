const foods = [
  { name: "Burger", price: 120 },
  { name: "Pizza", price: 250 },
  { name: "Pasta", price: 180 },
  { name: "Fries", price: 90 },
  { name: "Cold Drink", price: 60 },

  { name: "Egg Roll", price: 80 },
  { name: "Spring Roll", price: 100 },
  { name: "Veg Noodles", price: 150 },
  { name: "Chicken Noodles", price: 180 },
  { name: "Wrap Roll", price: 120 },
  { name: "Paneer Roll", price: 140 },

  { name: "Coffee", price: 70 },
  { name: "Cold Coffee", price: 120 },
  { name: "Chocolate Shake", price: 150 },
  { name: "Strawberry Shake", price: 140 },
  { name: "Mango Shake", price: 130 },

  { name: "Sandwich", price: 110 },
  { name: "Grilled Sandwich", price: 140 },
  { name: "Cheese Sandwich", price: 130 },

  { name: "Momos", price: 120 },
  { name: "Fried Momos", price: 140 },
  { name: "Tandoori Momos", price: 160 }
];

let cart = [];

// SHOW MENU
function showMenu(list = foods) {
  let menu = document.getElementById("menu");
  menu.innerHTML = "";

  list.forEach((item, index) => {
    menu.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button class="btn primary" onclick="addToCart(${index})">Add</button>
      </div>
    `;
  });
}

// ADD TO CART
function addToCart(index) {
  cart.push(foods[index]);
  displayCart();
}

// DISPLAY CART
function displayCart() {
  let cartDiv = document.getElementById("cartList");
  let total = 0;

  cartDiv.innerHTML = "";

  if (cart.length === 0) {
    cartDiv.innerHTML = "Cart is empty";
  }

  cart.forEach(item => {
    cartDiv.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
    total += item.price;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
  document.getElementById("count").innerText = cart.length;
}

// SEARCH FUNCTION
document.getElementById("search").addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  let filtered = foods.filter(item =>
    item.name.toLowerCase().includes(value)
  );
  showMenu(filtered);
});

// CLEAR CART
function clearCart() {
  cart = [];
  displayCart();
}

// CHECKOUT
function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("Order placed successfully 🎉");
  cart = [];
  displayCart();
}

// INIT
showMenu();