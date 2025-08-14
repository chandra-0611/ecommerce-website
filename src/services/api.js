const BASE_URL = "http://localhost:5000";

const api = {
  fetchAllProducts: async () => {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  },

  fetchByCategory: async (category) => {
    const res = await fetch(`${BASE_URL}/products?category=${encodeURIComponent(category)}`);
    if (!res.ok) throw new Error("Failed to fetch category products");
    return res.json();
  }
};

export default api;
