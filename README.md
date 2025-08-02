# 💎 Jewellery Shop - Full Stack E-commerce Application

A modern, responsive e-commerce platform for jewellery shopping built with React.js frontend and Node.js/Express backend. This application offers a complete online shopping experience with user authentication, product catalog, wishlist functionality, order management, and a comprehensive admin panel.

## 🌟 Features

### 🛍️ Customer Features
- **Product Browsing**: Browse jewellery by categories (Rings, Earrings, Necklaces, Bracelets)
- **Product Filtering**: Filter by metal type (Gold, Silver, Platinum) and purity (18k, 22k, 24k)
- **User Authentication**: Secure login/signup system with JWT tokens
- **Wishlist Management**: Add/remove products to/from wishlist with local storage
- **Shopping Cart**: Seamless checkout process with order placement
- **User Profile**: Personal dashboard with order history and wishlist count
- **Special Offers**: View discounted products with dynamic pricing
- **Contact Us**: Direct communication with store management
- **Responsive Design**: Mobile-first design with Tailwind CSS

### 👨‍💼 Admin Features
- **Admin Dashboard**: Centralized management interface
- **Product Management**: Add, edit, delete, and view all products
- **Offer Management**: Create and manage special offers with discounts
- **File Upload**: Image upload for products using Multer
- **Secure Access**: Admin-only routes with role-based authentication

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Axios** - HTTP client for API requests
- **React Icons** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload middleware
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
Jewellery_Shop/                 # Frontend Application
├── public/
│   ├── images/                 # Static images
│   │   ├── home_images/        # Homepage images
│   │   ├── card_section/       # Category images
│   │   ├── logo/              # Brand logo
│   │   └── Products/          # Product images
│   └── vite.svg
├── src/
│   ├── components/            # Reusable UI components
│   │   ├── Authentication/    # Login/Signup components
│   │   ├── Navigation/        # Navigation components
│   │   ├── Home.jsx          # Homepage component
│   │   ├── Profile.jsx       # User profile
│   │   └── ...
│   ├── pages/                # Page components
│   │   ├── Checkout.jsx      # Checkout page
│   │   ├── Contact.jsx       # Contact page
│   │   └── Offers.jsx        # Special offers
│   ├── Product/              # Product category components
│   │   ├── category/         # Product categories
│   │   ├── metal/           # Metal type filters
│   │   └── purity/          # Purity filters
│   ├── admin/               # Admin panel
│   │   ├── components/      # Admin UI components
│   │   └── pages/          # Admin pages
│   ├── utils/              # Utility functions
│   ├── App.jsx            # Main app component
│   └── main.jsx           # App entry point
├── package.json
├── vite.config.js
└── tailwind.config.js

JewelleyBack/                  # Backend Application
├── Config/
│   └── db.js                 # Database configuration
├── Controllers/              # Request handlers
│   ├── addProductController.js
│   ├── addOfferController.js
│   ├── loginController.js
│   ├── registerController.js
│   ├── orderController.js
│   └── contactUsController.js
├── Models/                   # Database schemas
│   ├── addProduct.js
│   ├── addOffer.js
│   ├── register.js
│   ├── order.js
│   └── contactUs.js
├── Routes/                   # API routes
│   ├── addProductRoute.js
│   ├── addOfferRoute.js
│   ├── loginRoute.js
│   ├── registerRoute.js
│   ├── orderRoutes.js
│   └── contactUsRoute.js
├── FileFolder/
│   └── multerConfig.js      # File upload configuration
├── uploads/                 # Uploaded product images
├── server.js               # Server entry point
└── package.json
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone [repository-url]
cd Jewellery
```

### 2. Backend Setup
```bash
cd JewelleyBack
npm install

# Create .env file in JewelleyBack directory
echo "MONGODB_URL=mongodb://localhost:27017/jewellerydb" > .env
echo "PORT=8000" >> .env
echo "JWT_SECRET=your_jwt_secret_key_here" >> .env

# Start the backend server
npm start
```

### 3. Frontend Setup
```bash
cd ../Jewellery_Shop
npm install

# Create .env file in Jewellery_Shop directory (optional for Firebase)
echo "REACT_APP_FIREBASE_API_KEY=your_api_key_here" > .env
echo "REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain_here" >> .env
echo "REACT_APP_FIREBASE_PROJECT_ID=your_project_id_here" >> .env

# Start the frontend development server
npm run dev
```

### 4. Database Setup
The application will automatically create an admin user with the following credentials:
- **Email**: admin@gmail.com
- **Password**: admin

## 🔧 API Endpoints

### Authentication
- `POST /user/register` - User registration
- `POST /user/login` - User login

### Products
- `GET /admin/getProduct` - Get all products
- `POST /admin/addProduct` - Add new product (Admin only)
- `PUT /admin/updateProduct/:id` - Update product (Admin only)
- `DELETE /admin/deleteProduct/:id` - Delete product (Admin only)

### Offers
- `GET /admin/getOffers` - Get all offers
- `POST /admin/addOffer` - Add new offer (Admin only)
- `PUT /admin/updateOffer/:id` - Update offer (Admin only)
- `DELETE /admin/deleteOffer/:id` - Delete offer (Admin only)

### Orders
- `POST /api/orders` - Place new order
- `GET /api/orders/:email` - Get user orders

### Contact
- `POST /api/contact` - Submit contact form

## 🎯 Usage

### For Customers
1. **Browse Products**: Visit the homepage and explore different categories
2. **Sign Up/Login**: Create an account or login to access features
3. **Add to Wishlist**: Click the heart icon on products you like
4. **Purchase**: Use "Proceed to Pay" button and complete checkout
5. **View Profile**: Check your order history and wishlist

### For Admins
1. **Access Admin Panel**: Login with admin credentials (admin@gmail.com / admin)
2. **Manage Products**: Add, edit, or delete products with images
3. **Create Offers**: Set up special discounts on products
4. **View Dashboard**: Monitor application statistics

## 🔐 Authentication Flow

1. **User Registration**: Users can create accounts with email/password
2. **JWT Tokens**: Secure authentication using JSON Web Tokens
3. **Session Management**: Tokens stored in localStorage and sessionStorage
4. **Role-Based Access**: Admin users have access to management features
5. **Auto-Login**: Persistent sessions across browser refreshes

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience with all functionalities
- **Tablet**: Adapted navigation and layout
- **Mobile**: Touch-friendly interface with mobile menu

## 🛠️ Key Components

### Frontend Components
- **Navigation**: Multi-level dropdown navigation with user authentication
- **ProductCard**: Reusable component for displaying products
- **LoginCard/SignupCard**: Authentication modals
- **ProceedToPayButton**: Smart purchase button with login check
- **AdminLayout**: Protected admin interface layout

### Backend Features
- **JWT Authentication**: Secure token-based authentication
- **File Upload**: Multer configuration for product images
- **Database Models**: Mongoose schemas for all entities
- **Error Handling**: Comprehensive error responses
- **CORS Configuration**: Cross-origin request handling

## 🚀 Deployment

### Frontend Deployment
```bash
npm run build
# Deploy the 'dist' folder to your hosting provider
```

### Backend Deployment
```bash
# Set environment variables on your hosting platform
MONGODB_URL=your_mongodb_connection_string
PORT=8000
JWT_SECRET=your_production_jwt_secret

# Deploy to your Node.js hosting provider
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URL=mongodb://localhost:27017/jewellerydb
PORT=8000
JWT_SECRET=your_jwt_secret_key
```

### Frontend (.env) - Optional
```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
```

## 🐛 Known Issues & Troubleshooting

1. **MongoDB Connection**: Ensure MongoDB is running on the specified port
2. **File Uploads**: Check file permissions in the uploads directory
3. **CORS Errors**: Verify backend URL in frontend API calls
4. **Image Loading**: Ensure proper image paths and server static file serving

## 📞 Support

For support and questions, please contact through the contact form in the application or reach out to the development team.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ for modern jewellery shopping experience**
