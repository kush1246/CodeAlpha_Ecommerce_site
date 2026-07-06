// API base URL
const API_URL = 'http://localhost:3000/api';

// Load products
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        const products = await response.json();
        
        if (response.ok) {
            displayProducts(products);
        } else {
            console.error('Failed to load products');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p>No products available</p>';
        return;
    }
    
    let html = '';
    products.forEach(product => {
        html += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-category">${product.category}</span>
                    <p class="product-description">${product.description.substring(0, 100)}...</p>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div style="display: flex; gap: 0.5rem;">
                        <a href="product.html?id=${product._id}" class="btn btn-primary">View Details</a>
                        <button class="btn btn-secondary" onclick="addToCart('${product._id}', '${product.name}', ${product.price}, '${product.image}')">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    productsGrid.innerHTML = html;
}

// Load products on page load
document.addEventListener('DOMContentLoaded', loadProducts);
