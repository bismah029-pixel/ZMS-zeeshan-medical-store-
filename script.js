// Simple alert for Buy Now buttons
let cartCount = 0;
let cartItems = [];

document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.price').textContent;
        
        cartItems.push({ name: productName, price: productPrice });
        cartCount++;
        alert(`${productName} added to your cart!`);
        updateCartDisplay();
    });
});

// Cart Modal Functions
function openCart() {
    document.getElementById('cartModal').style.display = 'block';
    updateCartDisplay();
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cartItems.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #7f8c8d;">Your cart is empty</p>';
        cartTotal.style.display = 'none';
    } else {
        let itemsHTML = '<div style="max-height: 300px; overflow-y: auto;">';
        let total = 0;
        
        cartItems.forEach((item, index) => {
            const price = parseFloat(item.price.replace('$', ''));
            total += price;
            itemsHTML += `
                <div style="padding: 10px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${item.name}</strong><br>
                        <span style="color: #27ae60;">${item.price}</span>
                    </div>
                    <button onclick="removeFromCart(${index})" style="background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Remove</button>
                </div>
            `;
        });
        itemsHTML += '</div>';
        
        cartItemsDiv.innerHTML = itemsHTML;
        document.getElementById('totalPrice').textContent = total.toFixed(2);
        cartTotal.style.display = 'block';
    }
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    cartCount = cartItems.length;
    updateCartDisplay();
}

// Login Modal Functions
function openLogin() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

// Contact Modal Functions
function openContact() {
    document.getElementById('contactModal').style.display = 'block';
}

function closeContact() {
    document.getElementById('contactModal').style.display = 'none';
}

// Scroll to Home
function scrollToHome() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const loginModal = document.getElementById('loginModal');
    const contactModal = document.getElementById('contactModal');
    
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
    if (event.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (event.target === contactModal) {
        contactModal.style.display = 'none';
    }
}

// Form submission handlers
document.addEventListener('DOMContentLoaded', function() {
    // Login Form
    const loginForm = document.querySelector('#loginModal form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Login successful! Welcome to QuickShop Medical Store!');
            closeLogin();
            this.reset();
        });
    }
    
    // Contact Form
    const contactForm = document.querySelector('#contactModal form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting us! We will get back to you soon.');
            closeContact();
            this.reset();
        });
    }
});