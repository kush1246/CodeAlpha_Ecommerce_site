# CodeAlpha_Ecommerce_site

# E-Commerce Store

A basic e-commerce website with product listings, shopping cart, user authentication, and order processing.

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Express.js (Node.js)
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

## Features

- Product listing with search and filtering
- Product details page
- Shopping cart with add/remove/update functionality
- User registration and login
- Order processing and management
- Responsive design

## Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
The `.env` file is already configured with your MongoDB connection string. You can modify it if needed:
```
MONGODB_URI=mongodb+srv://admin:admin123@cluster0.aj38bkc.mongodb.net/?appName=Cluster0
JWT_SECRET=your_jwt_secret_key_change_this
PORT=3000
```

4. Seed the database with sample products:
```bash
node seed.js
```

5. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Usage

Once the server is running, open your browser and navigate to:
```
http://localhost:3000
```

### API Endpoints

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

#### Users
- `GET /api/users/profile` - Get user profile (requires auth)
- `PUT /api/users/profile` - Update user profile (requires auth)

#### Orders
- `POST /api/orders` - Create order (requires auth)
- `GET /api/orders` - Get user orders (requires auth)
- `GET /api/orders/:id` - Get single order (requires auth)

## Project Structure

```
e comm/
├── models/
│   ├── Product.js
│   ├── User.js
│   └── Order.js
├── routes/
│   ├── products.js
│   ├── users.js
│   ├── orders.js
│   └── auth.js
├── middleware/
│   └── auth.js
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── index.js
│   │   ├── product.js
│   │   ├── cart.js
│   │   └── auth.js
│   ├── index.html
│   ├── product.html
│   ├── cart.html
│   ├── login.html
│   └── register.html
├── server.js
├── seed.js
├── package.json
├── .env
└── README.md
```

## Security Notes

- Change the JWT_SECRET in the `.env` file to a secure random string
- The MongoDB connection string contains credentials - keep it secure
- In production, use environment variables for all sensitive data
- Implement rate limiting for API endpoints
- Add input validation and sanitization
- Use HTTPS in production
