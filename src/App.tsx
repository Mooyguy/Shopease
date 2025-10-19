import React from "react";
import "./style.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <>
      <Header />

      <section className="hero">
        <div className="container hero-container">
          <div className="hero-text">
            <h2>Discover Your Style</h2>
            <p>Shop the latest trends and elevate your wardrobe.</p>
            <button className="btn">Shop Now</button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
            alt="Fashion"
            className="hero-img"
          />
        </div>
      </section>

      <section className="products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="product-grid">
            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80"
                alt="Watch"
              />
              <h3>Classic Watch</h3>
              <p>$120</p>
              <button className="btn">Add to Cart</button>
            </div>

            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80"
                alt="Sneakers"
              />
              <h3>Urban Sneakers</h3>
              <p>$89</p>
              <button className="btn">Add to Cart</button>
            </div>

            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80"
                alt="Sunglasses"
              />
              <h3>Retro Shades</h3>
              <p>$59</p>
              <button className="btn">Add to Cart</button>
            </div>

            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1606813902599-6e9e2eeb7f03?auto=format&fit=crop&w=400&q=80"
                alt="Backpack"
              />
              <h3>Leather Backpack</h3>
              <p>$150</p>
              <button className="btn">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default App;
