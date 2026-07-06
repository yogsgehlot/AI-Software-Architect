from src.services.export_service import (
    ExportService
)

service = ExportService()

zip_path = service.export_project(
    "Food_Delivery"
)

print(zip_path)