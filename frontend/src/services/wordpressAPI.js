import axios from "axios";

// For development with Vite
const WORDPRESS_URL = "/wp-json/wp/v2";

const api = axios.create({
  baseURL: WORDPRESS_URL,
  withCredentials: true,
});

export const wordpressService = {
  getPosts: async () => {
    const response = await api.get("/posts?_embed");
    return response.data;
  },

  getPages: async () => {
    const response = await api.get("/pages?_embed");
    return response.data;
  },

  getProducts: async () => {
    const response = await api.get("/wc/v3/products", {
      params: {
        consumer_key: import.meta.env.VITE_WC_KEY,
        consumer_secret: import.meta.env.VITE_WC_SECRET,
      },
    });
    return response.data;
  },
};
