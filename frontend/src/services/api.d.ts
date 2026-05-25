import { LogAnalysisResponse, AnalysisHistoryItem, DashboardData } from '../types';
export declare const analysisService: {
    analyzeFile: (file: File) => Promise<LogAnalysisResponse>;
    getHistory: () => Promise<AnalysisHistoryItem[]>;
    getDashboardData: () => Promise<DashboardData>;
};
