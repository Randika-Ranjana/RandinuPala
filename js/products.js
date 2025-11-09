// Sample product data
const products = [
    {
        id: 1,
        name: "Calming Chamomile Blend",
        category: "Herbal Tea",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80",
        description: "A soothing blend of chamomile flowers with hints of lavender and honey.",
        featured: true
    },
    {
        id: 2,
        name: "Peace Lily Plant",
        category: "Plants",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&q=80",
        description: "Beautiful peace lily plant in a ceramic pot. Perfect for purifying indoor air.",
        featured: true
    },
    {
        id: 3,
        name: "Copper Tea Infuser",
        category: "Accessories",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1563822249366-3efb23b8e112?auto=format&fit=crop&q=80",
        description: "Elegant copper tea infuser with fine mesh for loose leaf teas.",
        featured: true
    },
    {
        id: 4,
        name: "Mint Meditation Tea",
        category: "Herbal Tea",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&q=80",
        description: "Refreshing blend of peppermint and spearmint leaves.",
        featured: false
    },
    {
        id: 5,
        name: "Succulent Collection",
        category: "Plants",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?auto=format&fit=crop&q=80",
        description: "Set of 3 assorted succulents in decorative pots.",
        featured: false
    },
    {
        id: 6,
        name: "Glass Teapot Set",
        category: "Accessories",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80",
        description: "Handcrafted glass teapot with 4 matching cups.",
        featured: false
    },
    {
        id: 7,
        name: "Detox Dandelion Tea",
        category: "Herbal Tea",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80",
        description: "Cleansing blend of dandelion root with green tea and ginger.",
        featured: false
    },
    {
        id: 8,
        name: "Hanging Air Plant",
        category: "Plants",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&q=80",
        description: "Tillandsia air plant with hanging glass terrarium.",
        featured: false
    },
    {
        id: 9,
        name: "Bamboo Tea Tray",
        category: "Accessories",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1530910417612-701222d79f2b?auto=format&fit=crop&q=80",
        description: "Natural bamboo tea serving tray with drainage system.",
        featured: false
    }
];

// Function to get featured products
function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

// Function to get products by category
function getProductsByCategory(category) {
    return category === 'All' 
        ? products 
        : products.filter(product => product.category === category);
}

// Function to get product by ID
function getProductById(id) {
    return products.find(product => product.id === id);
}