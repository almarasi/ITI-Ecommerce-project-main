import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import productService from '../../api/productService';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './ProductDetailsPage.css';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product details:', err);
        setError('Product not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="row g-5 align-items-center">
          <div className="col-md-6">
            <div className="skeleton rounded-4" style={{ height: '400px' }}></div>
          </div>
          <div className="col-md-6">
            <div className="skeleton mb-3" style={{ height: '32px', width: '60%' }}></div>
            <div className="skeleton mb-4" style={{ height: '24px', width: '30%' }}></div>
            <div className="skeleton mb-3" style={{ height: '100px' }}></div>
            <div className="skeleton" style={{ height: '48px', width: '50%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-warning rounded-4 p-4 d-inline-block">
          <i className="bi bi-exclamation-circle fs-1 text-warning mb-2 d-block"></i>
          <h4>{error || 'Product unavailable.'}</h4>
          <button className="btn btn-primary-custom rounded-pill mt-3" onClick={() => navigate('/')}>
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const isLiked = isInWishlist(product.id);
  const rating = product.rating?.rate || 4.5;
  const ratingCount = product.rating?.count || 120;

  return (
    <div className="container py-5">
      {/* Breadcrumb Navigation */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
          <li className="breadcrumb-item text-capitalize">{product.category}</li>
          <li className="breadcrumb-item active text-truncate" style={{ maxWidth: '200px' }}>{product.title}</li>
        </ol>
      </nav>

      {/* Product Detail Card */}
      <div className="bg-white rounded-4 shadow-sm border p-4 p-md-5">
        <div className="row g-5 align-items-center">
          {/* Left Column: Image */}
          <div className="col-lg-6 text-center">
            <div className="p-4 bg-light rounded-4 d-flex align-items-center justify-content-center" style={{ height: '400px' }}>
              <img
                src={product.image}
                alt={product.title}
                className="img-fluid"
                style={{ maxHeight: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>

          {/* Right Column: Information */}
          <div className="col-lg-6">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="badge-category">{product.category}</span>
              <div className="d-flex align-items-center text-warning gap-1 fs-6">
                <i className="bi bi-star-fill"></i>
                <span className="fw-bold text-dark me-1">{rating}</span>
                <span className="text-muted">({ratingCount} reviews)</span>
              </div>
            </div>

            <h2 className="fw-bold mb-3">{product.title}</h2>

            <div className="d-flex align-items-baseline gap-3 mb-4">
              <span className="display-6 fw-bold text-primary">${Number(product.price).toFixed(2)}</span>
              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2">
                In Stock & Ready to Ship
              </span>
            </div>

            <p className="text-muted lead fs-6 mb-4" style={{ lineHeight: '1.7' }}>
              {product.description}
            </p>

            <hr className="my-4" />

            {/* Quantity and Actions */}
            <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
              <label className="fw-semibold text-muted mb-0 me-2">Quantity:</label>
              <div className="input-group" style={{ width: '130px' }}>
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  -
                </button>
                <input
                  type="number"
                  className="form-control text-center fw-bold"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                />
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3">
              <button
                onClick={() => addToCart(product, quantity)}
                className="btn btn-primary-custom btn-lg rounded-pill flex-grow-1 d-flex align-items-center justify-content-center gap-2"
              >
                <i className="bi bi-cart-plus fs-5"></i>
                Add to Shopping Cart
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`btn btn-lg rounded-circle border ${isLiked ? 'btn-danger text-white' : 'btn-outline-danger'}`}
                style={{ width: '52px', height: '52px' }}
                title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <i className={`bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'}`}></i>
              </button>
            </div>

            {/* Features Guarantee */}
            <div className="row g-3 mt-4 pt-4 border-top text-center text-sm-start">
              <div className="col-sm-4">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-truck fs-4 text-primary"></i>
                  <div className="small">
                    <div className="fw-bold">Free Delivery</div>
                    <div className="text-muted">On orders over $50</div>
                  </div>
                </div>
              </div>
              <div className="col-sm-4">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-shield-check fs-4 text-primary"></i>
                  <div className="small">
                    <div className="fw-bold">2 Year Warranty</div>
                    <div className="text-muted">100% Guaranteed</div>
                  </div>
                </div>
              </div>
              <div className="col-sm-4">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-arrow-counterclockwise fs-4 text-primary"></i>
                  <div className="small">
                    <div className="fw-bold">30 Days Return</div>
                    <div className="text-muted">Hassle free</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
