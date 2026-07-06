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

- Backend Framework
- Frontend Framework
- Database
- Authentication
- Cache
- Message Queue
- Deployment Target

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