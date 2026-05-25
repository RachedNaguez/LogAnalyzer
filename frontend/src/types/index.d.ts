export interface LogAnalysisResponse {
    id: string;
    filename: string;
    analysis: string;
    status: string;
    timestamp: string;
}
export interface AnalysisHistoryItem {
    id: string;
    filename: string;
    timestamp: string;
    status: string;
    file_size?: string;
}
export interface DashboardStats {
    total_analyses: number;
    issues_found: number;
    avg_time: string;
    efficiency: string;
}
export interface DashboardData {
    stats: DashboardStats;
    recent_analyses: AnalysisHistoryItem[];
}
