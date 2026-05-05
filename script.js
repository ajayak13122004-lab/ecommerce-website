// 🔥 PRODUCTS DATA
const products = [
  { name: "Shoes", price: 999 },
  { name: "Watch", price: 1499 },
  { name: "Headphones", price: 1999 }
];


// 🔥 LOAD PRODUCTS
function loadProducts() {

  let container = document.querySelector(".products");
  container.innerHTML = "";

  products.forEach(p => {

    let div = document.createElement("div");
    div.className = "card";
    div.setAttribute("data-name", p.name);

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>

      <button onclick="addToCart('${p.name}', ${p.price})">
        Add to Cart
      </button>

      <button onclick="addToWishlist('${p.name}', ${p.price})">
        ❤️ Wishlist
      </button>
    `;

    container.appendChild(div);
  });
}


// 🔥 FILTER
function filterProduct(category) {

  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    let name = card.getAttribute("data-name");

    if (category === "all" || name === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}


// 🔥 SEARCH
let search = document.getElementById("searchBox");

if (search) {
  search.addEventListener("keyup", function () {

    let value = search.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

      let name = card.getAttribute("data-name").toLowerCase();

      if (name.includes(value)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}


// 🔥 ADD TO CART
function addToCart(name, price) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      name: name,
      price: price,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart ✅");
}


// 🔥 WISHLIST
function addToWishlist(name, price) {

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  wishlist.push({ name, price });

  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  alert("Added to wishlist ❤️");
}


// 🔥 LOAD PRODUCTS CALL
loadProducts();