from src.database.models import Project

print(Project.__tablename__)

print(Project.__table__.columns.keys())