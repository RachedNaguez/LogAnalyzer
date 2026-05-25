import axios from 'axios';
import { LogAnalysisResponse, AnalysisHistoryItem, DashboardData } from '../types';

const API_BASE_URL = 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const analysisService = {
  analyzeFile: async (file: File): Promise<LogAnalysisResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post<LogAnalysisResponse>('/analyse', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getHistory: async (): Promise<AnalysisHistoryItem[]> => {
    const response = await api.get<AnalysisHistoryItem[]>('/history');
    return response.data;
  },

  getDashboardData: async (): Promise<DashboardData> => {
    const response = await api.get<DashboardData>('/dashboard');
    return response.data;
  },
};
