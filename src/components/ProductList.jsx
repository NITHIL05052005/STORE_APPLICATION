import React, { useState } from "react";
import ProductCard from "./ProductCard";
import "./ProductList.css";

const ProductList = ({ addToCart }) => {
  const allProducts = [
    { id: 1, name: "Men's Jacket", price: 1499, category: "Men", offer: "10%", img: "/products/men1.jpg" },
    { id: 2, name: "Men's Shoes", price: 899, category: "Men", offer: "15%", img: "/products/men2.jpg" },
    { id: 3, name: "Women's Kurti", price: 999, category: "Women", offer: "20%", img: "/products/women1.jpg" },
    { id: 4, name: "Women's Handbag", price: 1299, category: "Women", offer: "5%", img: "/products/women2.jpg" },
    { id: 5, name: "Smartphone", price: 10999, category: "Electronics", offer: "12%", img: "/products/electronics1.jpg" },
    { id: 6, name: "Headphones", price: 1999, category: "Electronics", offer: "8%", img: "/products/electronics2.jpg" },
    { id: 7, name: "Organic Rice", price: 699, category: "Groceries", offer: "6%", img: "/products/groceries1.jpg" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  return (
    <div className="product-section">
      <div className="category-bar">
        {["All", "Men", "Women", "Electronics", "Groceries"].map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="product-container">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
