import React from "react";
import "../style.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p>© 2025 ShopEase. All rights reserved.</p>
        <div className="socials">
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">Facebook</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
