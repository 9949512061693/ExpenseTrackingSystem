import axios from "axios";

const BASE_URL = "http://localhost:8000/api/v2";

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 5000
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// AUTH
export const loginUser = async (data) => {
    const res = await api.post("/auth/login", data);
    return res.data;
};

export const registerUser = async (data) => {
    const res = await api.post("/auth/register", data);
    return res.data;
};

// EXPENSE
export const fetchExpenses = async () => {
    const res = await api.get("/expense");
    return res.data;
};

export const createExpense = async (payload) => {
    const res = await api.post("/expense", payload);
    return res.data;
};

export const deleteExpense = async (id) => {
    const res = await api.delete(`/expense/${id}`);
    return res.data;
};
