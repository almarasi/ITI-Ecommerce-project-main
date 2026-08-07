import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import './ThankYouPage.css';

const ThankYouPage = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="bg-white rounded-4 shadow-sm border p-5 text-center mb-4">
            <div
              className="rounded-circle bg-success text-white d-inline-flex align-items-center justify-content-center mb-3 shadow"
              style={{ width: '80px', height: '80px' }}
            >
              <i className="bi bi-check-lg display-4"></i>
            </div>

            <h2 className="fw-bold text-success mb-2">Thank You for Your Order!</h2>
            <p className="text-muted lead fs-6 mb-4">
              Your order has been placed successfully and is currently being processed.
            </p>

            <div className="bg-light p-4 rounded-4 text-start mb-4 border">
              <div className="row g-3">
                <div className="col-sm-6">
                  <small className="text-muted d-block">Order Number</small>
                  <strong className="text-dark fs-5">{order.orderId}</strong>
                </div>
                <div className="col-sm-6">
                  <small className="text-muted d-block">Order Date</small>
                  <strong className="text-dark fs-5">{order.date}</strong>
                </div>
                <div className="col-sm-6">
                  <small className="text-muted d-block">Deliver To</small>
                  <span className="fw-medium text-dark">{order.shippingAddress.fullName}</span>
                  <div className="small text-muted">{order.shippingAddress.address}, {order.shippingAddress.city}</div>
                </div>
                <div className="col-sm-6">
                  <small className="text-muted d-block">Total Paid</small>
                  <strong className="text-primary fs-4">${order.total.toFixed(2)}</strong>
                </div>
              </div>
            </div>

            {/* Order Items list */}
            <div className="text-start mb-4">
              <h6 className="fw-bold mb-3">Order Items</h6>
              <div className="list-group list-group-flush rounded-3 border">
                {order.items.map(({ product, quantity }) => (
                  <div key={product.id} className="list-group-item d-flex align-items-center justify-content-between py-3">
                    <div className="d-flex align-items-center gap-3">
                      <img src={product.image} alt={product.title} width="48" height="48" style={{ objectFit: 'contain' }} />
                      <div>
                        <div className="fw-semibold text-truncate" style={{ maxWidth: '150px' }}>{product.title}</div>
                        <small className="text-muted">Qty: {quantity}</small>
                      </div>
                    </div>
                    <div className="fw-bold">${(product.price * quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="d-flex justify-content-center gap-3">
              <Link to="/" className="btn btn-primary-custom rounded-pill px-4 py-2">
                Continue Shopping <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;
