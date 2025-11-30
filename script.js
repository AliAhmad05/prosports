// Shared products database + cart handling

const products = {
    fitness: [
        { id: 1, name: 'Professional Dumbbells Set', price: 8999, icon: '🏋️', description: 'Adjustable weight set for strength training' },
        { id: 2, name: 'Premium Yoga Mat', price: 3499, icon: '🧘', description: 'Non-slip eco-friendly yoga mat' },
        { id: 3, name: 'Resistance Bands Kit', price: 2499, icon: '💪', description: 'Set of 5 resistance levels' },
        { id: 4, name: 'Kettlebell Set', price: 7999, icon: '⚖️', description: 'Cast iron kettlebells 10-30 lbs' },
        { id: 5, name: 'Exercise Ball', price: 2999, icon: '⚪', description: 'Anti-burst stability ball 65cm' },
        { id: 6, name: 'Pull-Up Bar', price: 4999, icon: '🚪', description: 'Doorway mounted pull-up bar' },
        { id: 7, name: 'Ab Roller Wheel', price: 1999, icon: '🎡', description: 'Core strengthening ab wheel' },
        { id: 8, name: 'Jump Rope', price: 1499, icon: '➰', description: 'Adjustable speed jump rope' }
    ],

    team: [
        { id: 9, name: 'Professional Football', price: 4999, icon: '⚽', description: 'FIFA approved match ball' },
        { id: 10, name: 'Basketball Pro', price: 5499, icon: '🏀', description: 'Official size indoor/outdoor ball' },
        { id: 11, name: 'Volleyball Championship', price: 3999, icon: '🏐', description: 'Competition grade volleyball' },
        { id: 12, name: 'Tennis Racket', price: 12999, icon: '🎾', description: 'Professional carbon fiber racket' },
        { id: 13, name: 'Badminton Set', price: 6999, icon: '🏸', description: 'Complete racket and shuttlecock set' },
        { id: 14, name: 'Baseball Glove', price: 8999, icon: '🥎', description: 'Genuine leather fielding glove' },
        { id: 15, name: 'Cricket Bat', price: 14999, icon: '🏏', description: 'English willow cricket bat' },
        { id: 16, name: 'Hockey Stick', price: 9999, icon: '🏑', description: 'Composite field hockey stick' }
    ],

    outdoor: [
        { id: 17, name: 'Running Shoes Elite', price: 12999, icon: '👟', description: 'Lightweight marathon running shoes' },
        { id: 18, name: 'Mountain Bike Helmet', price: 7999, icon: '🚴', description: 'Aerodynamic safety helmet' },
        { id: 19, name: 'Hiking Backpack', price: 8999, icon: '🎒', description: '40L waterproof hiking pack' },
        { id: 20, name: 'Camping Tent', price: 19999, icon: '⛺', description: '4-person weatherproof tent' },
        { id: 21, name: 'Cycling Gloves', price: 2499, icon: '🧤', description: 'Padded fingerless bike gloves' },
        { id: 22, name: 'Trail Running Shoes', price: 11999, icon: '🥾', description: 'All-terrain trail shoes' },
        { id: 23, name: 'Climbing Rope', price: 6999, icon: '🪢', description: '50m dynamic climbing rope' },
        { id: 24, name: 'Ski Goggles', price: 5999, icon: '🥽', description: 'Anti-fog UV protection goggles' }
    ],

    accessories: [
        { id: 25, name: 'Sports Duffle Bag', price: 4499, icon: '👜', description: 'Large capacity gym bag' },
        { id: 26, name: 'Water Bottle Premium', price: 1999, icon: '💧', description: 'Insulated stainless steel 32oz' },
        { id: 27, name: 'Knee Support Pads', price: 2999, icon: '🦵', description: 'Compression knee sleeves pair' },
        { id: 28, name: 'Sports Towel', price: 1499, icon: '🧺', description: 'Quick-dry microfiber towel' },
        { id: 29, name: 'Fitness Tracker', price: 7999, icon: '⌚', description: 'Heart rate monitor smartwatch' },
        { id: 30, name: 'Gym Gloves', price: 2499, icon: '🧤', description: 'Wrist support workout gloves' },
        { id: 31, name: 'Sweat Headband', price: 999, icon: '🎀', description: 'Moisture-wicking headband pack' },
        { id: 32, name: 'Protein Shaker', price: 1299, icon: '🥤', description: 'BPA-free mixing bottle' }
    ]
};

// Cart persisted in localStorage so it survives across pages
let cart = JSON.parse(localStorage.getItem('prosports_cart') || '[]');

function saveCart() {
    localStorage.setItem('prosports_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const countEl = document.getElementById('cartCount');
    if (countEl) countEl.textContent = cart.length;
}

function createProductCard(product, category) {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
        <div class="product-image">${product.icon}</div>
        <div class="product-info">
            <div class="product-category">${category.toUpperCase()}</div>
            <h3>${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">Rs. ${product.price.toFixed(0)}</div>
            <button class="add-to-cart">Add to Cart</button>
        </div>`;

    // wire add to cart
    card.querySelector('.add-to-cart').addEventListener('click', () => addToCart(product.id, category));

    return card;
}

function displayCategoryProducts() {
    Object.keys(products).forEach(category => {
        const container = document.getElementById(`${category}Products`);
        if (!container) return; // page doesn't include this category

        container.innerHTML = '';
        products[category].forEach(product => {
            const card = createProductCard(product, category);
            container.appendChild(card);
        });
    });
}

function addToCart(productId, category) {
    const product = products[category].find(p => p.id === productId);
    if (!product) return;

    cart.push({ ...product, category });
    saveCart();
    updateCartCount();

    // small visual feedback
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => (cartIcon.style.transform = ''), 200);
    }
}

function showCartAlert() {
    if (cart.length === 0) return alert('Your cart is empty!');

    let cartMessage = 'Your Cart:\n\n';
    let total = 0;
    cart.forEach(item => {
        cartMessage += `${item.name} - Rs. ${item.price.toFixed(0)}\n`;
        total += item.price;
    });

    cartMessage += `\nTotal: Rs. ${total.toFixed(0)}`;
    alert(cartMessage);

    // Offer a quick way to empty the cart after viewing
    if (confirm('Would you like to empty the cart?')) {
        clearCart();
    }
}

function clearCart() {
    if (cart.length === 0) return alert('Cart is already empty.');

    if (!confirm('Are you sure you want to empty the cart?')) return; // second confirmation

    cart = [];
    saveCart();
    updateCartCount();
    alert('Cart emptied.');
}

// Mobile nav toggling
function setupMobileMenu() {
    const mobileToggle = document.getElementById('mobileMenu');
    const navLinks = document.getElementById('navLinks');
    if (!mobileToggle || !navLinks) return;

    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
}

// Hook up cart icon on all pages
function setupCartIcon() {
    const cartIcon = document.getElementById('cartIcon');
    if (!cartIcon) return;

    cartIcon.addEventListener('click', showCartAlert);

    // setup optional clear button if present on the page
    const clearBtn = document.getElementById('clearCartBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            // reuse clearCart for confirmation and clearing
            clearCart();
        });
    }
}

// Contact form handling: client-side validation and local storage saving
function validateContactForm(data) {
    const errors = [];
    if (!data.name || data.name.trim().length < 2) errors.push('Please enter your full name (at least 2 characters).');
    if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) errors.push('Please enter a valid email address.');
    if (!data.subject || data.subject.trim().length < 3) errors.push('Please enter a short subject.');
    if (!data.message || data.message.trim().length < 8) errors.push('Please leave a message (at least 8 characters).');
    return errors;
}

function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const statusEl = document.getElementById('contactStatus');
    const resetBtn = document.getElementById('resetContact');

    form.addEventListener('submit', e => {
        e.preventDefault();
        const data = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            subject: form.subject.value.trim(),
            message: form.message.value.trim(),
            time: new Date().toISOString()
        };

        const errors = validateContactForm(data);
        if (errors.length) {
            // show first error as a status for now
            statusEl.textContent = errors[0];
            statusEl.style.color = '#cc3b3b';
            return;
        }

        // Save to localStorage (simulate server submit)
        const stored = JSON.parse(localStorage.getItem('prosports_messages') || '[]');
        stored.push(data);
        localStorage.setItem('prosports_messages', JSON.stringify(stored));

        // Feedback
        statusEl.style.color = '#2d8559';
        statusEl.textContent = 'Thanks — your message was sent. We will reply within 24–48 hours.';

        // disable submit button briefly
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
                form.reset();
            }, 900);
        }
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            form.reset();
            if (statusEl) { statusEl.textContent = ''; }
        });
    }
}

// Init
window.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    displayCategoryProducts();
    setupCartIcon();
    setupMobileMenu();
    setupContactForm();
});
