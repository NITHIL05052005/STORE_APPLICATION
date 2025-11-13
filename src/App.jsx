import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const addToCart = (product) => {
    const alreadyInCart = cartItems.find((item) => item.id === product.id);
    if (alreadyInCart) {
      alert("Item already added to the cart!");
      return;
    }
    setCartItems((prev) => [...prev, product]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cartItems.length}
        onCartClick={() => setShowCart(true)} // ✅ open cart
        onCategorySelect={setSelectedCategory}
      />

      {showCart ? (
        <Cart
          cartItems={cartItems}
          onCloseCart={() => setShowCart(false)} // ✅ close cart
        />
      ) : (
        <ProductList
          addToCart={addToCart}
          selectedCategory={selectedCategory}
        />
      )}
    </div>
  );
}
