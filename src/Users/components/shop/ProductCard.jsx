// src/Users/components/shop/ProductCard.jsx
import React, { useState, useRef } from 'react';
import { useShop } from '../../../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [showQuickView, setShowQuickView] = useState(false);
  const isAddingToCart = useRef(false);
  const lastClickTime = useRef(0);

  const handleAddToCart = () => {
    // Prevent double clicks within 500ms
    const now = Date.now();
    if (isAddingToCart.current || now - lastClickTime.current < 500) {
      console.log('Prevented double click');
      return;
    }
    
    lastClickTime.current = now;
    isAddingToCart.current = true;
    
    addToCart(product.id, quantity);
    setQuantity(1);
    
    // Reset after a short delay
    setTimeout(() => {
      isAddingToCart.current = false;
    }, 500);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  // Generate star rating
  const renderRating = () => {
    const fullStars = Math.floor(product.rating);
    const halfStar = product.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    return (
      <span className="stars">
        {'★'.repeat(fullStars)}
        {halfStar && '½'}
        {'☆'.repeat(emptyStars)}
      </span>
    );
  };

  const stockStatus = () => {
    if (product.stock === 0) return 'out';
    if (product.stock < 10) return 'low';
    return 'in';
  };

  const getStockDisplay = () => {
    const status = stockStatus();
    switch(status) {
      case 'out':
        return { text: 'Out of Stock', class: 'stock-out' };
      case 'low':
        return { text: `Only ${product.stock} left`, class: 'stock-low' };
      default:
        return { text: `${product.stock} available`, class: 'stock-in' };
    }
  };

  const stock = getStockDisplay();

  return (
    <>
      <div className="product-card">
        {/* Product Badges */}
        <div className="product-badges">
          {product.featured && <span className="badge featured">FEATURED</span>}
          {product.oldPrice && (
            <span className="badge sale">
              -{Math.round((1 - product.price/product.oldPrice) * 10) * 10}%
            </span>
          )}
        </div>

        {/* Product Image */}
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          
          {/* Quick Actions - Only View Button */}
          <div className="product-actions">
            <button 
              className="action-btn view-btn"
              onClick={() => setShowQuickView(true)}
              title="Quick view"
              aria-label="Quick view"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M22 12c-2.667 4.667-6 7-10 7s-7.333-2.333-10-7c2.667-4.667 6-7 10-7s7.333 2.333 10 7z"/>
              </svg>
            </button>
          </div>

          {/* Stock Indicator */}
          <div className={`stock-indicator ${stock.class}`}>
            {stock.text}
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info">
          <span className="product-category">{product.category}</span>
          <h3 className="product-title">{product.name}</h3>
          
          {/* Rating */}
          <div className="product-rating">
            <div className="stars-container">
              {renderRating()}
            </div>
            <span className="review-count">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="product-price">
            <span className="current-price">KSh {product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className="old-price">KSh {product.oldPrice.toLocaleString()}</span>
            )}
          </div>

          {/* Add to Cart Section */}
          <div className="add-to-cart-section">
            <div className="quantity-selector">
              <button 
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={product.stock === 0 || quantity <= 1}
                aria-label="Decrease quantity"
              >−</button>
              <span>{quantity}</span>
              <button 
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= product.stock}
                aria-label="Increase quantity"
              >+</button>
            </div>
            
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isAddingToCart.current}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuickView && (
        <div className="quick-view-modal" onClick={() => setShowQuickView(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowQuickView(false)} aria-label="Close">×</button>
            
            <div className="quick-view-grid">
              <div className="quick-view-image">
                <img src={product.image} alt={product.name} />
              </div>
              
              <div className="quick-view-details">
                <h2>{product.name}</h2>
                <p className="quick-view-category">{product.category}</p>
                
                <div className="quick-view-price">
                  <span className="current">KSh {product.price.toLocaleString()}</span>
                  {product.oldPrice && (
                    <span className="old">KSh {product.oldPrice.toLocaleString()}</span>
                  )}
                </div>
                
                <div className="quick-view-rating">
                  <div className="stars-container large">
                    {renderRating()}
                  </div>
                  <span>{product.rating} ({product.reviews} reviews)</span>
                </div>
                
                <p className="quick-view-description">{product.description}</p>
                
                <div className="quick-view-stock">
                  <strong>Availability:</strong> 
                  <span className={stock.class}>{stock.text}</span>
                </div>
                
                <div className="quick-view-meta">
                  <p><strong>SKU:</strong> {product.sku}</p>
                </div>
                
                <div className="quick-view-actions">
                  <div className="quantity-selector large">
                    <button 
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={product.stock === 0 || quantity <= 1}
                      aria-label="Decrease quantity"
                    >−</button>
                    <span>{quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= product.stock}
                      aria-label="Increase quantity"
                    >+</button>
                  </div>
                  
                  <button 
                    className="add-to-cart-btn large"
                    onClick={() => {
                      handleAddToCart();
                      setShowQuickView(false);
                    }}
                    disabled={product.stock === 0 || isAddingToCart.current}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
