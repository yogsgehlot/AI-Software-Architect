from src.database.database import SessionLocal
from src.database.models import Project
from src.database.crud import ProjectCRUD

db = SessionLocal()

project = Project(

    name="Food Delivery",

    requirement="Build a food delivery platform"

)

saved = ProjectCRUD.create(

    db,

    project

)

print(saved.id)

print(saved.name)

db.close()