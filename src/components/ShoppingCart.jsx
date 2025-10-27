import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from '../features/CartSlice';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  // Calculate subtotal for each plant type
  const calculateTotalCost = (item) => {
    return (item.price * item.quantity).toFixed(2);
  };

  // Handle checkout
  const handleCheckoutShopping = () => {
    alert('Functionality to be added for future reference');
  };

  // Handle increment - add 1 to quantity
  const handleIncrement = (item) => {
    const newQuantity = item.quantity + 1;
    dispatch(updateQuantity({ plantId: item.id, quantity: newQuantity }));
  };

  // Handle decrement - subtract 1 from quantity
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      const newQuantity = item.quantity - 1;
      dispatch(updateQuantity({ plantId: item.id, quantity: newQuantity }));
    } else {
      // If quantity would drop to 0, remove item from cart
      dispatch(removeItem(item.id));
    }
  };

  // Handle remove - delete item from cart
  const handleRemove = (plantId) => {
    dispatch(removeItem(plantId));
  };

  return (
    <div className="shopping-cart-page">
      <main className="cart-main">
        <h2 className="cart-title">Shopping Cart</h2>
        
        {cart.items.length === 0 ? (
          <div className="empty-cart">
            <p className="empty-cart-message">Your cart is empty</p>
            <Link to="/products" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-summary">
              <div className="summary-item">
                <span className="summary-label">Total Items:</span>
                <span className="summary-value">{cart.totalItems}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Total Cost:</span>
                <span className="summary-value total-cost">${cart.totalCost.toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-items">
              {cart.items.map(item => (
                <div key={item.id} className="cart-item">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-description">{item.description}</p>
                    <div className="cart-item-details">
                      <div className="item-price-section">
                        <span className="unit-price">${item.price.toFixed(2)} each</span>
                        <span className="item-total">Subtotal: ${calculateTotalCost(item)}</span>
                      </div>
                      
                      <div className="quantity-controls">
                        <button 
                          className="quantity-btn decrease"
                          onClick={() => handleDecrement(item)}
                        >
                          -
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button 
                          className="quantity-btn increase"
                          onClick={() => handleIncrement(item)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button 
                        className="delete-btn"
                        onClick={() => handleRemove(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-actions">
              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>
              <button className="checkout-btn" onClick={handleCheckoutShopping}>
                Checkout
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default ShoppingCart;