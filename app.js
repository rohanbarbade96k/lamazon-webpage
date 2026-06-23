// ==========================
// LAMAZON APP.JS (FIXED VERSION)
// ==========================

// ---------- USERS ----------
let users = JSON.parse(localStorage.getItem("users")) || [];

// Default admin user
if (!users.find(u => u.username === "admin")) {
    users.push({ username: "admin", password: "1234" });
    localStorage.setItem("users", JSON.stringify(users));
}

// ---------- REGISTER ----------
function register() {
    let username = document.getElementById("regUser")?.value;
    let password = document.getElementById("regPass")?.value;

    if (!username || !password) {
        alert("Fill all fields");
        return;
    }

    let exists = users.find(u => u.username === username);

    if (exists) {
        alert("User already exists");
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered successfully");
}

// ---------- LOGIN ----------
function login() {
    let username = document.getElementById("loginUser")?.value;
    let password = document.getElementById("loginPass")?.value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        alert("Invalid login");
        return;
    }

    localStorage.setItem("loggedInUser", username);

    alert("Login successful");
    showUser();
}

// ---------- LOGOUT ----------
function logout() {
    localStorage.removeItem("loggedInUser");
    alert("Logged out");
    showUser();
}

// ---------- SHOW USER ----------
function showUser() {
    let user = localStorage.getItem("loggedInUser");
    let box = document.getElementById("userBox");

    if (!box) return;

    box.innerText = user ? "👤 " + user : "Guest";
}

showUser();

// ---------- CART ----------
function addToCart(productName) {
    let user = localStorage.getItem("loggedInUser");

    if (!user) {
        alert("⚠ Please login first!");
        return;
    }

    alert(productName + " added to cart for " + user);
}

// ---------- DARK MODE ----------
const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        localStorage.setItem(
            "theme",
            document.body.classList.contains("dark-mode") ? "dark" : "light"
        );
    });
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// ---------- SLIDER ----------
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(index) {
    if (slides.length === 0) return;

    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
}

if (slides.length > 0) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 3000);
}

// ---------- SEARCH ----------
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let filter = this.value.toLowerCase();

        document.querySelectorAll(".product-card").forEach(product => {
            let name = product.querySelector("h3")?.innerText.toLowerCase();

            product.style.display =
                name && name.includes(filter) ? "block" : "none";
        });
    });
}

// ---------- WISHLIST ----------
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function updateWishlistCount() {
    let el = document.getElementById("wishlistCount");
    if (el) el.innerText = wishlist.length;
}

updateWishlistCount();

function addToWishlist(product) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();

    alert(product + " added to wishlist ❤️");
}
function loadProducts() {
    let container = document.getElementById("productContainer");

    if (!container) return;

    let products = JSON.parse(localStorage.getItem("products")) || [];

    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" width="200">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="addToCart('${product.name}')">
                    Add To Cart
                </button>

                <button onclick="addToWishlist('${product.name}')">
                    ❤️ Wishlist
                </button>
            </div>
        `;
    });
}

loadProducts();