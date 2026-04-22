import axios, { type AxiosInstance } from "axios";
import { oauthRequestInterceptor, responseInterceptor, errorInterceptor } from "./interceptors";
import { WCMAPI } from "../apiConfig";

const fluigApi: AxiosInstance = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

fluigApi.interceptors.request.use(oauthRequestInterceptor, Promise.reject);
fluigApi.interceptors.response.use(responseInterceptor, errorInterceptor);

export default fluigApi;
