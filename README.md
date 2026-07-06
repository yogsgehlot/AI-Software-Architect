venv\Scripts\activate
uvicorn src.main:app --reload
pip freeze > requirements.txt