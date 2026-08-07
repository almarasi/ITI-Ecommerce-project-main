import axiosClient from './axiosClient';

export const productService = {
  // Get all products
  getAllProducts: async () => {
    const response = await axiosClient.get('/products');
    return response.data;
  },

  // Get single product details
  getProductById: async (id) => {
    const response = await axiosClient.get(`/products/${id}`);
    return response.data;
  },

  // Get list of categories
  getCategories: async () => {
    const response = await axiosClient.get('/products/categories');
    return response.data;
  },

  // Get products by specific category
  getProductsByCategory: async (category) => {
    const response = await axiosClient.get(`/products/category/${encodeURIComponent(category)}`);
    return response.data;
  },

  // Add new product (mock API)
  createProduct: async (productData) => {
    const response = await axiosClient.post('/products', productData);
    return response.data;
  },

  // Update product (mock API)
  updateProduct: async (id, productData) => {
    const response = await axiosClient.put(`/products/${id}`, productData);
    return response.data;
  },

  // Delete product (mock API)
  deleteProduct: async (id) => {
    const response = await axiosClient.delete(`/products/${id}`);
    return response.data;
  },
};

export default productService;
