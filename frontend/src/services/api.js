import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

axiosInstance.interceptors.request.use((request) => {
    const token = localStorage.getItem("token");
    if (token) {
        request.headers.Authorization = `Bearer ${token}`;
    }
    return request;
});

export function login(username, password) {
    return axiosInstance.post("/auth/login", { username, password });
}

export function register(username, email, password) {
    return axiosInstance.post("/auth/register", { username, email, password });
}

export function getRooms() {
    return axiosInstance.get("/rooms");
}

export function createRoom(name, description) {
    return axiosInstance.post("/rooms", { name, description });
}

export function joinRoom(roomId) {
    return axiosInstance.post("/rooms/" + roomId + "/join");
}

export function leaveRoom(roomId) {
    return axiosInstance.post("/rooms/" + roomId + "/leave");
}

export function getRoomMessages(roomId) {
    return axiosInstance.get("/rooms/" + roomId + "/messages");
}