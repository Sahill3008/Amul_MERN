# Amul Dairy Products - E-commerce Platform

A full-stack MERN-based e-commerce platform for managing and selling Amul dairy products with role-based authentication, product management, inventory tracking, and order processing.

## Features

### User Features

- **User Authentication**: Register and login with secure JWT authentication
- **Product Catalog**: Browse all available dairy products with descriptions and prices
- **Shopping Cart**: Add/remove products from cart
- **Order Management**: Place orders and view order history
- **Order Tracking**: Track order status and view order details

### Admin Features

- **Product Management**: Create, read, update, and delete products
- **Inventory Management**: Track and manage product stock
- **Role-based Access**: Admin-only routes and operations

## Tech Stack

### Frontend

- **React**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **CSS**: Responsive styling

### Backend

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MySQL**: Relational database
- **JWT**: Authentication

### Tools & Libraries

- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT token generation
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment configuration

## Project Structure

```
Amul/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── server.js
│   ├── package.json
│   ├── database.sql
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Products.js
    │   ├── services/
    │   │   ├── authService.js
    │   │   ├── productService.js
    │   │   └── orderService.js
    │   ├── styles/
    │   │   ├── App.css
    │   │   ├── Auth.css
    │   │   └── Products.css
    │   ├── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── package.json
    └── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Setup MySQL Database:

   - Open MySQL client
   - Run the SQL commands from `database.sql`:

   ```bash
   mysql -u root -p < database.sql
   ```

4. Create `.env` file (copy from `.env.example`):

   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=amul_ecommerce
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   NODE_ENV=development
   ```

5. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` file:

   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the React app:
   ```bash
   npm start
   ```
   App runs on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires token)

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders

- `POST /api/orders` - Create order (requires auth)
- `GET /api/orders` - Get user orders (requires auth)
- `GET /api/orders/:orderId` - Get order details (requires auth)

## Database Schema

### Users Table

- id (Primary Key)
- email (Unique)
- name
- password (hashed)
- role (user/admin)
- created_at, updated_at

### Products Table

- id (Primary Key)
- name
- description
- price
- stock
- category
- created_at, updated_at

### Orders Table

- id (Primary Key)
- user_id (Foreign Key)
- total_price
- status
- created_at, updated_at

### Order Items Table

- id (Primary Key)
- order_id (Foreign Key)
- product_id (Foreign Key)
- quantity
- price

## Sample User Credentials

For testing, you can use:

- **Admin User**: email: `admin@amul.com`, password: `admin123` (create manually in database)
- **Regular User**: Register new account from frontend

## Default Sample Products

- Amul Butter - ₹120
- Amul Milk Powder - ₹250
- Amul Cheese Spread - ₹180
- Amul Yogurt - ₹40
- Amul Ghee - ₹350

## Error Handling

The API includes comprehensive error handling:

- 400: Bad Request (missing fields, invalid data)
- 401: Unauthorized (invalid credentials)
- 403: Forbidden (insufficient permissions)
- 404: Not Found
- 409: Conflict (duplicate email)
- 500: Server Error

## Security Features

- Password hashing using bcryptjs
- JWT token-based authentication
- Role-based access control
- CORS enabled for frontend communication
- Environment variables for sensitive data

## Future Enhancements

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications for orders
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin dashboard with analytics
- [ ] Advanced search and filtering
- [ ] Multiple payment methods
- [ ] Coupon and discount system

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC

## Support

For issues or questions, please contact the development team.
