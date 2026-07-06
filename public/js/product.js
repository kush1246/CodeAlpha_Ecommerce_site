// API base URL
const API_URL = 'http://localhost:3000/api';

// Load product details
async function loadProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        document.getElementById('product-detail').innerHTML = '<p>Product not found</p>';
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/products/${productId}`);
        const product = await response.json();
        
        if (response.ok) {
            displayProduct(product);
        } else {
            document.getElementById('product-detail').innerHTML = '<p>Product not found</p>';
        }
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('product-detail').innerHTML = '<p>Error loading product</p>';
    }
}

function displayProduct(product) {
    const html = `
        <div class="product-detail-container">
            <div>
                <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <span class="product-category">${product.category}</span>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                <p class="product-detail-description">${product.description}</p>
                <p><strong>Stock:</strong> ${product.stock} available</p>
                <button class="btn btn-primary" onclick="addToCart('${product._id}', '${product.name}', ${product.price}, '${product.image}')">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('product-detail').innerHTML = html;
}

// Load product on page load
document.addEventListener('DOMContentLoaded', loadProduct);
