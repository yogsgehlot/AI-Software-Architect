from fastapi import FastAPI
from src.api.routes import router
from src.api.export_routes import (router as export_router)
from src.database.database import (engine)
from src.database.models import Base
from src.api.project_routes import (router as project_router)
from src.api.auth_routes import (router as auth_router)
from src.api.conversation_routes import (router as conversation_router)
from src.api.job_routes import (router as job_router)
from fastapi import HTTPException
from fastapi.exceptions import (RequestValidationError)
from src.core.exception_handler import (http_exception_handler,validation_exception_handler,global_exception_handler)
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Software Architect API",
    description="Enterprise AI Software Architecture Generator",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(HTTPException,http_exception_handler)
app.add_exception_handler(RequestValidationError,validation_exception_handler)
app.add_exception_handler(Exception,global_exception_handler)

Base.metadata.create_all(bind=engine)
API_PREFIX = "/api/v1"

app.include_router(router,prefix=API_PREFIX)  
app.include_router(project_router,prefix=API_PREFIX)
app.include_router(export_router,prefix=API_PREFIX)
app.include_router(conversation_router,prefix=API_PREFIX)
app.include_router(job_router,prefix=API_PREFIX)
app.include_router(auth_router,prefix=API_PREFIX)