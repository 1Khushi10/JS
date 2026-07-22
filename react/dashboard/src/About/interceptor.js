import api from "./api";
import { getValidToken } from "./tokenManager";

api.interceptors.request.use(config => {
    config.headers.Authorization =
        `Bearer ${localStorage.getItem("token")}`;

    return config;
});

api.interceptors.response.use(
    response => response,

    async error => {
console.log("Interceptor hit")
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const newToken =
                await getValidToken();

            originalRequest.headers.Authorization =
                `Bearer ${newToken}`;

            return api(originalRequest);
        }

        return Promise.reject(error);
    }
);