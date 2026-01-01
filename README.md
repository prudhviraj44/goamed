# GoaMed - B2B Medicine Platform

A Zepto-style mobile-first web application for B2B medicine ordering with distributor credit management, FEFO tracking, and multi-warehouse support.

## 🚀 Features

### Authentication & Onboarding
- Mobile number + OTP login
- Multi-step KYC onboarding flow
- Business details, address, and document upload
- Approval workflow

### Home Dashboard
- Warehouse selector with delivery time
- Search medicines by name, salt, SKU, brand
- Horizontal category scroll
- Quick reorder from past orders
- Credit summary card
- Stock alerts for running low items

### Product Catalog
- Product listing with filters (category, form, stock)
- Product cards with FEFO expiry display
- Zepto-style add/increment controls
- Batch selection with earliest expiry (FEFO)
- Price breakdown with GST

### Order Management
- Active and completed orders tabs
- Order timeline tracking
- Delivery agent information
- Order status badges

### Account & Profile
- Business profile management
- KYC status display
- Credit details and statements
- Help & support

## 🛠️ Tech Stack

- **Framework**: Vite + React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **State Management**: React Context API
- **PWA**: Vite PWA Plugin
- **Icons**: Emoji (no external dependencies)

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm

### Setup Instructions

**Option 1: Using PowerShell with Execution Policy**

If you encounter PowerShell execution policy errors, run PowerShell as Administrator and execute:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then install dependencies:

```bash
npm install
```

**Option 2: Using Command Prompt**

Open Command Prompt (cmd) instead of PowerShell:

```cmd
cd c:\Users\sanab\Downloads\goamed
npm install
```

**Option 3: Using Git Bash or WSL**

If you have Git Bash or WSL installed:

```bash
npm install
```

## 🚀 Running the Application

### Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design Features

- **Mobile-First**: Optimized for 375px-428px screens
- **Zepto-Inspired UX**: Bottom navigation, card-based layouts, smooth animations
- **Glassmorphism**: Modern glass effects on cards
- **Gradient Backgrounds**: Purple to blue primary gradient
- **Micro-Animations**: Smooth transitions and hover effects
- **PWA Ready**: Installable as a native app

## 📱 Demo Credentials

### Login
- **Mobile Number**: Any 10-digit number
- **OTP**: `123456`

### Pre-configured Merchant
After OTP verification, you'll be logged in as:
- **Business**: City Medical Store
- **Owner**: Rajesh Kumar
- **KYC Status**: Approved
- **Credit Limit**: ₹5,00,000

## 🗺️ Application Routes

- `/login` - Login with mobile number
- `/otp` - OTP verification
- `/onboarding` - Multi-step KYC (for new merchants)
- `/home` - Main dashboard
- `/products` - Product listing with filters
- `/orders` - Order tracking
- `/inventory` - Inventory management
- `/account` - Profile and settings

## 🎯 Key Features Implemented

### FEFO (First Expiry First Out)
- Automatic batch selection based on earliest expiry
- Visual expiry date display on product cards
- Batch-wise inventory tracking

### Credit Management
- Real-time credit limit tracking
- Outstanding amount display
- Credit usage visualization
- Due date reminders

### Multi-Warehouse Support
- Warehouse selection with distance
- Delivery time estimation
- Zone-based assignment

### Mobile-Optimized
- Bottom navigation (like Zepto)
- Touch-friendly tap targets (min 44px)
- Swipe gestures support
- Safe area insets for notched devices

## 📂 Project Structure

```
goamed/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── BottomNav.jsx
│   │   ├── SearchBar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CreditCard.jsx
│   │   └── WarehouseSelector.jsx
│   ├── context/         # React context providers
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── WarehouseContext.jsx
│   ├── data/            # Mock data
│   │   └── mockData.js
│   ├── pages/           # Route pages
│   │   ├── Login.jsx
│   │   ├── OTPVerification.jsx
│   │   ├── Onboarding.jsx
│   │   ├── Home.jsx
│   │   ├── ProductListing.jsx
│   │   ├── Orders.jsx
│   │   ├── Inventory.jsx
│   │   └── Account.jsx
│   ├── App.jsx          # Main app with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles + design system
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design System

### Colors
- **Primary**: Purple gradient (#7e22ce to #6b21a8)
- **Accent**: Blue (#3b82f6)
- **Success**: Green
- **Warning**: Amber
- **Error**: Red

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- Buttons: Primary, Secondary, Ghost
- Cards: Standard, Hover, Glass
- Badges: Success, Warning, Error, Info
- Inputs: Focus states with ring effects

## 🔄 State Management

### AuthContext
- User authentication state
- Login/logout functions
- Profile management

### CartContext
- Cart items with FEFO batch selection
- Add/remove/update quantity
- GST calculation
- Credit validation

### WarehouseContext
- Selected warehouse
- Warehouse switching
- Delivery time estimation

## 📝 Mock Data

The application uses mock data for demonstration:
- 8 sample products across categories
- 3 warehouses in Goa
- 2 sample orders with timeline
- Pre-configured merchant profile

All data is stored in `src/data/mockData.js` and can be easily replaced with API calls.

## 🚧 Future Enhancements

- Real backend API integration
- Payment gateway integration
- Push notifications
- Offline mode with service workers
- Advanced analytics dashboard
- Invoice generation
- Barcode scanning
- Real-time order tracking with maps

## 📄 License

This is a demo project created for GoaMed B2B medicine platform.

## 🤝 Support

For any issues or questions, please contact support.

---

**Built with ❤️ using Vite + React + Tailwind CSS**
