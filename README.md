# E-Commerce Frontend

A modern React-based frontend for an e-commerce application, built with Vite and Tailwind CSS.

## Features

- **User Authentication**: Login and registration pages
- **Product Browsing**: View all products with filters (search, category, price)
- **Product Details**: Detailed view of individual products
- **Shopping Cart**: Add/remove items and manage quantities
- **Checkout**: Complete checkout process with shipping and payment forms
- **Order Confirmation**: Order summary and confirmation page
- **User Profile**: View and edit user profile, order history
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: Local Storage (Zustand ready for integration)

## Project Structure

```
src/
├── assets/          # Images, fonts, and other static assets
├── components/      # Reusable components (Navigation, Footer, etc.)
├── pages/          # Page components (Login, Register, Home, Products, etc.)
├── App.jsx         # Main app component with routing
├── main.jsx        # Application entry point
└── index.css       # Global styles with Tailwind CSS
```

## Installation

1. Install Node.js (v16 or higher) if not already installed

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory (optional):
```env
VITE_API_URL=http://localhost:8080
```

## Running the Application

### Development Server

Start the development server with hot reload:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Page Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Homepage with featured content |
| `/login` | Login | User login page |
| `/register` | Register | New user registration |
| `/products` | Products | Product listing with filters |
| `/products/:id` | ProductDetail | Individual product details |
| `/cart` | Cart | Shopping cart view |
| `/checkout` | Checkout | Order checkout page |
| `/order-confirmation/:orderId` | OrderConfirmation | Order confirmation |
| `/profile` | Profile | User profile and order history |
| `*` | NotFound | 404 page |

## API Endpoints Expected

The frontend expects the following API endpoints from the backend:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Products
- `GET /api/products` - Get all products (supports filters)
- `GET /api/products/:id` - Get product details

### Orders
- `POST /api/orders/create` - Create a new order
- `GET /api/orders/:orderId` - Get order details
- `GET /api/orders/my-orders` - Get user's orders

### User
- `PUT /api/users/profile` - Update user profile

## Features to Implement

The following features are ready to be implemented once designs are provided:

1. **Image Upload**: Product images and user avatar
2. **Payment Integration**: Integrate with payment gateways (Stripe, PayPal)
3. **Reviews & Ratings**: Product reviews and ratings system
4. **Wishlist**: Save favorite products
5. **Advanced Filters**: More product filtering options
6. **Order Tracking**: Real-time order tracking
7. **Search Analytics**: Track popular searches
8. **Notifications**: Email/SMS notifications for orders

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8080
VITE_APP_NAME=E-Commerce Store
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. Use React DevTools to profile components
2. Implement lazy loading for routes using React.lazy()
3. Optimize images before using them
4. Consider using image CDN for better performance

## Security Considerations

1. **Authentication**: All routes requiring authentication should verify the authToken
2. **XSS Prevention**: React automatically escapes content
3. **CSRF Protection**: Implement CSRF tokens for requests
4. **Sensitive Data**: Never store sensitive data in localStorage
5. **HTTPS**: Always use HTTPS in production

## Contributing

Guidelines for contributing:
1. Follow the existing code structure
2. Use meaningful commit messages
3. Test changes before submitting

## License

This project is part of the E-Commerce Platform.

## Support

For issues or questions, please contact the development team.

---

**Note**: This is a frontend template. Backend API integration needs to be completed with the actual endpoints.
