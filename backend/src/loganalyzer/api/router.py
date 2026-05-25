from fastapi import APIRouter
from .endpoints import health, analyse

api_router = APIRouter()

api_router.include_router(health.router, tags=["health"])
api_router.include_router(analyse.router, tags=["analysis"])
