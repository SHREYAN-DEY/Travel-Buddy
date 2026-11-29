import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = "http://localhost:5000/api"; // Replace with your backend API URL

const api = axios.create({
    baseURL: API_URL,
    headers: { "Content-Type": "application/json" },
    timeout: 9000, // Set a timeout of 9 seconds
})


api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("wander_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error),
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const { response } = error;

        if(response?.status === 401){
            if(!window.location.pathname.includes("/login")){
                toast.error("Session expired. Please login again");
                localStorage.clear();
                window.location.href = "/login";
            }
        }

        if(error.code === "ECONNABORTED"){
            toast.error("The AI is taking a bit longer than usual. Hang tight !!");
        }

        const errorMessage = response?.data.error || response?.data.message || "Connection Lost";

        if(response?.status !== 404 && response?.status !== 401){
            toast.error(errorMessage);
        }
        return Promise.reject(error);
    },
);


// Auth api calls
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('auth/login', data),
    getMe: () => api.get('/auth/me'),
};

export default api;