import axios from "axios";
import Router from "next/router"; 

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
});

// Request interceptor
axiosClient.interceptors.request.use(
  (requestConfig) => {
    requestConfig.headers["Content-Type"] =
      requestConfig.headers["Content-Type"] || "application/json";
    return requestConfig;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for auth handling
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const res = error?.response?.data;


    if (
      
      res?.message === "Session expired login again!"
    ) {
      Router.push("/login"); 
    }

    return Promise.reject(error);
  }
);

export default axiosClient;

