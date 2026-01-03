let cart = JSON.parse(localStorage.getItem('bambooCart')) || [];

function saveCart() {
    localStorage.setItem('bambooCart', JSON.stringify(cart));
    updateCartDisplay();
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    saveCart();

    // Optional: Show toast or feedback
    alert(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, newQuantity);
        saveCart();
    }
}

function updateCartDisplay() {
    const cartCountElements = document.querySelectorAll('#cartCount');
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalCount);

    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalElement = document.getElementById('cartTotal');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center text-zinc-500 py-12">
                <svg class="w-16 h-16 mx-auto mb-4 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <p class="text-lg font-medium mb-2">Your cart is empty</p>
                <p class="text-sm">Add some beautiful bamboo furniture to get started!</p>
            </div>
        `;
        if (cartFooter) cartFooter.classList.add('hidden');
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="flex items-center space-x-4 p-4 hover:bg-stone-50 rounded-2xl transition-colors">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-xl">
                <div class="flex-1">
                    <h4 class="font-semibold text-zinc-900">${item.name}</h4>
                    <p class="text-sm text-zinc-600">$${item.price} x ${item.quantity}</p>
                    <div class="flex items-center space-x-2 mt-2">
                        <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="w-6 h-6 flex items-center justify-center border rounded hover:bg-stone-100">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="w-6 h-6 flex items-center justify-center border rounded hover:bg-stone-100">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-zinc-400 hover:text-red-500">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        `).join('');

        if (cartFooter && cartTotalElement) {
            cartFooter.classList.remove('hidden');
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotalElement.textContent = `$${total.toLocaleString()}`;
        }
    }
}

// Global initialization
document.addEventListener('DOMContentLoaded', updateCartDisplay);
