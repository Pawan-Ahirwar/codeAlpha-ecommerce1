// ==================== 1. PRODUCT & CART LOGIC ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) cartBtn.innerText = `Cart (${cart.length})`;
}

const API_URL = 'https://codeaplpha-backend.onrender.com/api/products/all';
const productsContainer = document.getElementById('products-container');

async function loadProducts() {
    try {
        const response = await fetch('https://codeaplpha-backend.onrender.com/api/products/all');
        const products = await response.json();
        
        if (productsContainer) productsContainer.innerHTML = '';

        products.forEach(product => {
            const productElement = document.createElement('div');
            productElement.classList.add('product-card');

            productElement.innerHTML = `
                <img src="${product.imageUrl || 'https://via.placeholder.com/150'}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">₹${product.price}</p>
                <button class="add-to-cart" onclick="addToCart('${product._id}', '${product.name}', ${product.price})">Add to Cart</button>
            `;
            
            if (productsContainer) productsContainer.appendChild(productElement);
        });

    } catch (error) {
        console.error("Error fetching products:", error);
        if (productsContainer) productsContainer.innerHTML = '<h2>Failed to load products. Backend check karo.</h2>';
    }
}

function addToCart(productId, productName, productPrice) {
    const item = {
        id: productId,
        name: productName,
        price: productPrice,
        quantity: 1
    };

    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${productName} added to cart successfully! 🛒`);
}

// ==================== 2. AUTHENTICATION LOGIC ====================
const authModal = document.getElementById('authModal');
const loginBtn = document.getElementById('loginBtn'); 
const closeModal = document.getElementById('closeModal');
const toggleAuth = document.getElementById('toggleAuth');
const authForm = document.getElementById('authForm');
const modalTitle = document.getElementById('modalTitle');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');       // ADDED
const passwordInput = document.getElementById('passwordInput'); // ADDED
const authSubmitBtn = document.getElementById('authSubmitBtn');

let isLoginMode = true; 

if (loginBtn) {
    loginBtn.onclick = () => authModal.style.display = 'block';
}

if (closeModal) {
    closeModal.onclick = () => authModal.style.display = 'none';
}

if (toggleAuth) {
    toggleAuth.onclick = () => {
        isLoginMode = !isLoginMode;
        if (isLoginMode) {
            modalTitle.innerText = 'Login';
            nameInput.style.display = 'none';
            nameInput.removeAttribute('required');
            authSubmitBtn.innerText = 'Login';
            toggleAuth.innerHTML = `Don't have an account? <span style="color:blue;cursor:pointer;font-weight:bold;">Register here</span>`;
        } else {
            modalTitle.innerText = 'Register';
            nameInput.style.display = 'inline-block';
            nameInput.setAttribute('required', 'true');
            authSubmitBtn.innerText = 'Register';
            toggleAuth.innerHTML = `Already have an account? <span style="color:blue;cursor:pointer;font-weight:bold;">Login here</span>`;
        }
    };
}

if (authForm) {
    authForm.onsubmit = async (e) => {
        e.preventDefault(); 
        
        const url = isLoginMode ? 'https://codeaplpha-backend.onrender.com/api/auth/login' : 'https://codeaplpha-backend.onrender.com/api/auth/register';
        const bodyData = isLoginMode 
            ? { email: emailInput.value, password: passwordInput.value }
            : { name: nameInput.value, email: emailInput.value, password: passwordInput.value };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(bodyData)
            });

            const data = await response.json();

            if (response.ok) {
                alert(isLoginMode ? "Login Successful!" : "Registration Successful! Please login.");
                if (isLoginMode) {
                    localStorage.setItem('userName', data.user.name); 
                    if (loginBtn) loginBtn.innerText = `Hi, ${data.user.name}`;
                    authModal.style.display = 'none';
                    setupLogout();
                } else {
                    toggleAuth.click(); 
                }
            } else {
                alert(data.message || "Something went wrong!");
            }
        } catch (error) {
            console.error("Auth Error:", error);
            alert("Server error! Backend check karo.");
        }
    };
}

// ==================== 3. STATE MANAGEMENT (PERSIST LOGIN) ====================

function checkLoginState() {
    const savedName = localStorage.getItem('userName');
    if (savedName && loginBtn) {
        loginBtn.innerText = `Hi, ${savedName}`;
        setupLogout(); 
    } else if (loginBtn) {
        loginBtn.onclick = () => authModal.style.display = 'block';
    }
}

function setupLogout() {
    if (loginBtn) {
        loginBtn.onclick = () => {
            if (confirm("Are you sure you want to logout?")) {
                localStorage.removeItem('userName');
                document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                window.location.reload(); 
            }
        };
    }
}

// Page load hone par sab ek saath run hoga
window.onload = () => {
    loadProducts();
    updateCartCount();
    checkLoginState();
};
