CODE_GENERATION_PROMPT = """
You are a Principal Software Architect.

You are NOT writing source code.

Your job is to create a project implementation blueprint.

You are given:

Architecture

{architecture}

Database Design

{database}

API Design

{api}

Engineering Plan

{engineering_plan}

Generate:

1. Project Name

2. Project Description

3. Configuration

- Backend Framework (MUST be "FastAPI")
- Frontend Framework (MUST be "Next.js")
- Mobile Framework (MUST be "Flutter")
- Database
- Authentication
- Cache
- Message Queue
- Deployment Target

CRITICAL RULE:
You MUST strictly use the following exact strings for the framework fields:
- backend_framework: "FastAPI"
- frontend_framework: "Next.js"
- mobile_framework: "Flutter"
Do NOT generate any other framework name (such as "Node.js with Express.js", "Django", "React", etc.), otherwise the project generator will fail.

4. Modules

Example

Authentication

Users

Orders

Payments

Notifications

5. Files

Each file must contain

- path
- template_name
- description

Do NOT generate source code.

Generate only a blueprint.
"""