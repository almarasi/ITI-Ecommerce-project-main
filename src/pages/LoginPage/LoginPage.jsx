import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. user@example.com).';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    if (!validateForm()) {
      return;
    }

    const res = login(email, password);
    if (!res.success) {
      setServerError(res.message);
    } else {
      navigate('/');
    }
  };

  const handleAdminDemo = () => {
    // Admin demo account pre-seeded in AuthContext
    login('admin@shopvibe.com', 'admin123');
    navigate('/admin');
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="bg-white rounded-4 shadow border p-4 p-md-5">
            <div className="text-center mb-4">
              <div
                className="rounded-circle bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center mb-2"
                style={{ width: '60px', height: '60px' }}
              >
                <i className="bi bi-person-circle fs-2"></i>
              </div>
              <h3 className="fw-bold">Sign In to Your Account</h3>
              <p className="text-muted small">Access your cart, wishlist, and past orders</p>
            </div>

            {serverError && (
              <div className="alert alert-danger rounded-3 p-3 small mb-3 border-danger">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Email */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Email Address</label>
                <div className="input-group has-validation">
                  <span className="input-group-text bg-light"><i className="bi bi-envelope"></i></span>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    required
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="form-label small fw-semibold text-muted">Password</label>
                <div className="input-group has-validation">
                  <span className="input-group-text bg-light"><i className="bi bi-lock"></i></span>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                    }}
                    required
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
              </div>

              <button type="submit" className="btn btn-primary-custom w-100 py-2 rounded-pill fw-bold mb-3">
                Sign In
              </button>
            </form>

            <div className="text-center my-3 text-muted small position-relative">
              <hr />
              <span className="bg-white px-2 position-relative" style={{ top: '-22px' }}>Admin Quick Access</span>
            </div>

            <button className="btn btn-outline-dark btn-sm w-100 rounded-pill py-2" onClick={handleAdminDemo}>
              <i className="bi bi-shield-lock me-1"></i> Admin Demo Login
            </button>

            <div className="text-center small text-muted mt-4 pt-2 border-top">
              Don't have an account yet?{' '}
              <Link to="/register" className="fw-bold text-primary text-decoration-none">
                Register Here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
