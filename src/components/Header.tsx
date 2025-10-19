import React from "react";
import "../style.css";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <h1 className="logo">ShopEase</h1>
        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <div className="cart-icon">🛒</div>
      </div>
    </header>
  );
};

export default Header;
