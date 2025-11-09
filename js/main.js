// Mobile menu functionality
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Handle featured products on home page
    const featuredProductsContainer = document.getElementById('featuredProducts');
    if (featuredProductsContainer) {
        const featuredProducts = getFeaturedProducts();
        featuredProductsContainer.innerHTML = featuredProducts.map(product => `
            <div class="bg-white rounded-lg shadow-md overflow-hidden hover-scale transition-transform">
                <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
                <div class="p-6">
                    <h3 class="font-medium text-xl mb-2 text-[#2c5545]">${product.name}</h3>
                    <p class="text-gray-600 mb-4">${product.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-xl font-medium text-[#2c5545]">$${product.price.toFixed(2)}</span>
                        <button onclick="cart.addItem(${product.id})" class="bg-[#2c5545] text-white px-4 py-2 rounded-full hover:bg-[#1a3329] transition-colors">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Handle shop page products and filtering
    const productsGrid = document.getElementById('productsGrid');
    const categoryButtons = document.querySelectorAll('.category-btn');

    if (productsGrid && categoryButtons.length > 0) {
        // Function to render products
        const renderProducts = (category) => {
            const filteredProducts = getProductsByCategory(category);
            productsGrid.innerHTML = filteredProducts.map(product => `
                <div class="bg-white rounded-lg shadow-md overflow-hidden hover-scale transition-transform">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
                    <div class="p-6">
                        <h3 class="font-medium text-xl mb-2 text-[#2c5545]">${product.name}</h3>
                        <p class="text-gray-600 mb-4">${product.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xl font-medium text-[#2c5545]">$${product.price.toFixed(2)}</span>
                            <button onclick="cart.addItem(${product.id})" class="bg-[#2c5545] text-white px-4 py-2 rounded-full hover:bg-[#1a3329] transition-colors">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        };

        // Initialize with all products
        renderProducts('All');

        // Handle category filtering
        categoryButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active state
                categoryButtons.forEach(btn => {
                    btn.classList.remove('bg-[#2c5545]', 'text-white');
                    btn.classList.add('bg-white', 'text-[#2c5545]');
                });
                button.classList.remove('bg-white', 'text-[#2c5545]');
                button.classList.add('bg-[#2c5545]', 'text-white');

                // Filter products
                const category = button.dataset.category;
                renderProducts(category);
            });
        });
    }
});