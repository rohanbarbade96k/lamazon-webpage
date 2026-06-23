let products = JSON.parse(localStorage.getItem("products")) || [];

// ---------- ADMIN LOGIN ----------
function adminLogin() {
    let user = document.getElementById("adminUser").value;
    let pass = document.getElementById("adminPass").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("adminLogin").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";

        loadProducts();
    } else {
        alert("Wrong admin login");
    }
}

// ---------- ADD PRODUCT ----------
function addProduct() {
    let name = document.getElementById("pName").value;
    let price = document.getElementById("pPrice").value;
    let image = document.getElementById("pImage").value;

    if (!name || !price || !image) {
        alert("Fill all fields");
        return;
    }

    let product = {
        id: Date.now(),
        name,
        price,
        image
    };

    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));

    loadProducts();
}

// ---------- LOAD PRODUCTS ----------
function loadProducts() {
    let list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach(p => {
        list.innerHTML += `
            <div style="border:1px solid #ccc; padding:10px; margin:10px;">
                <img src="${p.image}" width="100">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="deleteProduct(${p.id})">Delete</button>
            </div>
        `;
    });
}

// ---------- DELETE ----------
function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    localStorage.setItem("products", JSON.stringify(products));
    loadProducts();
}


































