class TemplateRegistry:
    FRAMEWORKS = {
        "FastAPI": {
            "templates": [
                "fastapi/main.py.j2",
                "fastapi/requirements.txt.j2",
                "fastapi/Dockerfile.j2",
                "fastapi/README.md.j2"
            ],
            "base_folder": "backend"
        },

        "Next.js": {
            "templates": [
                "nextjs/package.json.j2",
                "nextjs/README.md.j2"
            ],
            "base_folder": "frontend"
        },

        "Flutter": {
            "templates": [
                "flutter/pubspec.yaml.j2",
                "flutter/README.md.j2"
            ],
            "base_folder": "mobile"
        }
    }

    @classmethod
    def get_framework(cls,framework_name):
        return cls.FRAMEWORKS.get(framework_name)

    @classmethod
    def supported_frameworks(cls):
        return list(cls.FRAMEWORKS.keys())