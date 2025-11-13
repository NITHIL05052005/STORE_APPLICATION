import React from "react";
import "./Navbar.css";

export default function Navbar({ cartCount, onCategorySelect, onCartClick }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo">🛍️ ShopNow</h2>
        <select
          className="category-select"
          onChange={(e) => onCategorySelect(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Electronics">Electronics</option>
          <option value="Mobiles">Mobiles</option>
        </select>
      </div>

      <div className="nav-center">
        <input
          type="text"
          placeholder="Search by Product ID or Keyword..."
          className="search-bar"
        />
      </div>

      <div className="nav-right">
        <div className="profile">👤 Profile</div>
        <button className="cart-btn" onClick={onCartClick}>
          🛒 Cart <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}
