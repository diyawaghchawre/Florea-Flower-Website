/* =========================================
   FLOREA WEBSITE JAVASCRIPT
========================================= */


/* -----------------------------------------
   DARK MODE
----------------------------------------- */

function toggleTheme() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("floreaTheme", isDark ? "dark" : "light");

    const buttons = document.querySelectorAll(".theme-btn");

    buttons.forEach(btn => {
        btn.textContent = isDark ? "☀" : "☾";
    });
}


function loadTheme() {

    const theme = localStorage.getItem("floreaTheme");

    if (theme === "dark") {
        document.body.classList.add("dark");

        document.querySelectorAll(".theme-btn").forEach(btn => {
            btn.textContent = "☀";
        });
    }
}

loadTheme();


/* -----------------------------------------
   SEARCH
----------------------------------------- */

function openSearch() {

    const overlay = document.getElementById("searchOverlay");

    if (overlay) {
        overlay.classList.add("show");

        setTimeout(() => {
            const input = document.getElementById("searchInput");
            if (input) input.focus();
        }, 200);
    }
}


function closeSearch() {

    const overlay = document.getElementById("searchOverlay");

    if (overlay) {
        overlay.classList.remove("show");
    }
}


document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {
        closeSearch();
    }

});


/* -----------------------------------------
   PRODUCT DATA
----------------------------------------- */

const products = [

    {
        id: 1,
        name: "Blushing Pink",
        price: 1299,
        category: "bouquet",
        color: "pink",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=90",
        description: "A romantic arrangement of soft pink roses, delicate seasonal blooms and fresh greenery. Perfect for birthdays, love and sweet surprises."
    },

    {
        id: 2,
        name: "Lily Love",
        price: 1499,
        category: "arrangement",
        color: "white",
        image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=700&q=90",
        description: "Elegant lilies paired with blush flowers and lush greens, arranged to make every room feel a little more special."
    },

    {
        id: 3,
        name: "Sunshine Bliss",
        price: 1199,
        category: "bouquet",
        color: "yellow",
        image: "https://images.unsplash.com/photo-1559563362-c667ba5f5480?auto=format&fit=crop&w=700&q=90",
        description: "Bright yellow blooms that bring instant sunshine. A cheerful gift for celebrations and just-because moments."
    },

    {
        id: 4,
        name: "Timeless Romance",
        price: 1599,
        category: "bouquet",
        color: "red",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=700&q=90",
        description: "Deep red roses wrapped in elegant black paper. A classic expression of love and romance."
    },

    {
        id: 5,
        name: "Peachy Dream",
        price: 1299,
        category: "arrangement",
        color: "pink",
        image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=700&q=90",
        description: "Peach roses, creamy flowers and fresh greenery come together in this warm and elegant arrangement."
    },

    {
        id: 6,
        name: "Lavender Haze",
        price: 1299,
        category: "arrangement",
        color: "purple",
        image: "https://images.unsplash.com/photo-1495231916356-a86217efff12?auto=format&fit=crop&w=700&q=90",
        description: "A dreamy purple arrangement with lavender tones and soft white flowers."
    },

    {
        id: 7,
        name: "Garden Morning",
        price: 999,
        category: "plants",
        color: "green",
        image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=700&q=90",
        description: "A fresh garden-inspired floral arrangement that brings the feeling of a peaceful morning indoors."
    },

    {
        id: 8,
        name: "Forever Love Combo",
        price: 1999,
        category: "combo",
        color: "red",
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=90",
        description: "A premium gift combo featuring romantic blooms and thoughtful extras for unforgettable moments."
    }

];


/* -----------------------------------------
   CART
----------------------------------------- */

let cart = JSON.parse(localStorage.getItem("floreaCart")) || [];


function saveCart() {

    localStorage.setItem("floreaCart", JSON.stringify(cart));

    updateCartCount();
}


function updateCartCount() {

    const count = cart.reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll("#cartCount").forEach(el => {
        el.textContent = count;
    });
}


updateCartCount();


function addToCart(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();

    showToast(`${product.name} added to cart ♡`);
}


function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

    renderCart();
}


function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();

    renderCart();
}


/* -----------------------------------------
   SHOP PAGE
----------------------------------------- */

let currentProducts = [...products];


function renderProducts(data = currentProducts) {

    const grid = document.getElementById("productGrid");

    if (!grid) return;

    grid.innerHTML = "";

    data.forEach(product => {

        grid.innerHTML += `

            <div class="product-card">

                <a href="product.html?id=${product.id}">

                    <div class="product-image">

                        <img src="${product.image}" alt="${product.name}">

                        <button class="wishlist"
                            onclick="event.preventDefault(); showToast('Added to wishlist ♡')">
                            ♡
                        </button>

                    </div>

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <p>₹${product.price.toLocaleString("en-IN")}</p>

                    </div>

                </a>

                <button
                    class="add-cart"
                    onclick="event.stopPropagation(); addToCart(${product.id})">
                    ♧
                </button>

            </div>

        `;
    });


    const counter = document.getElementById("productCounter");

    if (counter) {
        counter.textContent =
            `Showing 1–${data.length} of ${data.length} products`;
    }
}


if (document.getElementById("productGrid")) {
    renderProducts();
}


function filterProducts(category, button) {

    document.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    if (category === "all") {
        currentProducts = [...products];
    } else {
        currentProducts =
            products.filter(product => product.category === category);
    }

    renderProducts(currentProducts);
}


function filterColor(color) {

    currentProducts =
        products.filter(product => product.color === color);

    renderProducts(currentProducts);
}


function updatePrice(value) {

    const max = document.getElementById("maxPrice");

    if (max) {
        max.textContent =
            value >= 5000 ? "₹5000+" : `₹${value}`;
    }

    currentProducts =
        products.filter(product => product.price <= Number(value));

    renderProducts(currentProducts);
}


function sortProducts() {

    const select = document.getElementById("sortSelect");

    if (!select) return;

    let data = [...currentProducts];

    if (select.value === "low") {
        data.sort((a,b) => a.price - b.price);
    }

    if (select.value === "high") {
        data.sort((a,b) => b.price - a.price);
    }

    renderProducts(data);
}


/* -----------------------------------------
   PRODUCT DETAIL
----------------------------------------- */

function loadProductDetails() {

    const container =
        document.getElementById("productDetails");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);

    const id = Number(params.get("id")) || 1;

    const product =
        products.find(p => p.id === id) || products[0];

    container.innerHTML = `

        <section class="product-detail">

            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-detail-info">

                <span>HANDPICKED WITH LOVE</span>

                <h1>${product.name}</h1>

                <div class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </div>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="quantity">

                    <button onclick="detailQuantity(-1)">−</button>

                    <span id="detailQty">1</span>

                    <button onclick="detailQuantity(1)">+</button>

                </div>

                <button
                    class="btn primary"
                    onclick="addProductFromDetail(${product.id})">
                    Add to Cart →
                </button>

            </div>

        </section>

    `;
}


let detailQty = 1;


function detailQuantity(amount) {

    detailQty += amount;

    if (detailQty < 1) detailQty = 1;

    const element = document.getElementById("detailQty");

    if (element) {
        element.textContent = detailQty;
    }
}


function addProductFromDetail(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += detailQty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: detailQty
        });
    }

    saveCart();

    showToast(`${product.name} added to cart ♡`);
}


loadProductDetails();


/* -----------------------------------------
   CART PAGE
----------------------------------------- */

function renderCart() {

    const container =
        document.getElementById("cartItems");

    if (!container) return;

    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                <h2>Your cart is blooming empty.</h2>

                <p>
                    Let's find something beautiful for you.
                </p>

                <a href="shop.html" class="btn primary">
                    Explore Flowers →
                </a>

            </div>

        `;

        updateSummary();

        return;
    }


    container.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div>

                <h3>${item.name}</h3>

                <p>Fresh handcrafted arrangement</p>

                <div class="cart-qty">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

                <button
                    class="remove-item"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>

            <div class="cart-price">
                ₹${(item.price * item.quantity).toLocaleString("en-IN")}
            </div>

        </div>

    `).join("");


    updateSummary();
}


function updateSummary() {

    const subtotal =
        cart.reduce((sum, item) =>
            sum + item.price * item.quantity, 0);

    const delivery =
        subtotal === 0 ? 0 : subtotal >= 999 ? 0 : 99;

    const total = subtotal + delivery;

    const subtotalEl =
        document.getElementById("cartSubtotal");

    const deliveryEl =
        document.getElementById("delivery");

    const totalEl =
        document.getElementById("cartTotal");

    if (subtotalEl)
        subtotalEl.textContent =
            `₹${subtotal.toLocaleString("en-IN")}`;

    if (deliveryEl)
        deliveryEl.textContent =
            delivery === 0 ? "FREE" : `₹${delivery}`;

    if (totalEl)
        totalEl.textContent =
            `₹${total.toLocaleString("en-IN")}`;
}


if (document.getElementById("cartItems")) {
    renderCart();
}


function checkout() {

    if (cart.length === 0) {
        showToast("Your cart is empty ♡");
        return;
    }

    alert(
        "Thank you for choosing Florea ♡\n\n" +
        "Checkout demo successful!"
    );
}


/* -----------------------------------------
   LOGIN
----------------------------------------- */

let signupMode = false;


function toggleAuth() {

    signupMode = !signupMode;

    const title =
        document.getElementById("authTitle");

    const subtitle =
        document.getElementById("authSubtitle");

    const nameField =
        document.getElementById("nameField");

    const button =
        document.querySelector("#authForm .btn");

    const switchText =
        document.getElementById("switchText");

    const switchBtn =
        document.getElementById("switchBtn");


    if (signupMode) {

        title.textContent = "Create Account";

        subtitle.textContent =
            "Join our little world of beautiful blooms.";

        nameField.classList.remove("hidden");

        button.textContent = "Create Account →";

        switchText.textContent =
            "Already have an account?";

        switchBtn.textContent = "Login";

    } else {

        title.textContent = "Welcome Back";

        subtitle.textContent =
            "Login to manage your orders and wishlist.";

        nameField.classList.add("hidden");

        button.textContent = "Login →";

        switchText.textContent =
            "New to Florea?";

        switchBtn.textContent = "Create Account";
    }
}


function loginUser(event) {

    event.preventDefault();

    if (signupMode) {
        showToast("Your Florea account has been created ♡");
    } else {
        showToast("Welcome back to Florea ♡");
    }
}


/* -----------------------------------------
   CONTACT
----------------------------------------- */

function sendMessage(event) {

    event.preventDefault();

    event.target.reset();

    showToast("Message sent successfully ♡");
}


/* -----------------------------------------
   NEWSLETTER
----------------------------------------- */

function subscribe(event) {

    event.preventDefault();

    event.target.reset();

    showToast("You're on the Florea list ♡");
}


/* -----------------------------------------
   TOAST
----------------------------------------- */

function showToast(message) {

    const existing =
        document.querySelector(".florea-toast");

    if (existing) {
        existing.remove();
    }

    const toast =
        document.createElement("div");

    toast.className = "florea-toast";

    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("hide");
    }, 2200);

    setTimeout(() => {
        toast.remove();
    }, 2700);
}


/* -----------------------------------------
   URL CATEGORY SUPPORT
----------------------------------------- */

const shopParams =
    new URLSearchParams(window.location.search);

const requestedCategory =
    shopParams.get("category");

if (
    document.getElementById("productGrid") &&
    requestedCategory
) {

    const categoryMap = {

        birthday: "bouquet",

        anniversary: "arrangement",

        congratulations: "arrangement",

        getwell: "plants",

        justbecause: "bouquet"

    };

    const mapped =
        categoryMap[requestedCategory];

    if (mapped) {

        currentProducts =
            products.filter(
                product => product.category === mapped
            );

        renderProducts(currentProducts);
    }
}