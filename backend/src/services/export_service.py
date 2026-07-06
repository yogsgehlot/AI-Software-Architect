from pathlib import Path
from docx import Document
from reportlab.platypus import (SimpleDocTemplate,Paragraph)
from reportlab.lib.styles import (getSampleStyleSheet)
import json
import zipfile
import shutil

class ExportService:

    EXPORT_DIR = Path("exports")
    GENERATED_PROJECT_DIR = (EXPORT_DIR / "generated_projects")
    GENERATED_ZIP_DIR = (EXPORT_DIR / "generated_zip")

    @staticmethod
    def initialize():
        ExportService.EXPORT_DIR.mkdir(parents=True,exist_ok=True)
        ExportService.GENERATED_PROJECT_DIR.mkdir(parents=True,exist_ok=True)
        ExportService.GENERATED_ZIP_DIR.mkdir(parents=True,exist_ok=True)
        
    @staticmethod
    def save_markdown(content: str,filename: str):
        Path(ExportService.EXPORT_DIR).mkdir(exist_ok=True)
        filepath = ( ExportService.EXPORT_DIR/ f"{filename}.md")
        with open(filepath,"w",encoding="utf-8") as file:
            file.write(content)

        return filepath
    
    @staticmethod
    def save_docx(content: str,filename: str):
        document = Document()
        document.add_heading(filename,level=1)
        document.add_paragraph(content)
        filepath = (ExportService.EXPORT_DIR / f"{filename}.docx")
        document.save(filepath)
        return filepath
    
    @staticmethod
    def save_pdf(content: str,filename: str):
        filepath = (ExportService.EXPORT_DIR / f"{filename}.pdf")
        pdf = SimpleDocTemplate(filepath)
        styles = getSampleStyleSheet()
        story = [Paragraph(content,styles["BodyText"])]
        pdf.build(story)

        return filepath
    
    @staticmethod
    def save_json(data,filename):
        ExportService.initialize()
        filepath = (ExportService.EXPORT_DIR/ f"{filename}.json")
        with open(filepath,"w",encoding="utf-8") as file:
            json.dump(data,file,indent=4,default=str)
        return filepath
    
    @staticmethod
    def export_project(project_name):
        ExportService.initialize()
        project_path = (ExportService.GENERATED_PROJECT_DIR/ project_name)
        if not project_path.exists():
            raise FileNotFoundError(f"{project_name} not found.")
        
        zip_path = (ExportService.GENERATED_ZIP_DIR/ f"{project_name}.zip")
        with zipfile.ZipFile(zip_path,"w",zipfile.ZIP_DEFLATED) as zip_file:
            for file in project_path.rglob("*"):
                if file.is_file():
                    zip_file.write(file,arcname=file.relative_to(project_path))

        return zip_path
    
    @staticmethod
    def list_generated_projects():
        ExportService.initialize()
        return [folder.name for folder in ExportService.GENERATED_PROJECT_DIR.iterdir() if folder.is_dir()]
    
    @staticmethod
    def list_exports():
        ExportService.initialize()
        return [file.name for file in ExportService.GENERATED_ZIP_DIR.glob("*.zip")]
    
    @staticmethod
    def delete_export(project_name):
        zip_path = (ExportService.GENERATED_ZIP_DIR/ f"{project_name}.zip")
        if zip_path.exists():
            zip_path.unlink()
    
    
    # save_mermaid()
    # save_plantuml()
    # save_excel()
    # save_html()
    # save_png()
    # save_svg()