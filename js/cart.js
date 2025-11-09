// Cart management using localStorage
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart') || '[]');
        this.updateUI();
    }

    // Add item to cart
    addItem(productId) {
        const product = getProductById(productId);
        if (!product) return;

        const existingItem = this.items.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        this.saveCart();
        this.updateUI();
        this.showNotification('Item added to cart');
    }

    // Remove item from cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateUI();
    }

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveCart();
                this.updateUI();
            }
        }
    }

    // Clear entire cart
    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateUI();
    }

    // Calculate total price
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    // Show notification
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'fixed top-24 right-4 bg-[#2c5545] text-white px-6 py-3 rounded-lg shadow-lg animate-fadeIn';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Update UI elements
    updateUI() {
        // Update cart count in navbar
        const cartCount = this.items.reduce((total, item) => total + item.quantity, 0);
        document.querySelectorAll('#cartCount, .cartCount').forEach(el => {
            el.textContent = cartCount;
        });

        // Update cart page if we're on it
        const cartItemsContainer = document.getElementById('cartItems');
        if (cartItemsContainer) {
            if (this.items.length === 0) {
                document.getElementById('emptyCart').classList.remove('hidden');
                document.getElementById('cartSummary').classList.add('hidden');
                cartItemsContainer.innerHTML = '';
            } else {
                document.getElementById('emptyCart').classList.add('hidden');
                document.getElementById('cartSummary').classList.remove('hidden');
                
                cartItemsContainer.innerHTML = this.items.map(item => `
                    <div class="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-lg shadow-md">
                        <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-cover rounded-lg">
                        <div class="flex-1 text-center sm:text-left">
                            <h3 class="font-medium text-lg text-[#2c5545]">${item.name}</h3>
                            <p class="text-gray-600">$${item.price.toFixed(2)}</p>
                        </div>
                        <div class="flex items-center gap-4">
                            <button onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})" class="w-8 h-8 rounded-full border-2 border-[#2c5545] text-[#2c5545] hover:bg-[#2c5545] hover:text-white transition-colors">-</button>
                            <span class="w-8 text-center">${item.quantity}</span>
                            <button onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})" class="w-8 h-8 rounded-full border-2 border-[#2c5545] text-[#2c5545] hover:bg-[#2c5545] hover:text-white transition-colors">+</button>
                        </div>
                        <div class="text-right">
                            <p class="font-medium text-lg text-[#2c5545]">$${(item.price * item.quantity).toFixed(2)}</p>
                            <button onclick="cart.removeItem(${item.id})" class="text-red-500 hover:text-red-600 text-sm">Remove</button>
                        </div>
                    </div>
                `).join('');

                document.getElementById('cartTotal').textContent = `$${this.getTotal().toFixed(2)}`;
            }
        }
    }
}

// Initialize cart
const cart = new Cart();

// Event listeners for cart page
document.addEventListener('DOMContentLoaded', () => {
    const clearCartBtn = document.getElementById('clearCart');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => cart.clearCart());
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('This is a demo site. No actual checkout process is implemented.');
        });
    }
});