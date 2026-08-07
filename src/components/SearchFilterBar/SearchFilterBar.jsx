import React from 'react';
import './SearchFilterBar.css';

const SearchFilterBar = ({
  searchQuery,
  setSearchQuery,
  categories,
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  onResetFilters,
}) => {
  return (
    <div className="bg-white p-4 rounded-4 shadow-sm border mb-4">
      <div className="row g-3 align-items-center">
        {/* Search Input */}
        <div className="col-lg-4 col-md-6">
          <label className="form-label small fw-semibold text-muted mb-1">Search Products</label>
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0 text-muted">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control bg-light border-start-0 ps-0"
              placeholder="Search by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="btn btn-light border"
                type="button"
                onClick={() => setSearchQuery('')}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>

        {/* Category Selector */}
        <div className="col-lg-3 col-md-6">
          <label className="form-label small fw-semibold text-muted mb-1">Category</label>
          <select
            className="form-select bg-light"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Selector */}
        <div className="col-lg-3 col-md-6">
          <label className="form-label small fw-semibold text-muted mb-1">Sort By</label>
          <select
            className="form-select bg-light"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Featured / Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Price Slider & Reset */}
        <div className="col-lg-2 col-md-6">
          <div className="d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label small fw-semibold text-muted mb-0">Max Price</label>
              <span className="badge bg-primary">${priceRange}</span>
            </div>
            <input
              type="range"
              className="form-range"
              min="0"
              max={maxPrice || 1000}
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Category Pills Quick Select & Reset */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 pt-3 border-top">
        <div className="d-flex flex-wrap gap-2 align-items-center">
          <span className="small text-muted fw-medium me-1">Quick Filter:</span>
          <button
            className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-outline-secondary'} rounded-pill px-3`}
            onClick={() => setSelectedCategory('all')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-secondary'} rounded-pill px-3`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <button className="btn btn-link text-decoration-none btn-sm text-danger" onClick={onResetFilters}>
          <i className="bi bi-arrow-counterclockwise me-1"></i> Reset Filters
        </button>
      </div>
    </div>
  );
};

export default SearchFilterBar;
