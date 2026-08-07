import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { getCartCount, getCartTotal } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const cartCount = getCartCount();
  const wishlistCount = wishlist.length;

  const handleLogout = () => {
    closeNav();
    logout();
    navigate('/login');
  };

  const closeNav = () => {
    const navbarContent = document.getElementById('navbarContent');
    if (navbarContent && navbarContent.classList.contains('show')) {
      navbarContent.classList.remove('show');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/" onClick={closeNav}>
          <div
            className="rounded-3 bg-primary text-white d-flex align-items-center justify-content-center"
            style={{ width: '38px', height: '38px' }}
          >
            <i className="bi bi-bag-heart-fill fs-5"></i>
          </div>
          <span className="brand-title">ShopVibe</span>
        </Link>

        {/* Toggler for Mobile */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list fs-2"></i>
        </button>

        {/* Navbar Links & Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-lg-2">
            <li className="nav-item">
              <NavLink onClick={closeNav} className={({ isActive }) => `nav-link fw-medium ${isActive ? 'text-primary active' : 'text-dark'}`} to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink onClick={closeNav} className={({ isActive }) => `nav-link fw-medium ${isActive ? 'text-primary active' : 'text-dark'}`} to="/wishlist">
                Wishlist
              </NavLink>
            </li>
            {user?.role === 'admin' && (
              <li className="nav-item">
                <NavLink onClick={closeNav} className={({ isActive }) => `nav-link fw-medium ${isActive ? 'text-primary active' : 'text-dark'}`} to="/admin">
                  <i className="bi bi-speedometer2 me-1"></i> Admin Panel
                </NavLink>
              </li>
            )}
          </ul>

          {/* Right Action Icons */}
          <div className="d-flex align-items-center gap-3">
            {/* Wishlist Button */}
            <Link onClick={closeNav} to="/wishlist" className="btn btn-light rounded-circle position-relative p-2 text-dark shadow-sm" title="Wishlist">
              <i className="bi bi-heart fs-5"></i>
              {wishlistCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <Link onClick={closeNav} to="/cart" className="btn btn-light rounded-pill px-3 py-2 text-dark shadow-sm d-flex align-items-center gap-2" title="Cart">
              <div className="position-relative">
                <i className="bi bi-cart3 fs-5"></i>
                {cartCount > 0 && (
                  <span className="cart-badge badge rounded-pill bg-primary">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="fw-semibold text-primary d-none d-sm-inline">
                ${getCartTotal().toFixed(2)}
              </span>
            </Link>

            {/* User Profile / Auth */}
            {isAuthenticated ? (
              <div className="dropdown">
                <button
                  className="btn btn-light rounded-pill p-1 d-flex align-items-center gap-2 border shadow-sm dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="rounded-circle"
                    width="32"
                    height="32"
                  />
                  <span className="fw-medium me-1 d-none d-md-inline">{user.name}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 rounded-3 mt-2">
                  <li className="px-3 py-2 border-bottom">
                    <div className="fw-semibold">{user.name}</div>
                    <small className="text-muted">{user.email}</small>
                  </li>
                  {user.role === 'admin' && (
                    <li>
                      <Link onClick={closeNav} className="dropdown-item py-2" to="/admin">
                        <i className="bi bi-gear me-2"></i> Admin Dashboard
                      </Link>
                    </li>
                  )}
                  <li>
                    <button className="dropdown-item py-2 text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link onClick={closeNav} to="/login" className="btn btn-outline-primary rounded-pill px-3">
                  Log In
                </Link>
                <Link onClick={closeNav} to="/register" className="btn btn-primary-custom rounded-pill px-3">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
