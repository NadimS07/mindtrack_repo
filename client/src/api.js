import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const postLog = (payload) => axios.post(`${API_URL}/logs`, payload).then(r => r.data);
export const getMetrics = (userId) => axios.get(`${API_URL}/logs/metrics/${userId}`).then(r => r.data);
export const getUserLogs = (userId) => axios.get(`${API_URL}/logs/userlogs/${userId}`).then(r => r.data);
