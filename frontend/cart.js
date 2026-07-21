const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalElement = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkoutBtn');


let cart = JSON.parse(localStorage.getItem('cart')) || [];
let totalAmount = 0;


function displayCart() {
    cartItemsContainer.innerHTML = '';
    totalAmount = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }

    cart.forEach((item, index) => {
        totalAmount += item.price * item.quantity;

        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>Quantity: ${item.quantity}</p>
            </div>
            <div>
                <p style="font-weight: bold;">₹${item.price}</p>
                <button onclick="removeItem(${index})" style="background:red;color:white;border:none;padding:5px;cursor:pointer;">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalElement.innerText = totalAmount;
}


function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// Order Place karne ka logic
checkoutBtn.onclick = async () => {
    if (cart.length === 0) {
        alert("Cart is empty! Pehle kuch add karo.");
        return;
    }

   
    const orderItems = cart.map(item => ({
        product: item.id,
        quantity: item.quantity
    }));

    try {
        const response = await fetch('https://codeaplpha-backend.onrender.com/api/orders/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ orderItems, totalAmount })
});

        const data = await response.json();

        if (response.ok) {
            alert(" Order Placed Successfully!");
            localStorage.removeItem('cart');
            window.location.href = 'index.html';
        } else {
            
            alert(data.message || "Order failed! Please make sure you are logged in.");
        }
    } catch (error) {
        console.error("Checkout Error:", error);
        alert("Server error! Backend check karo.");
    }
};


window.onload = displayCart;