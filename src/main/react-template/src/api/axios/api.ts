import type { AxiosInstance } from "axios";
import {
  authRequestInterceptor,
  errorInterceptor,
  responseInterceptor,
} from "./interceptors";
import axios from "axios";


const api: AxiosInstance = axios.create({  
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(authRequestInterceptor, Promise.reject);
api.interceptors.response.use(responseInterceptor, errorInterceptor);

export default api;