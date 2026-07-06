const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'Electronics',
    stock: 50
  },
  {
    name: 'Smart Watch',
    description: 'Feature-packed smartwatch with fitness tracking, heart rate monitor, and smartphone notifications.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    category: 'Electronics',
    stock: 30
  },
  {
    name: 'Running Shoes',
    description: 'Comfortable and durable running shoes with advanced cushioning technology for maximum performance.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    category: 'Sports',
    stock: 100
  },
  {
    name: 'Laptop Backpack',
    description: 'Spacious and stylish backpack with padded laptop compartment and multiple organizer pockets.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    category: 'Accessories',
    stock: 75
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe and auto-shutoff feature for perfect brewing every time.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
    category: 'Home',
    stock: 40
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with extra cushioning for comfort during workouts and meditation sessions.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
    category: 'Sports',
    stock: 60
  },
  {
    name: 'Desk Lamp',
    description: 'Modern LED desk lamp with adjustable brightness and color temperature for optimal lighting.',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    category: 'Home',
    stock: 55
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design for outdoor use.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    category: 'Electronics',
    stock: 45
  }
];

async function seedProducts() {
  try {
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    const products = await Product.insertMany(sampleProducts);
    console.log('Sample products inserted:', products.length);
    
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();
