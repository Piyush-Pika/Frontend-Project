// Static array of car objects
const cars = [
    {
        id: 1,
        name: "Maruti Swift",
        price: 1500,
        originalPrice: 2000,
        description: "Fuel-efficient hatchback ideal for daily city commutes and short trips.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw7QFW0wFweg9Fi0ChRRVwj-8jDJYJbIgvzjEdBj2slg&s=10",
        discount: "25% OFF",
        category: "Hatchback",
        rating: 4.5,
        inStock: true
    },
    {
        id: 2,
        name: "Hyundai Creta",
        price: 2800,
        originalPrice: 3500,
        description: "Comfortable 5-seater SUV with spacious cabin and smooth highway ride.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY_-NG1Qneo_R6ZIdboDf2rHIWphYko7pW-ZPqnywYYw&s=10",
        discount: "20% OFF",
        category: "SUV",
        rating: 4.4,
        inStock: true
    },
    {
        id: 3,
        name: "Honda City",
        price: 2200,
        originalPrice: 2750,
        description: "Reliable sedan with large boot space and comfortable rear seating.",
        image: "https://etimg.etb2bimg.com/photo/62208037.cms?mod=3434484",
        discount: "20% OFF",
        category: "Sedan",
        rating: 4.6,
        inStock: true
    },
    {
        id: 4,
        name: "Mahindra Thar",
        price: 4000,
        originalPrice: 5000,
        description: "Rugged 4x4 SUV built for weekend road trips and rough terrain.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxtJAvNh_l7pyBt57-G35CPLA2spCxkzRZO6unPPGhNA&s=10",
        discount: "20% OFF",
        category: "SUV",
        rating: 4.7,
        inStock: true
    },
    {
        id: 5,
        name: "Toyota Innova",
        price: 3500,
        originalPrice: 4200,
        description: "Spacious 7-seater MPV suitable for family vacations and group travel.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXzs_dkg5BR6mLCxk7_i5huFF_oMHuUaSL_BxH2jOY9Q&s=10",
        discount: "17% OFF",
        category: "MPV",
        rating: 4.5,
        inStock: false
    },
    {
        id: 6,
        name: "Tata Nexon",
        price: 2400,
        originalPrice: 3000,
        description: "Compact 5-star safety rated SUV with modern features and good mileage.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt_qyy5FdXSYZoLXxDj3cf42ZDuartywtSwiFZLB79UQ&s=10",
        discount: "20% OFF",
        category: "SUV",
        rating: 4.3,
        inStock: true
    }
];

let cart = [];
let currentCategory = "All";
let searchQuery = "";

// Load saved customer records from browser localStorage
let customerRecords = JSON.parse(localStorage.getItem("customerRecords")) || [];

// DOM Elements
const carGrid = document.getElementById("car-grid");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const cartItemsDiv = document.getElementById("cart-items");
const cartBadge = document.getElementById("cart-badge");
const totalItemsSpan = document.getElementById("total-items");
const grandTotalSpan = document.getElementById("grand-total");
const cartSidebar = document.getElementById("cart-sidebar");

const bookingForm = document.getElementById("booking-form");
const recordsDrawer = document.getElementById("records-drawer");
const drawerOverlay = document.getElementById("drawer-overlay");
const recordsList = document.getElementById("records-list");
const recordsBadge = document.getElementById("records-badge");

// Render Car Cards (with category + search filtering)
function renderCars() {
    carGrid.innerHTML = "";

    const filteredCars = cars.filter(function(car) {
        const matchesCategory = currentCategory === "All" || car.category === currentCategory;
        const matchesSearch =
            car.name.toLowerCase().includes(searchQuery) ||
            car.category.toLowerCase().includes(searchQuery) ||
            car.description.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filteredCars.length === 0) {
        carGrid.innerHTML = '<div class="no-results">No cars found matching your search.</div>';
        return;
    }

    filteredCars.forEach(function(car) {
        const card = document.createElement("div");
        card.className = car.inStock ? "car-card" : "car-card unavailable";

        card.innerHTML = `
            <div class="image-box">
                <img src="${car.image}" alt="${car.name}">
                ${!car.inStock ? '<span class="out-of-stock-badge">OUT OF STOCK</span>' : ''}
            </div>
            <div class="card-body">
                <div class="card-title-row">
                    <h3>${car.name}</h3>
                    <div class="rating"><span>★</span> ${car.rating}</div>
                </div>
                <p class="card-desc">${car.description}</p>
                <div class="price-row">
                    <div>
                        <span class="current-price">₹${car.price.toLocaleString("en-IN")}</span>
                        <span class="original-price">₹${car.originalPrice.toLocaleString("en-IN")}</span>
                    </div>
                    <span class="discount-badge">${car.discount}</span>
                </div>
                <button class="add-btn" onclick="addToCart(${car.id})" ${!car.inStock ? "disabled" : ""}>
                    ${car.inStock ? "Add to Cart" : "Out of Stock"}
                </button>
            </div>
        `;

        carGrid.appendChild(card);
    });
}

// Category Filter Function
function filterCategory(category, clickedButton) {
    currentCategory = category;

    document.querySelectorAll(".cat-btn").forEach(function(btn) {
        btn.classList.remove("active");
    });
    clickedButton.classList.add("active");

    renderCars();
}

// Live Search Events
searchInput.addEventListener("input", function() {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderCars();
});

searchBtn.addEventListener("click", function() {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderCars();
    document.getElementById("fleet-section").scrollIntoView({ behavior: "smooth" });
});

// Cart Functions
function addToCart(carId) {
    const car = cars.find(c => c.id === carId);
    const existingItem = cart.find(item => item.id === carId);

    if (existingItem) {
        existingItem.days += 1;
    } else {
        cart.push({ ...car, days: 1 });
    }

    cartSidebar.classList.remove("hidden");
    renderCart();
}

function changeDays(carId, amount) {
    const item = cart.find(c => c.id === carId);
    if (!item) return;

    item.days += amount;

    if (item.days <= 0) {
        removeFromCart(carId);
    } else {
        renderCart();
    }
}

function removeFromCart(carId) {
    cart = cart.filter(item => item.id !== carId);
    renderCart();
}

function renderCart() {
    cartItemsDiv.innerHTML = "";

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        cartBadge.textContent = "0";
        totalItemsSpan.textContent = "0";
        grandTotalSpan.textContent = "0";
        return;
    }

    let totalDays = 0;
    let grandTotal = 0;

    cart.forEach(function(item) {
        const subtotal = item.price * item.days;
        totalDays += item.days;
        grandTotal += subtotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div>₹${item.price.toLocaleString("en-IN")} / day</div>
                <div class="qty-controls">
                    <span>Days:</span>
                    <button onclick="changeDays(${item.id}, -1)">-</button>
                    <span>${item.days}</span>
                    <button onclick="changeDays(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑</button>
                </div>
                <div class="subtotal-row">
                    <span>Subtotal:</span>
                    <strong>₹${subtotal.toLocaleString("en-IN")}</strong>
                </div>
            </div>
        `;
        cartItemsDiv.appendChild(cartItem);
    });

    cartBadge.textContent = totalDays;
    totalItemsSpan.textContent = totalDays;
    grandTotalSpan.textContent = grandTotal.toLocaleString("en-IN");
}

function toggleCart() {
    cartSidebar.classList.toggle("hidden");
}

// Single Submit Button: Validates cart + saves customer record + clears cart
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty! Please add at least one car first.");
        return;
    }

    const name = document.getElementById("cust-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const address = document.getElementById("cust-address").value.trim();

    const bookedCars = cart.map(item => `${item.name} (${item.days} day${item.days > 1 ? "s" : ""})`).join(", ");
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.days), 0);

    const newRecord = {
        name: name,
        phone: phone,
        address: address,
        cars: bookedCars,
        total: totalAmount.toLocaleString("en-IN"),
        time: new Date().toLocaleString()
    };

    customerRecords.unshift(newRecord);
    localStorage.setItem("customerRecords", JSON.stringify(customerRecords));

    cart = [];
    renderCart();
    bookingForm.reset();

    renderRecords();
    alert("Booking confirmed! Total: ₹" + newRecord.total);
    openRecords();
});

// Render Saved Customer Records in Slide Panel
function renderRecords() {
    recordsBadge.textContent = customerRecords.length;
    recordsList.innerHTML = "";

    if (customerRecords.length === 0) {
        recordsList.innerHTML = '<p class="empty-msg">No customer details submitted yet.</p>';
        return;
    }

    customerRecords.forEach(function(record, index) {
        const card = document.createElement("div");
        card.className = "record-card";
        card.innerHTML = `
            <p><strong>Name:</strong> ${record.name}</p>
            <p><strong>Phone:</strong> ${record.phone}</p>
            <p><strong>Address:</strong> ${record.address}</p>
            <p><strong>Booked Cars:</strong> ${record.cars}</p>
            <p><strong>Total Paid:</strong> ₹${record.total}</p>
            <p class="record-time">Booked on: ${record.time}</p>
            <button class="delete-record-btn" onclick="deleteRecord(${index})">Delete</button>
        `;
        recordsList.appendChild(card);
    });
}

function deleteRecord(index) {
    customerRecords.splice(index, 1);
    localStorage.setItem("customerRecords", JSON.stringify(customerRecords));
    renderRecords();
}

function openRecords() {
    recordsDrawer.classList.add("open");
    drawerOverlay.classList.add("show");
}

function closeRecords() {
    recordsDrawer.classList.remove("open");
    drawerOverlay.classList.remove("show");
}

// Run on page load
renderCars();
renderRecords();