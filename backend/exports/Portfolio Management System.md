{
    "project_name": "Portfolio Management System",
    "description": "A comprehensive portfolio management system for users to create, manage, and share their assets.",
    "configuration": {
        "backend_framework": "FastAPI",
        "frontend_framework": "Next.js",
        "mobile_framework": "Flutter",
        "database": "Relational Database (e.g., MySQL) with NoSQL Database (e.g., MongoDB)",
        "authentication": "Password hashing and secure data storage",
        "cache": "In-Memory Cache (Redis) for frequently accessed data, Distributed Cache (Memcached) for less frequently accessed data",
        "message_queue": "Apache Kafka",
        "deployment_target": "Cloud-based infrastructure"
    },
    "modules": [
        {
            "name": "Authentication",
            "description": "Handles user authentication and authorization."
        },
        {
            "name": "Users",
            "description": "Manages user accounts and profiles."
        },
        {
            "name": "Orders",
            "description": "Processes orders and payments for assets."
        },
        {
            "name": "Payments",
            "description": "Handles payment gateway integrations."
        },
        {
            "name": "Notifications",
            "description": "Sends notifications to users about asset updates, payments, etc."
        }
    ],
    "dependencies": [
        {
            "package": "FastAPI",
            "version": "1.0.2",
            "description": "A modern, fast (high-performance), web framework for building APIs with Python 3.7+ based on standard Python type hints."
        },
        {
            "package": "Next.js",
            "version": "12.10.4",
            "description": "A React-based framework for building server-rendered and statically generated websites and applications."
        },
        {
            "package": "Flutter",
            "version": "2.5.3",
            "description": "An open-source mobile app development framework created by Google."
        }
    ],
    "environment_variables": [
        {
            "name": "DB_URL",
            "value": "mongodb://localhost:27017/",
            "description": "URL of the MongoDB database instance."
        },
        {
            "name": "CACHE_URL",
            "value": "redis://localhost:6379/0",
            "description": "URL of the Redis cache instance."
        }
    ],
    "external_services": [
        {
            "name": "Payment Gateway Service",
            "purpose": "Handles payment gateway integrations for asset purchases."
        },
        {
            "name": "Social Media Service",
            "purpose": "Handles social media integration for sharing portfolio links."
        }
    ],
    "folder_structure": [
        {
            "path": "/src/main",
            "description": "Main application codebase."
        },
        {
            "path": "/src/tests",
            "description": "Test files and fixtures."
        },
        {
            "path": "/src/config",
            "description": "Configuration files and settings."
        }
    ],
    "files": [
        {
            "path": "/src/main/app.py",
            "template_name": "app.py",
            "description": "Main application entry point."
        },
        {
            "path": "/src/tests/test_app.py",
            "template_name": "test_app.py",
            "description": "Test file for the main application."
        }
    ],
    "build_commands": [
        {
            "command": "fastapi run --host 0.0.0.0 --port 8000",
            "description": "Starts the FastAPI development server."
        },
        {
            "command": "next build",
            "description": "Builds and bundles the Next.js application."
        }
    ]
}