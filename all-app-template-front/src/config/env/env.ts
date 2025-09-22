export default {
  env: import.meta.env.VITE_NODE_ENV,
  backend: {
    baseUrl: import.meta.env.VITE_BACKEND_BASE_URL,
    basePrefix: import.meta.env.VITE_BACKEND_BASE_PREFIX,
  },
};
