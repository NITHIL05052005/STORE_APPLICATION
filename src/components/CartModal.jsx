import React from "react";
import "./CartModal.css";

export default function CartModal({ cartItems, removeFromCart, onClose }) {
  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <h2>Your Cart 🛒</h2>
        <button className="close-btn" onClick={onClose}>✖</button>

        {cartItems.length === 0 ? (
          <p className="empty-msg">No items in the cart.</p>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} className="cart-img" />
              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>{item.price}</p>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
