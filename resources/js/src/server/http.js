import axios from "axios";

export const http = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
    
})

http.interceptors.request.use((config) => {
    if (config.data instanceof FormData && config.headers) {
        delete config.headers['Content-Type'];
    }

    return config;
});