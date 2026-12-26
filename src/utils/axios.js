import axios from 'axios';
import Cookies from 'js-cookie';
import Router from 'next/router';

// Client for every request made as the logged-in user: adds the base URL and the token
const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_BACKEND_URL });

const authorization = () => {
    const token = Cookies.get("token");
    return token ? `Bearer ${token}` : undefined;
};

api.interceptors.request.use((config) => {
    const value = authorization();
    if (value) config.headers.Authorization = value;
    return config;
});

// 401 means nobody is logged in, or the login has expired: go to the login page, once.
// An answer that arrives after someone has logged in or out in the meantime is ignored.
let leaving = false;
api.interceptors.response.use(undefined, (error) => {
    const isCurrent = error.config?.headers?.Authorization === authorization();
    if (error.response?.status === 401 && isCurrent && !leaving) {
        leaving = true;
        Cookies.remove("id");
        Cookies.remove("token");
        Router.replace("/login").finally(() => {
            leaving = false;
        });
    }
    return Promise.reject(error);
});

export default api;

export const register = (body) => {
    return axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/register`, body)
}

export const login = (body) => {
    return axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/login`, body)
}

export const forgotPassword = (body) => {
    return axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/forgot-password`, body)
}

export const resetPassword = (body) => {
    return axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/reset-password`, body)
}

export const getUserId = (getId) => {
    return api.get(`/user/profile/${getId}`)
}

export const logout = (token) => {
    // axios.post takes (url, body, config): the headers must be the third argument
    return axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/logout`, {}, {
        headers: {
            Authorization: `Bearer ${token}`
        },
    })
}

export const transactions = (body) => {
    return api.post("/transaction/transfer", body)
}
