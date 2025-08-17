import React from 'react';

// This component receives the props from your App.js
const ProductCard = ({ image, name, description, price }) => {

  // This function runs when the new button is clicked
  const handleInquire = () => {
    console.log(`Inquiring about: ${name}`);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />
      </div>
      <div className="product-details">
        <h3 className="product-name">{name}</h3>
        <p className="product-description">{description}</p>
        <div className="product-purchase-info">
          <p className="product-price">${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          
          {

          }
          <button className="inquire-btn" onClick={handleInquire}>
            Inquire
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;