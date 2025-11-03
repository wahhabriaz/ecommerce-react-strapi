// src/api/woocommerce.ts
import axios from "axios";

const baseURL = `${import.meta.env.VITE_WORDPRESS_URL}/wp-json/wc/v3`;

const authHeader = {
  Authorization:
    "Basic " +
    btoa(`${import.meta.env.VITE_WC_KEY}:${import.meta.env.VITE_WC_SECRET}`),
};

export const fetchProducts = async () => {
  const res = await axios.get(`${baseURL}/products`, { headers: authHeader });
  return res.data;
};

export const fetchCategories = async () => {
  const res = await axios.get(`${baseURL}/products/categories`, {
    headers: authHeader,
  });
  return res.data;
};
