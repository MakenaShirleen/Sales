// src/Users/components/shop/Cart.jsx
import React, { useState } from 'react';
import { useShop } from '../../../context/ShopContext';
import './Cart.css';

const Cart = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useShop();
  const [checkoutStep, setCheckoutStep] = useState('cart');

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity);
  };

  const handleCheckout = () => {
    setCheckoutStep('checkout');
  };

  const handleCompletePurchase = () => {
    alert('Purchase complete! Thank you for shopping with DeKUT Sales.');
    clearCart();
    onClose();
    setCheckoutStep('cart');
  };

  if (!isOpen) return null;

  return (
    <div className="cart-sidebar-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart" onClick={onClose}>×</button>
        </div>

        {checkoutStep === 'cart' ? (
          <>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <span className="empty-cart-icon">🛒</span>
                <p>Your cart is empty</p>
                <button className="continue-shopping" onClick={onClose}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      
                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <p className="cart-item-price">KSh {item.price.toLocaleString()}</p>
                        
                        <div className="cart-item-actions">
                          <div className="cart-quantity">
                            <button 
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >−</button>
                            <span>{item.quantity}</span>
                            <button 
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.stock}
                            >+</button>
                          </div>
                          
                          <button 
                            className="remove-item"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>KSh {cartTotal.toLocaleString()}</span>
                  </div>

                  <button className="checkout-btn" onClick={handleCheckout}>
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </>
        ) : (
          <div className="checkout-form">
            <h3>Complete Purchase</h3>
            
            <div className="form-group">
              <label>Customer Name (Optional)</label>
              <input type="text" placeholder="Enter your name for receipt" />
            </div>
            
            <div className="form-group">
              <label>Payment Method</label>
              <select>
                <option>Cash</option>
                <option>M-Pesa</option>
                <option>Card</option>
              </select>
            </div>

            <div className="order-summary">
              <h4>Order Summary</h4>
              <div className="summary-row">
                <span>Items ({cart.length})</span>
                <span>KSh {cartTotal.toLocaleString()}</span>
              </div>
              <div className="summary-row total">
                <span>Total to Pay</span>
                <span>KSh {cartTotal.toLocaleString()}</span>
              </div>
            </div>

            <div className="checkout-actions">
              <button className="back-btn" onClick={() => setCheckoutStep('cart')}>
                Back
              </button>
              <button className="complete-btn" onClick={handleCompletePurchase}>
                Complete Purchase
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
