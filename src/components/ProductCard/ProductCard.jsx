import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isLiked = isInWishlist(product.id);

  const rating = product.rating?.rate || 4.5;
  const ratingCount = product.rating?.count || 120;

  return (
    <div className="product-card">
      {/* Wishlist Button Overlay */}
      <button
        className={`wishlist-btn-overlay ${isLiked ? 'active' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <i className={`bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'}`}></i>
      </button>

      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="product-img-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="product-img"
          loading="lazy"
        />
      </Link>

      {/* Card Content */}
      <div className="p-3 d-flex flex-column flex-grow-1">
        {/* Category & Rating */}
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="badge-category text-truncate" style={{ maxWidth: '140px' }}>
            {product.category}
          </span>
          <div className="d-flex align-items-center text-warning small gap-1">
            <i className="bi bi-star-fill"></i>
            <span className="fw-semibold text-dark">{rating}</span>
            <span className="text-muted">({ratingCount})</span>
          </div>
        </div>

        {/* Title */}
        <h6 className="fw-semibold mb-2" style={{ height: '2.8rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          <Link to={`/product/${product.id}`} className="text-decoration-none text-dark hover-primary">
            {product.title}
          </Link>
        </h6>

        {/* Price & Action */}
        <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
          <div>
            <small className="text-muted d-block">Price</small>
            <span className="fs-5 fw-bold text-primary">${Number(product.price).toFixed(2)}</span>
          </div>

          <div className="d-flex gap-1">
            <Link
              to={`/product/${product.id}`}
              className="btn btn-outline-secondary btn-sm rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: '38px', height: '38px' }}
              title="View Details"
            >
              <i className="bi bi-eye"></i>
            </Link>
            <button
              onClick={() => addToCart(product)}
              className="btn btn-primary-custom btn-sm rounded-pill d-flex align-items-center gap-1"
              title="Add to Cart"
            >
              <i className="bi bi-cart-plus fs-6"></i>
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
