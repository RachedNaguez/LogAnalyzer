from fastapi import APIRouter, UploadFile, File, Depends
from fastapi.responses import JSONResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from ...models.schemas import LogAnalysisResponse, AnalysisHistoryItem, DashboardData, DashboardStats
from ...services.agent import LogAnalyzerAgent
from ...core.database import get_session, Analysis
from typing import List
import math

router = APIRouter()
agent = LogAnalyzerAgent()

def format_size(size_bytes):
    if size_bytes == 0:
        return "0B"
    size_name = ("B", "KB", "MB", "GB")
    i = int(math.floor(math.log(size_bytes, 1024)))
    p = math.pow(1024, i)
    s = round(size_bytes / p, 2)
    return f"{s} {size_name[i]}"

@router.post("/analyse", response_model=LogAnalysisResponse)
async def analyse_log_file(file: UploadFile = File(...), db: AsyncSession = Depends(get_session)):
    if not file.filename.endswith((".txt", ".log")):
        return JSONResponse(
            status_code=400, content={"error": "Only .txt and .log files are supported"}
        )

    try:
        content = await file.read()
        log_text = content.decode("utf-8", errors="ignore")
        file_size = format_size(len(content))

        if not log_text.strip():
            return JSONResponse(status_code=400, content={"error": "Log file is empty"})

        analysis_result = await agent.analyze_logs(log_text)
        
        # Save to database
        db_analysis = Analysis(
            filename=file.filename,
            analysis_text=analysis_result,
            file_size=file_size,
            status="success"
        )
        db.add(db_analysis)
        await db.commit()
        await db.refresh(db_analysis)

        return LogAnalysisResponse(
            id=db_analysis.id,
            filename=db_analysis.filename,
            analysis=db_analysis.analysis_text,
            timestamp=db_analysis.timestamp
        )
    except Exception as e:
        return JSONResponse(
            status_code=500, content={"error": f"Error analyzing logs: {str(e)}"}
        )

@router.get("/history", response_model=List[AnalysisHistoryItem])
async def get_history(db: AsyncSession = Depends(get_session)):
    result = await db.execute(select(Analysis).order_by(Analysis.timestamp.desc()))
    analyses = result.scalars().all()
    return [
        AnalysisHistoryItem(
            id=a.id,
            filename=a.filename,
            timestamp=a.timestamp,
            status=a.status,
            file_size=a.file_size
        ) for a in analyses
    ]

@router.get("/dashboard", response_model=DashboardData)
async def get_dashboard_data(db: AsyncSession = Depends(get_session)):
    # Total analyses
    total_result = await db.execute(select(func.count(Analysis.id)))
    total_count = total_result.scalar() or 0

    # Recent analyses
    recent_result = await db.execute(select(Analysis).order_by(Analysis.timestamp.desc()).limit(5))
    recent_analyses = recent_result.scalars().all()

    # Mock stats for now, but real total count
    stats = DashboardStats(
        total_analyses=total_count,
        issues_found=int(total_count * 0.4), # Just an example
        avg_time="1.2s",
        efficiency="+24%"
    )

    return DashboardData(
        stats=stats,
        recent_analyses=[
            AnalysisHistoryItem(
                id=a.id,
                filename=a.filename,
                timestamp=a.timestamp,
                status=a.status,
                file_size=a.file_size
            ) for a in recent_analyses
        ]
    )
