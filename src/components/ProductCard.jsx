import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <img src={product.img} alt={product.name} />
      <div className="product-details">
        <h3>{product.name}</h3>
        <p className="price">₹{product.price}</p>
        <p className="offer">Offer: {product.offer} off</p>
        <div className="buttons">
          <button className="add-btn" onClick={() => addToCart(product)}>Add to Cart</button>
          <button className="buy-btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
