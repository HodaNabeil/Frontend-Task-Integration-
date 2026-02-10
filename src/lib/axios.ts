import axios from "axios";

const BASE_URL =
    "http://localhost:3001/api";



const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    // withCredentials: true,
});


api.interceptors.request.use(
    (config) => {


        return config;
    },
    (error) => Promise.reject(error)
);


api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            console.error("API Error:", error.response.status);
        } else {
            console.error("Network Error");
        }

        return Promise.reject(error);
    }
);

export default api;
