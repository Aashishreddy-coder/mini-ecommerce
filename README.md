# Mini E-Commerce

A full-stack e-commerce application with user authentication, product browsing, and shopping cart.

## Tech Stack

**Backend**: Node.js, Express, MongoDB, JWT  
**Frontend**: React, Vite, Material-UI, Zustand

## Getting Started

### Backend

```bash
cd backend
npm install
```

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

```bash
npm run dev
```

Server runs on `http://localhost:5001`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Features

- User authentication (Login/Register)
- Product browsing
- Shopping cart
- Protected routes

## API Endpoints

- `GET /api/products` - Get all products
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/cart` - Get cart (protected)
- `POST /api/cart` - Add to cart (protected)
- `PUT /api/cart/:id` - Update cart (protected)
- `DELETE /api/cart/:id` - Remove from cart (protected)
