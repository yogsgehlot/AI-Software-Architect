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
        if not framework_name:
            return None
        name_lower = framework_name.lower().strip()
        # Direct lookup first
        framework = cls.FRAMEWORKS.get(framework_name)
        if framework:
            return framework
        # Case-insensitive lookup
        for key in cls.FRAMEWORKS:
            if key.lower() == name_lower:
                return cls.FRAMEWORKS[key]
        return None

    @classmethod
    def supported_frameworks(cls):
        return list(cls.FRAMEWORKS.keys())