import React from "react";
import "../Styles/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to I Win Enterprises</h1>
        <p className="hero-subtitle">
          Your trusted destination for the latest laptops, accessories, and unbeatable deals.
        </p>
        <a href="#products" className="hero-btn">
          Shop Now
        </a>
      </div>

      <div className="hero-image">
        <img 
          src="/images/laptop-hero.png" 
          alt="Laptop showcase" 
        />
      </div>
    </section>
  );
};

export default HeroSection;
