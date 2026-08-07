import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartPage.css';

const CartPage = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    getDiscountAmount,
  } = useCart();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const subtotal = getCartTotal();
  const discount = getDiscountAmount();
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 9.99;
  const total = Math.max(0, subtotal + shipping - discount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    const res = applyPromoCode(promoInput);
    if (res.success) {
      setPromoSuccess(res.message);
      setPromoInput('');
    } else {
      setPromoError(res.message);
    }
  };

  const handleRemovePromo = () => {
    removePromoCode();
    setPromoError('');
    setPromoSuccess('');
  };

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="bg-white rounded-4 shadow-sm p-5 border my-4">
          <div className="display-1 text-muted mb-3">
            <i className="bi bi-cart-x"></i>
          </div>
          <h3 className="fw-bold mb-2">Your Shopping Cart is Empty</h3>
          <p className="text-muted mb-4">Looks like you haven't added any products to your cart yet.</p>
          <Link to="/" className="btn btn-primary-custom rounded-pill px-4 py-2 fs-6">
            Start Shopping Now <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
        <i className="bi bi-cart3 text-primary"></i>
        Shopping Cart ({cart.length} items)
      </h3>

      <div className="row g-4">
        {/* Left Column: Cart Items Table */}
        <div className="col-lg-8">
          <div className="bg-white rounded-4 shadow-sm border overflow-hidden mb-3">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="bg-light text-muted small text-uppercase">
                  <tr>
                    <th className="py-3 ps-4">Product</th>
                    <th className="py-3 text-center">Price</th>
                    <th className="py-3 text-center">Quantity</th>
                    <th className="py-3 text-end pe-4">Total</th>
                    <th className="py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(({ product, quantity }) => (
                    <tr key={product.id}>
                      <td className="ps-4 py-3">
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.title}
                            width="60"
                            height="60"
                            className="rounded-3 p-1 bg-light border"
                            style={{ objectFit: 'contain' }}
                          />
                          <div>
                            <Link to={`/product/${product.id}`} className="fw-semibold text-dark text-decoration-none d-block text-truncate" style={{ maxWidth: '220px' }}>
                              {product.title}
                            </Link>
                            <small className="text-muted">{product.category}</small>
                          </div>
                        </div>
                      </td>

                      <td className="text-center fw-medium">
                        ${Number(product.price).toFixed(2)}
                      </td>

                      <td className="text-center">
                        <div className="input-group input-group-sm mx-auto" style={{ width: '110px' }}>
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                          >
                            -
                          </button>
                          <span className="form-control text-center fw-bold bg-white">
                            {quantity}
                          </span>
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td className="text-end pe-4 fw-bold text-primary">
                        ${(product.price * quantity).toFixed(2)}
                      </td>

                      <td className="pe-3 text-end">
                        <button
                          className="btn btn-link text-danger p-0"
                          onClick={() => removeFromCart(product.id)}
                          title="Remove item"
                        >
                          <i className="bi bi-trash fs-5"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <Link to="/" className="btn btn-outline-secondary rounded-pill">
              <i className="bi bi-arrow-left me-1"></i> Continue Shopping
            </Link>
            <button className="btn btn-outline-danger rounded-pill" onClick={clearCart}>
              <i className="bi bi-trash me-1"></i> Clear Cart
            </button>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="col-lg-4">
          <div className="bg-white rounded-4 shadow-sm border p-4">
            <h5 className="fw-bold mb-4">Order Summary</h5>

            <div className="d-flex justify-content-between mb-3 text-muted">
              <span>Subtotal</span>
              <span className="fw-semibold text-dark">${subtotal.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-3 text-muted">
              <span>Estimated Shipping</span>
              <span className="fw-semibold text-dark">
                {shipping === 0 ? <span className="text-success fw-bold">FREE</span> : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            {discount > 0 && (
              <div className="d-flex justify-content-between mb-3 text-success">
                <span>Discount Promo</span>
                <span className="fw-bold">-${discount.toFixed(2)}</span>
              </div>
            )}

            <hr />

            {/* Promo Code Input */}
            <div className="mb-4">
              <label className="form-label small fw-semibold text-muted">Promo Code</label>
              {appliedPromo ? (
                <div className="bg-light p-2 px-3 rounded-3 border d-flex align-items-center justify-content-between">
                  <div>
                    <span className="badge bg-success me-2">{appliedPromo.code}</span>
                    <small className="text-muted">({appliedPromo.label})</small>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-link text-danger text-decoration-none p-0 fw-semibold"
                    onClick={handleRemovePromo}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo}>
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control text-uppercase"
                      placeholder="e.g. SAVE10"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                    <button className="btn btn-outline-primary" type="submit">
                      Apply
                    </button>
                  </div>
                </form>
              )}
              {promoError && <small className="text-danger mt-1 d-block">{promoError}</small>}
              {promoSuccess && <small className="text-success mt-1 d-block">{promoSuccess}</small>}
            </div>

            <div className="d-flex justify-content-between mb-4 fs-5 fw-bold">
              <span>Total Amount</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>

            <button
              className="btn btn-primary-custom w-100 py-3 rounded-pill fw-bold fs-6 d-flex align-items-center justify-content-center gap-2"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
