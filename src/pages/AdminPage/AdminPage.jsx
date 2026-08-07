import React, { useState, useEffect } from 'react';
import productService from '../../api/productService';
import { useAuth } from '../../context/AuthContext';
import './AdminPage.css';

const AdminPage = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  // Modal / Form state
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
  });

  const [formErrors, setFormErrors] = useState({});
  const [alertMsg, setAlertMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsData, categoriesData] = await Promise.all([
          productService.getAllProducts(),
          productService.getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        console.error('Error fetching admin data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (!user || user.role !== 'admin') {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-warning rounded-4 p-5">
          <i className="bi bi-shield-lock display-3 text-warning mb-3 d-block"></i>
          <h4>Admin Access Required</h4>
          <p className="text-muted">You must be logged in as an administrator to view this page.</p>
          <p className="small text-muted">Tip: Go to Login page and click <strong>"Admin Demo Login"</strong></p>
        </div>
      </div>
    );
  }

  const showAlert = (msg) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(''), 4000);
  };

  const validateAdminForm = () => {
    const errors = {};
    const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;

    if (!formData.title.trim() || formData.title.trim().length < 3) {
      errors.title = 'Title must be at least 3 characters.';
    }

    if (!formData.price || parseFloat(formData.price) <= 0 || isNaN(formData.price)) {
      errors.price = 'Price must be a positive number greater than 0.';
    }

    if (!formData.image.trim() || !urlRegex.test(formData.image.trim())) {
      errors.image = 'Valid image URL is required.';
    }

    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters long.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenAdd = () => {
    setIsEditing(false);
    setFormErrors({});
    setFormData({
      title: '',
      price: '',
      description: '',
      category: categories[0] || 'electronics',
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    });
    setShowModal(true);
  };

  const handleOpenEdit = (product) => {
    setIsEditing(true);
    setCurrentId(product.id);
    setFormErrors({});
    setFormData({
      title: product.title,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(id);
        setProducts((prev) => prev.filter((p) => p.id !== id));
        showAlert('Product deleted successfully (mock API).');
      } catch (err) {
        console.error(err);
        showAlert('Failed to delete product.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAdminForm()) {
      return;
    }

    const productPayload = {
      title: formData.title,
      price: parseFloat(formData.price),
      description: formData.description,
      category: formData.category,
      image: formData.image,
    };

    try {
      if (isEditing) {
        await productService.updateProduct(currentId, productPayload);
        setProducts((prev) =>
          prev.map((p) => (p.id === currentId ? { ...p, ...productPayload } : p))
        );
        showAlert('Product updated successfully!');
      } else {
        const newProduct = await productService.createProduct(productPayload);
        const addedProduct = {
          ...productPayload,
          id: newProduct.id || Date.now(),
          rating: { rate: 5.0, count: 1 },
        };
        setProducts((prev) => [addedProduct, ...prev]);
        showAlert('Product created successfully!');
      }
      setShowModal(false);
    } catch (err) {
      console.error(err);
      showAlert('Operation failed. Please try again.');
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1 d-flex align-items-center gap-2">
            <i className="bi bi-speedometer2 text-primary"></i> Admin Dashboard
          </h3>
          <p className="text-muted small mb-0">Manage product inventory, add new items, or edit existing listings.</p>
        </div>
        <button className="btn btn-primary-custom rounded-pill px-4" onClick={handleOpenAdd}>
          <i className="bi bi-plus-lg me-1"></i> Add New Product
        </button>
      </div>

      {alertMsg && (
        <div className="alert alert-success alert-dismissible fade show rounded-4" role="alert">
          <i className="bi bi-check-circle-fill me-2"></i>
          {alertMsg}
          <button type="button" className="btn-close" onClick={() => setAlertMsg('')}></button>
        </div>
      )}

      {/* Product Table */}
      <div className="bg-white rounded-4 shadow-sm border overflow-hidden">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <div className="text-muted mt-2">Loading catalog...</div>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="bg-light text-muted small text-uppercase">
                <tr>
                  <th className="py-3 ps-4">ID</th>
                  <th className="py-3">Product</th>
                  <th className="py-3">Category</th>
                  <th className="py-3">Price</th>
                  <th className="py-3 text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="ps-4 fw-bold text-muted">#{product.id}</td>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.title}
                          width="40"
                          height="40"
                          className="rounded p-1 bg-light border"
                          style={{ objectFit: 'contain' }}
                        />
                        <span className="fw-semibold text-dark text-truncate" style={{ maxWidth: '300px' }}>
                          {product.title}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="badge-category">{product.category}</span>
                    </td>
                    <td className="fw-bold text-primary">${Number(product.price).toFixed(2)}</td>
                    <td className="text-end pe-4">
                      <button
                        className="btn btn-outline-primary btn-sm me-2 rounded-pill px-3"
                        onClick={() => handleOpenEdit(product)}
                      >
                        <i className="bi bi-pencil me-1"></i> Edit
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm rounded-pill px-3"
                        onClick={() => handleDelete(product.id)}
                      >
                        <i className="bi bi-trash me-1"></i> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content rounded-4 border-0 shadow">
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold">
                  {isEditing ? 'Edit Product Details' : 'Add New Product'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit} noValidate>
                <div className="modal-body p-4">
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Product Title</label>
                      <input
                        type="text"
                        className={`form-control ${formErrors.title ? 'is-invalid' : ''}`}
                        required
                        value={formData.title}
                        onChange={(e) => {
                          setFormData({ ...formData, title: e.target.value });
                          if (formErrors.title) setFormErrors({ ...formErrors, title: '' });
                        }}
                      />
                      {formErrors.title && <div className="invalid-feedback">{formErrors.title}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Price ($ USD)</label>
                      <input
                        type="number"
                        step="0.01"
                        className={`form-control ${formErrors.price ? 'is-invalid' : ''}`}
                        required
                        value={formData.price}
                        onChange={(e) => {
                          setFormData({ ...formData, price: e.target.value });
                          if (formErrors.price) setFormErrors({ ...formErrors, price: '' });
                        }}
                      />
                      {formErrors.price && <div className="invalid-feedback">{formErrors.price}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Category</label>
                      <select
                        className="form-select"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Image URL</label>
                      <input
                        type="url"
                        className={`form-control ${formErrors.image ? 'is-invalid' : ''}`}
                        required
                        value={formData.image}
                        onChange={(e) => {
                          setFormData({ ...formData, image: e.target.value });
                          if (formErrors.image) setFormErrors({ ...formErrors, image: '' });
                        }}
                      />
                      {formErrors.image && <div className="invalid-feedback">{formErrors.image}</div>}
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Description</label>
                      <textarea
                        className={`form-control ${formErrors.description ? 'is-invalid' : ''}`}
                        rows="3"
                        required
                        value={formData.description}
                        onChange={(e) => {
                          setFormData({ ...formData, description: e.target.value });
                          if (formErrors.description) setFormErrors({ ...formErrors, description: '' });
                        }}
                      ></textarea>
                      {formErrors.description && <div className="invalid-feedback">{formErrors.description}</div>}
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-top-0 pt-0">
                  <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary-custom rounded-pill px-4">
                    {isEditing ? 'Save Changes' : 'Create Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
