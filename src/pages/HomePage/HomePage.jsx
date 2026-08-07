import React, { useState, useEffect, useMemo } from 'react';
import productService from '../../api/productService';
import ProductCard from '../../components/ProductCard/ProductCard';
import SearchFilterBar from '../../components/SearchFilterBar/SearchFilterBar';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Sorting state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState(1000);
  const [maxProductPrice, setMaxProductPrice] = useState(1000);
  const [sortBy, setSortBy] = useState('default');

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

        // Find maximum product price
        if (productsData.length > 0) {
          const maxP = Math.ceil(Math.max(...productsData.map((p) => p.price)));
          setMaxProductPrice(maxP);
          setPriceRange(maxP);
        }
      } catch (err) {
        console.error('Error loading home data:', err);
        setError('Failed to load products. Please check your network connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filtered and Sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesPrice = product.price <= priceRange;
        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating?.rate || 0) - (a.rating?.rate || 0);
        return 0;
      });
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange(maxProductPrice);
    setSortBy('default');
  };

  return (
    <div className="container py-4">
      {/* Hero Banner */}
      <div className="hero-banner mb-5 text-center text-md-start">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge bg-white text-primary rounded-pill px-3 py-2 fw-semibold mb-3">
              Summer Collection 2026
            </span>
            <h1 className="display-4 fw-bold mb-3">
              Discover Next-Gen Products & Daily Deals
            </h1>
            <p className="lead opacity-75 mb-4" style={{ maxWidth: '600px' }}>
              Shop the latest trends in electronics, fashion, and accessories with free worldwide shipping on orders over $50.
            </p>
            <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
              <a href="#catalog" className="btn btn-light rounded-pill px-4 py-2 fw-semibold">
                Explore Catalog <i className="bi bi-arrow-down-short ms-1 fs-5"></i>
              </a>
              <Link to="/wishlist" className="btn btn-outline-light rounded-pill px-4 py-2">
                My Favorites
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Component */}
      <div id="catalog">
        <SearchFilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          maxPrice={maxProductPrice}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onResetFilters={handleResetFilters}
        />
      </div>

      {/* Catalog Header Info */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="fw-bold mb-0">Products Catalog</h4>
          <small className="text-muted">
            Showing {filteredProducts.length} of {products.length} products
          </small>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="alert alert-danger rounded-4 p-4 text-center my-4" role="alert">
          <i className="bi bi-exclamation-triangle-fill fs-2 mb-2 d-block"></i>
          <h5 className="fw-bold">{error}</h5>
          <button className="btn btn-danger rounded-pill mt-2" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton Grid */}
      {loading ? (
        <div className="row g-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="col-xl-3 col-lg-4 col-md-6">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden p-3 h-100">
                <div className="skeleton mb-3" style={{ height: '200px' }}></div>
                <div className="skeleton mb-2" style={{ height: '20px', width: '40%' }}></div>
                <div className="skeleton mb-3" style={{ height: '24px', width: '80%' }}></div>
                <div className="mt-auto d-flex justify-content-between">
                  <div className="skeleton" style={{ height: '28px', width: '30%' }}></div>
                  <div className="skeleton" style={{ height: '36px', width: '40%' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Products Grid */
        <>
          {filteredProducts.length > 0 ? (
            <div className="row g-4 mb-5">
              {filteredProducts.map((product) => (
                <div key={product.id} className="col-xl-3 col-lg-4 col-md-6">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-5 my-5 bg-white rounded-4 shadow-sm border">
              <div className="display-1 text-muted mb-3">
                <i className="bi bi-search"></i>
              </div>
              <h4 className="fw-bold">No Products Found</h4>
              <p className="text-muted">No items match your search query or filter criteria.</p>
              <button className="btn btn-primary-custom rounded-pill mt-2" onClick={handleResetFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;
