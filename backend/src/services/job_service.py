from src.database.models import GenerationJob
from src.database.crud import GenerationJobCRUD

class JobService:
    @staticmethod
    def start(db,project_id=None):
        job = GenerationJob(project_id=project_id,status="RUNNING",progress=0,current_step="Initializing")
        return GenerationJobCRUD.create(db,job)

    @staticmethod
    def update(db,job,progress,step):
        return GenerationJobCRUD.update_progress(db,job,progress,step)

    @staticmethod
    def complete(db,job):
        print(f"Completing job {job.id} with status {job.status}")
        return GenerationJobCRUD.complete(db,job)

    @staticmethod
    def fail(db,job,error):
        print(f"Failing job {job.id} with error: {error}")
        return GenerationJobCRUD.failed(db,job,error)
    
    @staticmethod
    def get(db,job_id):
        return GenerationJobCRUD.get_by_id(db,job_id)

    @staticmethod
    def list(db):
        return GenerationJobCRUD.get_all(db)

    @staticmethod
    def delete(db,job_id):
        return GenerationJobCRUD.delete(db,job_id)
    
    