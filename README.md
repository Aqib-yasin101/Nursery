# 🌱 Green Haven Nursery - Shopping Application

## Overview
A modern React shopping application with Redux Toolkit for state management, allowing users to browse and purchase houseplants.

## Features

### 🛍️ Product Listing
- Browse plants organized by categories (Succulents, Tropical Plants, Low Light Plants)
- Beautiful product cards with images, descriptions, and prices
- Add to cart functionality with Redux state management
- Visual feedback when items are added to cart

### 🛒 Shopping Cart
- View all items in cart with thumbnails and details
- Increase/decrease quantity for each item
- Remove items from cart
- Real-time total cost calculation
- Empty cart state handling

### 🎨 User Interface
- Responsive design for all screen sizes
- Modern and professional styling
- Smooth animations and transitions
- Intuitive navigation

## Technology Stack

- **React 18+**: Modern React with hooks
- **Redux Toolkit**: Efficient state management
- **React Router**: Navigation between pages
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with responsive design

## Project Structure

```
nursery/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation with cart counter
│   │   ├── LandingPage.jsx     # Home page
│   │   ├── ProductPage.jsx     # Product listing with Redux
│   │   └── ShoppingCart.jsx    # Shopping cart with Redux
│   ├── features/
│   │   └── CartSlice.jsx       # Redux cart slice with reducers
│   ├── data/
│   │   └── plants.js           # Plant data
│   ├── store.js                # Redux store configuration
│   ├── App.jsx                 # Main app with Provider
│   └── main.jsx                # Entry point
├── public/
└── README.md
```

## Redux State Management

### CartSlice.jsx
Implements all required Redux reducers:

#### 1. **addItem** (state, action)
- Adds a new plant to the cart
- If item already exists, increments quantity
- Automatically updates total items and cost

#### 2. **removeItem** (state, action)
- Removes a plant from the cart by ID
- Updates total items and cost automatically

#### 3. **updateQuantity** (state, action)
- Updates the quantity of a specific plant
- Takes plantId and new quantity from payload
- Recalculates totals

#### 4. **clearCart** (state)
- Removes all items from cart
- Resets totals to zero

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

### Adding Items to Cart
In `ProductPage.jsx`, the `handleAddToCart` function:
- Dispatches the `addItem` action to Redux
- Updates local state to show "Added to Cart ✓"
- Maintains cart state globally

### Managing Cart
In `ShoppingCart.jsx`:
- Uses `useSelector` to read cart state
- Uses `useDispatch` to dispatch actions
- Handles quantity changes and item removal

### Header Cart Counter
In `Header.jsx`:
- Displays total items from Redux store
- Updates automatically when cart changes
- Links to cart page

## Key Features Implemented

✅ Product listing with categories  
✅ Add to cart functionality  
✅ Shopping cart page  
✅ Increase/decrease quantity  
✅ Remove items from cart  
✅ Total cost calculation  
✅ Dynamic cart counter in header  
✅ Responsive design for all screens  
✅ Redux Toolkit for state management  
✅ Redux Provider setup  
✅ All required reducer functions  

## Redux Integration

The application uses Redux Toolkit for global state management:

- **Store**: Configured in `store.js`
- **Provider**: Wraps entire app in `App.jsx`
- **Cart Slice**: Contains all cart reducers
- **Components**: Use `useSelector` and `useDispatch` hooks

## Components Breakdown

### Header Component
- Shows logo and navigation
- Displays cart count from Redux
- Context-aware navigation links

### ProductPage Component  
- Maps through plants array
- Uses `handleAddToCart` with Redux dispatch
- Tracks added items with local state

### ShoppingCart Component
- Reads cart from Redux store
- Manages quantity with Redux actions
- Displays totals calculated in Redux

## Development

```bash
# Run in development mode
npm run dev

# Access at http://localhost:5173
```

## Deployment

```bash
# Build production bundle
npm run build

# Preview production build
npm run preview
```

## License

This project is part of a learning exercise for React and Redux implementation.

## Contact

For questions or feedback, please submit an issue in the repository.
