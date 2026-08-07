import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-auto pt-5 pb-4">
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="rounded-3 bg-primary text-white d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                <i className="bi bi-bag-heart-fill fs-5"></i>
              </div>
              <span className="fs-4 fw-bold text-white">ShopVibe</span>
            </div>
            <p className="text-secondary small">
              Your one-stop destination for premium products, electronics, jewelry, and fashion. Built with React, Vite, and Bootstrap.
            </p>
            <div className="d-flex gap-3 fs-5">
              <a href="#facebook" className="text-secondary hover-white"><i className="bi bi-facebook"></i></a>
              <a href="#twitter" className="text-secondary hover-white"><i className="bi bi-twitter-x"></i></a>
              <a href="#instagram" className="text-secondary hover-white"><i className="bi bi-instagram"></i></a>
              <a href="#github" className="text-secondary hover-white"><i className="bi bi-github"></i></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-secondary text-decoration-none hover-white">Home Catalog</Link></li>
              <li><Link to="/cart" className="text-secondary text-decoration-none hover-white">Shopping Cart</Link></li>
              <li><Link to="/wishlist" className="text-secondary text-decoration-none hover-white">My Wishlist</Link></li>
              <li><Link to="/login" className="text-secondary text-decoration-none hover-white">User Account</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Customer Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><a href="#faq" className="text-secondary text-decoration-none hover-white">Help Center & FAQ</a></li>
              <li><a href="#shipping" className="text-secondary text-decoration-none hover-white">Shipping & Delivery</a></li>
              <li><a href="#returns" className="text-secondary text-decoration-none hover-white">Returns & Exchanges</a></li>
              <li><a href="#privacy" className="text-secondary text-decoration-none hover-white">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Subscribe</h6>
            <p className="text-secondary small">Get the latest deals and product updates right in your inbox.</p>
            <form onSubmit={(e) => e.preventDefault()} className="d-flex gap-2">
              <input type="email" className="form-control form-control-sm bg-dark text-white border-secondary" placeholder="Enter your email" />
              <button className="btn btn-primary btn-sm px-3" type="submit">Join</button>
            </form>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center small text-secondary">
          <p className="mb-0">&copy; {new Date().getFullYear()} ShopVibe Inc. All rights reserved.</p>
          <div className="d-flex gap-3 mt-2 mt-sm-0">
            <span>Built with React + Vite</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
