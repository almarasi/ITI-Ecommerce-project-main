import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import './WishlistPage.css';

const WishlistPage = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    toggleWishlist(product);
  };

  if (wishlist.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="bg-white rounded-4 shadow-sm p-5 border my-4">
          <div className="display-1 text-danger opacity-75 mb-3">
            <i className="bi bi-heart-break"></i>
          </div>
          <h3 className="fw-bold mb-2">Your Wishlist is Empty</h3>
          <p className="text-muted mb-4">You haven't saved any items for later yet. Explore products and click the heart icon!</p>
          <Link to="/" className="btn btn-primary-custom rounded-pill px-4 py-2">
            Discover Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h3 className="fw-bold mb-0 d-flex align-items-center gap-2">
          <i className="bi bi-heart-fill text-danger"></i>
          My Wishlist ({wishlist.length} saved items)
        </h3>
      </div>

      <div className="row g-4">
        {wishlist.map((product) => (
          <div key={product.id} className="col-xl-3 col-lg-4 col-md-6">
            <div className="card h-100 border rounded-4 shadow-sm overflow-hidden p-3 bg-white d-flex flex-column position-relative">
              {/* Remove icon */}
              <button
                className="btn btn-light btn-sm rounded-circle position-absolute top-0 end-0 m-3 text-muted"
                onClick={() => toggleWishlist(product)}
                title="Remove"
              >
                <i className="bi bi-x-lg"></i>
              </button>

              <Link to={`/product/${product.id}`} className="text-center p-3 mb-2" style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={product.image} alt={product.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </Link>

              <div className="d-flex flex-column flex-grow-1">
                <span className="badge-category mb-2 align-self-start">{product.category}</span>
                <h6 className="fw-semibold text-truncate mb-2">{product.title}</h6>
                <div className="fs-5 fw-bold text-primary mb-3">${Number(product.price).toFixed(2)}</div>

                <div className="mt-auto d-flex gap-2">
                  <button
                    className="btn btn-primary-custom btn-sm flex-grow-1 rounded-pill d-flex align-items-center justify-content-center gap-1"
                    onClick={() => handleMoveToCart(product)}
                  >
                    <i className="bi bi-cart-plus"></i> Move to Cart
                  </button>
                  <Link to={`/product/${product.id}`} className="btn btn-outline-secondary btn-sm rounded-circle p-2" title="Details">
                    <i className="bi bi-eye"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
