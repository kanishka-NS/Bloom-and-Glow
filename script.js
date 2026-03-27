
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();  // Update the cart count badge
    initMobileMenu();   // Initialize mobile menu functionality
});


// MOBILE MENU FUNCTIONALITY


function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    
    // Check if mobile toggle button exists on this page
    if (mobileToggle) {
        // Add click event listener
        mobileToggle.addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            if (navLinks) {
                // Toggle the 'active' class to show/hide menu
                navLinks.classList.toggle('active');
            }
        });
    }
}

// ADD ITEM TO CART FUNCTION


function addToCart(name, price, type) {
    // Create an item object
    const item = {
        id: Date.now(),          // Unique ID using timestamp
        name: name,              // Product name
        price: price,            // Product price
        type: type,              // Type: 'flower' or 'candle'
        quantity: 1              // Quantity (always 1 for now)
    };

    // Get existing cart from localStorage (or empty array if none exists)
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if this item already exists in the cart
    const existingItemIndex = cart.findIndex(cartItem =>
        cartItem.name === name && cartItem.type === type
    );

    if (existingItemIndex > -1) {
        // Item exists - increase quantity
        cart[existingItemIndex].quantity += 1;
        alert(`Added another ${name} to cart! 🌸`);
    } else {
        // New item - add to cart
        cart.push(item);
        alert(`${name} added to cart! 🎉`);
    }

    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update the cart count display
    updateCartCount();
}

// UPDATE CART COUNT BADGE


function updateCartCount() {
    // Get cart from localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Find the cart count element
    const cartCountElement = document.getElementById('cartCount');

    if (cartCountElement) {
        let totalItems = 0;
        
        // Count all items in cart
        cart.forEach(item => {
            if (item.type === 'combo') {
                totalItems += 1;  // Combos count as 1 item
            } else {
                totalItems += item.quantity || 1;
            }
        });
        
        // Update the display
        cartCountElement.textContent = totalItems;
    }
}

// GET CART ITEMS

function getCart() {
    // Retrieve cart from localStorage
    return JSON.parse(localStorage.getItem('cart')) || [];
}


// CLEAR ENTIRE CART


function clearCart() {
    // Ask for confirmation before clearing
    if (confirm('Are you sure you want to clear your entire cart?')) {
        localStorage.removeItem('cart');  // Remove cart from localStorage
        updateCartCount();                // Update cart count
        
        // If displayCart function exists, refresh the display
        if (typeof displayCart === 'function') {
            displayCart();
        }
        
        alert('Cart cleared successfully! 🗑️');
    }
}


// CALCULATE CART TOTAL PRICE


function calculateCartTotal() {
    const cart = getCart();
    let total = 0;

    // Loop through each item and add to total
    cart.forEach(item => {
        if (item.type === 'combo') {
            // For combo items, add flower and candle prices
            total += item.flower.price + item.candle.price;
        } else {
            // For regular items, multiply price by quantity
            total += item.price * (item.quantity || 1);
        }
    });

    return total;
}


// FORMAT PRICE (Add Rupee Symbol)


function formatPrice(price) {
    return '₹ ' + price.toFixed(0);
}


// SMOOTH SCROLL TO SECTION

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================================
// VALIDATE EMAIL ADDRESS
// ==================================

function validateEmail(email) {
    // Regular expression to check email format
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// SHOW NOTIFICATION MESSAGE

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Add inline styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}


// ADD CSS ANIMATIONS FOR NOTIFICATIONS


const style = document.createElement('style');
style.textContent = `
    /* Slide in animation */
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

    /* Slide out animation */
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    /* Mobile menu styles */
    @media (max-width: 768px) {
        .nav-links {
            position: fixed;
            top: 60px;
            left: -100%;              /* Hidden off-screen */
            width: 100%;
            background-color: white;
            flex-direction: column;
            padding: 20px;
            box-shadow: 0 5px 10px rgba(0,0,0,0.1);
            transition: left 0.3s ease;
            gap: 15px;
        }

        .nav-links.active {
            left: 0;                  /* Slide into view */
        }

        .nav-links li {
            width: 100%;
        }

        .nav-links a {
            display: block;
            padding: 10px;
        }
    }
`;
document.head.appendChild(style);


// SAVE FOR LATER (Optional Feature)

function saveForLater(itemId) {
    const cart = getCart();
    const item = cart.find(item => item.id === itemId);

    if (item) {
        // Get saved items from localStorage
        let savedItems = JSON.parse(localStorage.getItem('savedItems')) || [];
        savedItems.push(item);
        localStorage.setItem('savedItems', JSON.stringify(savedItems));

        // Remove from cart
        const newCart = cart.filter(item => item.id !== itemId);
        localStorage.setItem('cart', JSON.stringify(newCart));

        updateCartCount();
        showNotification('Item saved for later! 💜');
    }
}


// APPLY DISCOUNT CODE


function applyDiscount(code) {
    // Valid discount codes
    const validCodes = {
        'BLOOM10': 0.10,    // 10% off
        'GLOW15': 0.15,     // 15% off
        'LOVE20': 0.20      // 20% off
    };

    if (validCodes[code.toUpperCase()]) {
        const discount = validCodes[code.toUpperCase()];
        showNotification(`Discount code applied! ${discount * 100}% off! 🎉`);
        return discount;
    } else {
        showNotification('Invalid discount code', 'error');
        return 0;
    }
}


// SEARCH PRODUCTS (Placeholder)


function searchProducts(query) {
    console.log('Searching for:', query);
    showNotification(`Searching for "${query}"...`);
}

// NEWSLETTER SUBSCRIPTION

function subscribeNewsletter(email) {
    if (validateEmail(email)) {
        showNotification('Thank you for subscribing! 💌');
        return true;
    } else {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
}


// USER PREFERENCES (Save/Load)

function saveUserPreference(key, value) {
    localStorage.setItem(`pref_${key}`, JSON.stringify(value));
}

function getUserPreference(key) {
    const pref = localStorage.getItem(`pref_${key}`);
    return pref ? JSON.parse(pref) : null;
}


// PAGE EFFECTS (Fade-in Animation)


function initPageEffects() {
    // Select elements to animate
    const fadeElements = document.querySelectorAll('.feature-card, .product-card');

    // Create intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Element is visible - animate it
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);

                observer.unobserve(entry.target);  // Stop observing
            }
        });
    });

    // Observe each element
    fadeElements.forEach(el => observer.observe(el));
}

// Call initialization function
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPageEffects);
} else {
    initPageEffects();
}

// EXPORT FUNCTIONS (Make globally available)

window.BloomGlow = {
    addToCart,
    updateCartCount,
    getCart,
    clearCart,
    calculateCartTotal,
    formatPrice,
    showNotification,
    saveForLater,
    applyDiscount,
    searchProducts,
    subscribeNewsletter
};
