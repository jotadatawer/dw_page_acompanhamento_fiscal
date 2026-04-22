import axios, { type AxiosInstance } from "axios";
import { responseInterceptor, errorInterceptor } from "./interceptors";

const publicApi: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

publicApi.interceptors.response.use(responseInterceptor, errorInterceptor);

export default publicApi;