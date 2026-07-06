from fastapi import FastAPI
from src.api.routes import router
from src.api.export_routes import (router as export_router)
from src.database.database import (engine)
from src.database.models import Base
from src.api.project_routes import (router as project_router)
from src.api.auth_routes import (router as auth_router)

app = FastAPI()
Base.metadata.create_all(bind=engine)

app.include_router(router)  
app.include_router(project_router)
app.include_router(export_router)
app.include_router(auth_router)