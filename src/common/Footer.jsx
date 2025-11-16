import React from "react";
import "../css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* 1️⃣ About Section */}
        <div className="footer-col">
          <h3 className="footer-title">MyMovieZone</h3>
          <p>
            Watch trending movies, web series, and explore endless entertainment.
          </p>

          <div className="footer-social">
            <a href="#"><i className="fa-brands fa-facebook"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
            <a href="#"><i className="fa-brands fa-youtube"></i></a>
            <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
          </div>
        </div>

        {/* 2️⃣ Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Movies</a></li>
            <li><a href="#">Web Series</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* 3️⃣ Customer Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Report Issue</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* 4️⃣ Search Box */}
        <div className="footer-col">
          <h4>Search Movies</h4>
          <input type="text" placeholder="Search here..." className="footer-search" />
          <button className="footer-btn">Search</button>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} MyMovieZone. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
