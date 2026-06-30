/**
 * ProductCard.jsx – renders product cards matching user design specs.
 * Includes Match Score overlay, Specifications lists, pricing info, and action buttons.
 */
import React from 'react';
import { ShoppingCart } from 'lucide-react';

function ProductCard({ product }) {
  const { name, price, imageUrl, description, category, matchScore, specs } = product;

  return (
    <div className="product-card">
      {/* Top Media Frame */}
      <div className="image-container">
        {matchScore && (
          <div className="match-badge">
            <span className="star">★</span> {matchScore}% Match
          </div>
        )}
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="product-image" />
        ) : (
          <div className="image-placeholder">No Image Available</div>
        )}
      </div>

      {/* Product Information */}
      <span className="product-badge">{category}</span>
      <h3 className="product-name">{name}</h3>
      <p className="product-description">{description}</p>

      {/* Specifications list pills */}
      {specs && specs.length > 0 && (
        <div className="specs-container">
          {specs.map((spec, index) => (
            <span key={index} className="spec-pill">{spec}</span>
          ))}
        </div>
      )}

      {/* Footer Info Row */}
      <div className="card-footer">
        <span className="product-price">${price.toFixed(2)}</span>
        <button className="cart-btn" aria-label="Add to cart">
          <ShoppingCart size={16} />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
