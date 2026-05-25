import axios from 'axios';
const API_BASE_URL = 'http://localhost:8000/api/v1';
const api = axios.create({
    baseURL: API_BASE_URL,
});
export const analysisService = {
    analyzeFile: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post('/analyse', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
    getHistory: async () => {
        const response = await api.get('/history');
        return response.data;
    },
    getDashboardData: async () => {
        const response = await api.get('/dashboard');
        return response.data;
    },
};
