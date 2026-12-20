import api from "./api";

const API_URL = "http://localhost:5000/api";

export const fetchPosts = async () => {
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
    };

    // Send token only when available
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}/posts`, {
        method: "GET",
        headers,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch posts");
    }

    return data;
};

export const getAllPosts = async () => {
    const response = await api.get("/posts");

    // Handles either an array or a common wrapped response.
    const data = response.data;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data.posts)) return data.posts;

    return [];
};