from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class LogAnalysisRequest(BaseModel):
    logs: str

class LogAnalysisResponse(BaseModel):
    id: str
    filename: str
    analysis: str
    status: str = "success"
    timestamp: datetime

class AnalysisHistoryItem(BaseModel):
    id: str
    filename: str
    timestamp: datetime
    status: str
    file_size: Optional[str]

class DashboardStats(BaseModel):
    total_analyses: int
    issues_found: int
    avg_time: str
    efficiency: str

class DashboardData(BaseModel):
    stats: DashboardStats
    recent_analyses: List[AnalysisHistoryItem]

class HealthResponse(BaseModel):
    status: str = "ok"
    version: str = "1.0.0"
    timestamp: datetime = datetime.now()
