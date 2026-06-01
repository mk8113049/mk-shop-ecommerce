// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const productGrid = document.getElementById('featuredProducts');
const categoriesGrid = document.getElementById('categoriesGrid');
const cartCount = document.querySelector('.cart-count');

// Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Toggle Mobile Menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Load Featured Products
function loadFeaturedProducts() {
    if (!productGrid) return;
    
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${'⭐'.repeat(Math.floor(product.rating))} (${product.reviews} reviews)
                </div>
                <div class="product-price">
                    <span class="current">₹${product.price}</span>
                    <span class="original">₹${product.originalPrice}</span>
                    <span class="product-discount">${product.discount}% OFF</span>
                </div>
                <button class="product-button" onclick="addToCart(${product.id}, event)">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Load Categories
function loadCategories() {
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" onclick="filterByCategory('${category.name}')">
            <div class="category-icon">${category.icon}</div>
            <div class="category-name">${category.name}</div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(productId, event) {
    event.stopPropagation();
    
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Product added to cart!');
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #7C3AED, #EC4899);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

// View Product
function viewProduct(productId) {
    localStorage.setItem('selectedProduct', productId);
    window.location.href = 'pages/product-detail.html';
}

// Filter by Category
function filterByCategory(categoryName) {
    localStorage.setItem('selectedCategory', categoryName);
    window.location.href = 'pages/products.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    loadCategories();
    updateCartCount();
});

// Add global style for animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);