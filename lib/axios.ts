import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10_000,
});

// ── Request Interceptor ──────────────────────────────────
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if needed (e.g. from cookie or localStorage)
    // const token = getCookie("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor ─────────────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ?? error.message ?? "An error occurred";
    // Optionally redirect on 401
    if (error?.response?.status === 401) {
      // window.location.href = "/login";
    }
    return Promise.reject(new Error(message));
  }
);
