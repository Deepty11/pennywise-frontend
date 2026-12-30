import axios from "axios";
import apiClient from "./api_client.js";

const API_URL = import.meta.env.VITE_AUTH_API_URL || "http://localhost:8080/api/auth";

const authAxios = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const signupUser = async (data) => {
    try {
        return await authAxios.post("/sign-up", data);
    } catch (error) {
        const message =
            error.response?.data?.message || error.message || "Sign up failed";
        throw new Error(message, { cause: error });
    }
};

export const login = async (data) => {
    try {
        const res = await authAxios.post('/sign-in', data);
        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message || "Sign in failed";
        throw new Error(message, {cause: error});
    }
}

export const loggedInUser = async () => {
    try {
        const res = await apiClient.get(`${API_URL}/logged-in-user`);
        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message || "User not found";
        throw new Error(message, {cause: error});
    }
}


