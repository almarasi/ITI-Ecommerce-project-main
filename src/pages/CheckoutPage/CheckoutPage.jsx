import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const {
    cart,
    getCartTotal,
    clearCart,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    getDiscountAmount,
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExp: '',
    cardCvc: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const subtotal = getCartTotal();
  const discount = getDiscountAmount();
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 9.99;
  const total = Math.max(0, subtotal + shipping - discount);

  // Redirect to cart if empty (only when not in middle of submitting order)
  useEffect(() => {
    if (cart.length === 0 && !isSubmitting) {
      navigate('/cart');
    }
  }, [cart.length, isSubmitting, navigate]);

  const handleApplyPromo = (e) => {
    e?.preventDefault();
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

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const expRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters.';
    }

    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Valid email address is required.';
    }

    if (!formData.address.trim() || formData.address.trim().length < 5) {
      newErrors.address = 'Street address must be at least 5 characters.';
    }

    if (!formData.city.trim() || formData.city.trim().length < 2) {
      newErrors.city = 'City name is required.';
    }

    if (!formData.postalCode.trim() || formData.postalCode.trim().length < 4) {
      newErrors.postalCode = 'Valid postal / zip code is required.';
    }

    if (formData.paymentMethod === 'card') {
      const cleanCard = formData.cardNumber.replace(/\s+/g, '');
      if (!cleanCard || cleanCard.length < 15 || cleanCard.length > 16 || isNaN(cleanCard)) {
        newErrors.cardNumber = 'Card number must be 15-16 digits.';
      }

      if (!formData.cardExp.trim() || !expRegex.test(formData.cardExp.trim())) {
        newErrors.cardExp = 'Expiration date must be in MM/YY format (e.g. 12/28).';
      }

      const cleanCvc = formData.cardCvc.trim();
      if (!cleanCvc || cleanCvc.length < 3 || cleanCvc.length > 4 || isNaN(cleanCvc)) {
        newErrors.cardCvc = 'CVC must be 3 or 4 digits.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const orderSummary = {
      orderId: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString(),
      items: structuredClone(cart),
      subtotal: subtotal,
      shipping: shipping,
      discount: discount,
      promoCode: appliedPromo?.code || null,
      total: total,
      shippingAddress: { ...formData },
    };

    // Simulate order placement delay then navigate smoothly
    setTimeout(() => {
      clearCart();
      navigate('/thank-you', { state: { order: orderSummary }, replace: true });
    }, 800);
  };

  if (cart.length === 0 && !isSubmitting) {
    return null;
  }

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
        <i className="bi bi-shield-check text-success"></i>
        Checkout & Order Placement
      </h3>

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-4">
          {/* Left Column: Form Details */}
          <div className="col-lg-8">
            {/* Shipping Information */}
            <div className="bg-white rounded-4 shadow-sm border p-4 mb-4">
              <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-geo-alt text-primary"></i> 1. Shipping Address
              </h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold text-muted">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                  {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold text-muted">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold text-muted">Street Address</label>
                  <input
                    type="text"
                    name="address"
                    className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                    placeholder="123 Main Street, Apt 4B"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                  {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold text-muted">City</label>
                  <input
                    type="text"
                    name="city"
                    className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                    placeholder="New York"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                  {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold text-muted">Postal / Zip Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    className={`form-control ${errors.postalCode ? 'is-invalid' : ''}`}
                    placeholder="10001"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                  />
                  {errors.postalCode && <div className="invalid-feedback">{errors.postalCode}</div>}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-4 shadow-sm border p-4">
              <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-credit-card text-primary"></i> 2. Payment Details
              </h5>

              <div className="d-flex gap-3 mb-4">
                <div className="form-check border p-3 rounded-3 flex-grow-1">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="paymentMethod"
                    id="card"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  <label className="form-check-label fw-medium ms-2" htmlFor="card">
                    <i className="bi bi-credit-card-2-front me-2"></i> Credit Card
                  </label>
                </div>
                <div className="form-check border p-3 rounded-3 flex-grow-1">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="paymentMethod"
                    id="cod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  <label className="form-check-label fw-medium ms-2" htmlFor="cod">
                    <i className="bi bi-cash-stack me-2"></i> Cash on Delivery
                  </label>
                </div>
              </div>

              {formData.paymentMethod === 'card' && (
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-muted">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      className={`form-control ${errors.cardNumber ? 'is-invalid' : ''}`}
                      placeholder="4532 8901 2345 8921"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                    />
                    {errors.cardNumber && <div className="invalid-feedback">{errors.cardNumber}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Expiration Date (MM/YY)</label>
                    <input
                      type="text"
                      name="cardExp"
                      className={`form-control ${errors.cardExp ? 'is-invalid' : ''}`}
                      placeholder="12/28"
                      value={formData.cardExp}
                      onChange={handleChange}
                      required
                    />
                    {errors.cardExp && <div className="invalid-feedback">{errors.cardExp}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">CVC Code</label>
                    <input
                      type="text"
                      name="cardCvc"
                      className={`form-control ${errors.cardCvc ? 'is-invalid' : ''}`}
                      placeholder="123"
                      value={formData.cardCvc}
                      onChange={handleChange}
                      required
                    />
                    {errors.cardCvc && <div className="invalid-feedback">{errors.cardCvc}</div>}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div className="col-lg-4">
            <div className="bg-white rounded-4 shadow-sm border p-4 sticky-top" style={{ top: '100px' }}>
              <h5 className="fw-bold mb-3">Order Items ({cart.length})</h5>

              <div className="mb-3 overflow-auto" style={{ maxHeight: '250px' }}>
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} className="d-flex align-items-center gap-3 py-2 border-bottom">
                    <img src={product.image} alt={product.title} width="40" height="40" style={{ objectFit: 'contain' }} />
                    <div className="flex-grow-1 text-truncate">
                      <div className="small fw-semibold text-truncate">{product.title}</div>
                      <small className="text-muted">Qty: {quantity}</small>
                    </div>
                    <div className="fw-bold small">${(product.price * quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-between mb-2 text-muted small">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 text-muted small">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-success fw-bold">FREE</span> : `$${shipping.toFixed(2)}`}</span>
              </div>

              {discount > 0 && (
                <div className="d-flex justify-content-between mb-2 text-success small">
                  <span>Discount Promo ({appliedPromo?.code})</span>
                  <span className="fw-bold">-${discount.toFixed(2)}</span>
                </div>
              )}

              {/* Promo Code section on Checkout */}
              <div className="my-3 pt-2 border-top">
                <label className="form-label small fw-semibold text-muted mb-1">Promo Code</label>
                {appliedPromo ? (
                  <div className="bg-light p-2 rounded-3 border d-flex align-items-center justify-content-between">
                    <div>
                      <span className="badge bg-success me-1">{appliedPromo.code}</span>
                      <small className="text-muted">({appliedPromo.label})</small>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-danger text-decoration-none p-0 small fw-semibold"
                      onClick={handleRemovePromo}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="input-group input-group-sm">
                    <input
                      type="text"
                      className="form-control text-uppercase"
                      placeholder="e.g. SAVE10"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                    <button className="btn btn-outline-primary" type="button" onClick={handleApplyPromo}>
                      Apply
                    </button>
                  </div>
                )}
                {promoError && <small className="text-danger mt-1 d-block small">{promoError}</small>}
                {promoSuccess && <small className="text-success mt-1 d-block small">{promoSuccess}</small>}
              </div>

              <hr className="my-2" />
              <div className="d-flex justify-content-between mb-4 fs-5 fw-bold">
                <span>Total Due</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary-custom w-100 py-3 rounded-pill fw-bold fs-6 d-flex align-items-center justify-content-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm"></span> Processing Order...
                  </>
                ) : (
                  <>
                    <i className="bi bi-lock-fill"></i> Place Order (${total.toFixed(2)})
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
