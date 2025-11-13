import React from "react";
import "./Cart.css";

export default function Cart({ cartItems, onCloseCart }) {
  return (
    <div className="cart-page">
      <h2 className="cart-title">🛒 Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty-cart">No items in your cart.</p>
      ) : (
        <div className="cart-grid">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-card">
              <img src={item.img} alt={item.name} className="cart-img" />
              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
                <p className="cart-offer">Offer: {item.offer}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      <button className="back-btn" onClick={onCloseCart}>
        ← Back to Shopping
      </button>
    </div>
  );
}
