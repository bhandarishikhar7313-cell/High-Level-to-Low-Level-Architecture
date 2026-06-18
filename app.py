import os, json
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()
app  = Flask(__name__)
CORS(app)

ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")
OUTPUT_DIR = "outputs"
os.makedirs(OUTPUT_DIR, exist_ok=True)

def analyze_requirement(requirement: str, detail_level: str = "standard") -> dict:
    if not ANTHROPIC_API_KEY:
        return get_demo_output(requirement)

    import anthropic
    client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)

    depth = {
        "quick": "Provide a concise overview with 3-4 modules.",
        "standard": "Provide a thorough breakdown with 4-6 modules.",
        "detailed": "Provide a comprehensive enterprise-level breakdown with 6-8 modules."
    }.get(detail_level, "")

    prompt = f"""
You are a senior software architect.

BUSINESS REQUIREMENT:
{requirement}

DETAIL LEVEL:
{depth}

Return ONLY valid JSON.

{{
  "summary": "",
  "modules": [],
  "database_schemas": [],
  "pseudocode": [],
  "api_endpoints": [],
  "tech_stack": {{}},

  "architecture_diagram": "",

  "sql_scripts": [],

  "project_structure": [],

  "user_stories": [],

  "architecture_notes": "",
  "estimated_complexity": "",
  "estimated_timeline": ""
}}
"""

    try:
        msg = client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=5000,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        raw = (
            msg.content[0]
            .text
            .strip()
            .replace("```json", "")
            .replace("```", "")
            .strip()
        )

        try:
            return json.loads(raw)
        except:
            return get_demo_output(requirement)

    except Exception:
        return get_demo_output(requirement)

def get_demo_output(requirement: str) -> dict:
    """Demo output when no API key is set"""

    return {
        "summary": "A full-stack web application implementing the described business logic with RESTful APIs and a relational database.",

        "modules": [
            {
                "name": "AuthModule",
                "description": "Handles user authentication and authorization",
                "responsibilities": [
                    "User registration & login",
                    "JWT token management",
                    "Role-based access control"
                ],
                "depends_on": []
            },
            {
                "name": "CoreModule",
                "description": "Main business logic processing",
                "responsibilities": [
                    "Process core business rules",
                    "Orchestrate data flow between modules",
                    "Validate business constraints"
                ],
                "depends_on": ["AuthModule", "DataModule"]
            },
            {
                "name": "DataModule",
                "description": "Data access layer and ORM management",
                "responsibilities": [
                    "CRUD operations",
                    "Query optimization",
                    "Data validation & sanitization"
                ],
                "depends_on": []
            },
            {
                "name": "NotificationModule",
                "description": "Email and push notifications",
                "responsibilities": [
                    "Email delivery",
                    "Real-time notifications",
                    "Notification templates"
                ],
                "depends_on": ["CoreModule"]
            },
            {
                "name": "APIGatewayModule",
                "description": "API routing and rate limiting",
                "responsibilities": [
                    "Route incoming requests",
                    "Rate limiting",
                    "API versioning"
                ],
                "depends_on": ["AuthModule", "CoreModule"]
            }
        ],

        "database_schemas": [
            {
                "table_name": "Users",
                "description": "Stores user accounts",
                "fields": [
                    {
                        "name": "id",
                        "type": "UUID",
                        "constraints": "PRIMARY KEY"
                    },
                    {
                        "name": "email",
                        "type": "VARCHAR(255)",
                        "constraints": "UNIQUE NOT NULL"
                    },
                    {
                        "name": "password_hash",
                        "type": "VARCHAR(255)",
                        "constraints": "NOT NULL"
                    },
                    {
                        "name": "role",
                        "type": "VARCHAR(50)",
                        "constraints": "DEFAULT 'user'"
                    }
                ],
                "relationships": [
                    "One User has many Resources"
                ]
            },
            {
                "table_name": "Resources",
                "description": "Stores business resources",
                "fields": [
                    {
                        "name": "id",
                        "type": "UUID",
                        "constraints": "PRIMARY KEY"
                    },
                    {
                        "name": "user_id",
                        "type": "UUID",
                        "constraints": "FOREIGN KEY"
                    },
                    {
                        "name": "title",
                        "type": "VARCHAR(500)",
                        "constraints": "NOT NULL"
                    },
                    {
                        "name": "metadata",
                        "type": "JSONB",
                        "constraints": "NULLABLE"
                    }
                ],
                "relationships": [
                    "FOREIGN KEY user_id REFERENCES Users(id)"
                ]
            }
        ],

        "pseudocode": [
            {
                "function_name": "authenticateUser(email,password)",
                "description": "Authenticate a user",
                "steps": [
                    "Validate inputs",
                    "Find user by email",
                    "Verify password",
                    "Generate JWT token",
                    "Return token"
                ]
            },
            {
                "function_name": "createResource(userId,data)",
                "description": "Create a new resource",
                "steps": [
                    "Validate user",
                    "Validate payload",
                    "Insert into database",
                    "Send notification",
                    "Return created object"
                ]
            }
        ],

        "api_endpoints": [
            {
                "method": "POST",
                "path": "/api/auth/login",
                "description": "Authenticate user",
                "request_body": {
                    "email": "string",
                    "password": "string"
                },
                "response": {
                    "token": "string"
                }
            },
            {
                "method": "GET",
                "path": "/api/resources",
                "description": "List resources",
                "request_body": {},
                "response": {
                    "data": "array"
                }
            },
            {
                "method": "POST",
                "path": "/api/resources",
                "description": "Create resource",
                "request_body": {
                    "title": "string"
                },
                "response": {
                    "id": "uuid"
                }
            }
        ],

        "tech_stack": {
            "frontend": [
                "React.js",
                "Tailwind CSS",
                "TypeScript"
            ],
            "backend": [
                "Node.js",
                "Express.js",
                "JWT"
            ],
            "database": [
                "PostgreSQL",
                "Redis"
            ],
            "infrastructure": [
                "Docker",
                "AWS",
                "GitHub Actions"
            ],
            "tools": [
                "Swagger",
                "Jest",
                "ESLint"
            ]
        },

        "architecture_diagram": """
graph TD
    User --> Frontend
    Frontend --> API
    API --> AuthModule
    API --> CoreModule
    CoreModule --> Database
    CoreModule --> NotificationModule
""",

        "sql_scripts": [
            """
CREATE TABLE Users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50)
);
""",
            """
CREATE TABLE Resources (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES Users(id),
    title VARCHAR(500),
    metadata JSONB
);
"""
        ],

        "project_structure": [
            "backend/",
            "backend/controllers/",
            "backend/services/",
            "backend/models/",
            "backend/routes/",
            "frontend/",
            "frontend/src/",
            "frontend/src/pages/",
            "frontend/src/components/",
            "database/"
        ],

        "user_stories": [
            "As a user I want to register",
            "As a user I want to login",
            "As a user I want to manage resources",
            "As an admin I want to monitor the system"
        ],

        "architecture_notes": "MVC architecture with service layer separation, JWT authentication, REST APIs, repository pattern, and event-driven notifications.",

        "estimated_complexity": "Medium",

        "estimated_timeline": "4-6 weeks for MVP"
    }


def export_to_docx(data: dict, requirement: str) -> str:
    try:
        from docx import Document

        doc = Document()

        doc.add_heading("Architecture Specification", 0)

        doc.add_paragraph(f"Requirement: {requirement}")
        doc.add_paragraph(f"Summary: {data.get('summary', '')}")

        doc.add_heading("Modules", 1)

        for m in data.get("modules", []):
            doc.add_heading(m.get("name", ""), 2)
            doc.add_paragraph(m.get("description", ""))

            for r in m.get("responsibilities", []):
                doc.add_paragraph(f"• {r}")

        doc.add_heading("Database Schemas", 1)

        for schema in data.get("database_schemas", []):
            doc.add_heading(schema.get("table_name", ""), 2)
            doc.add_paragraph(schema.get("description", ""))

            table = doc.add_table(rows=1, cols=3)
            table.style = "Table Grid"

            hdr = table.rows[0].cells
            hdr[0].text = "Field"
            hdr[1].text = "Type"
            hdr[2].text = "Constraints"

            for field in schema.get("fields", []):
                row = table.add_row().cells
                row[0].text = field.get("name", "")
                row[1].text = field.get("type", "")
                row[2].text = field.get("constraints", "")

            if schema.get("relationships"):
                doc.add_paragraph("Relationships:")
                for rel in schema["relationships"]:
                    doc.add_paragraph(f"• {rel}")

        doc.add_heading("Pseudocode", 1)

        for fn in data.get("pseudocode", []):
            doc.add_heading(fn.get("function_name", ""), 2)
            doc.add_paragraph(fn.get("description", ""))

            for step in fn.get("steps", []):
                doc.add_paragraph(step, style="List Bullet")

        doc.add_heading("API Endpoints", 1)

        for api in data.get("api_endpoints", []):
            doc.add_heading(
                f"{api.get('method', '')} {api.get('path', '')}",
                2
            )

            doc.add_paragraph(api.get("description", ""))

            doc.add_paragraph(
                f"Request Body:\n{json.dumps(api.get('request_body', {}), indent=2)}"
            )

            doc.add_paragraph(
                f"Response:\n{json.dumps(api.get('response', {}), indent=2)}"
            )

        doc.add_heading("Tech Stack", 1)

        for layer, items in data.get("tech_stack", {}).items():
            doc.add_heading(layer.title(), 2)

            for item in items:
                doc.add_paragraph(f"• {item}")

        doc.add_heading("User Stories", 1)

        for story in data.get("user_stories", []):
            doc.add_paragraph(story)

        doc.add_heading("Project Structure", 1)

        for item in data.get("project_structure", []):
            doc.add_paragraph(item)

        doc.add_heading("SQL Scripts", 1)

        for sql in data.get("sql_scripts", []):
            doc.add_paragraph(sql)

        doc.add_heading("Architecture Diagram", 1)
        doc.add_paragraph(data.get("architecture_diagram", ""))

        doc.add_heading("Architecture Notes", 1)
        doc.add_paragraph(data.get("architecture_notes", ""))

        doc.add_paragraph(
            f"Estimated Complexity: {data.get('estimated_complexity', '')}"
        )

        doc.add_paragraph(
            f"Estimated Timeline: {data.get('estimated_timeline', '')}"
        )

        path = os.path.join(
            OUTPUT_DIR,
            "architecture_spec.docx"
        )

        doc.save(path)

        return path

    except ImportError:
        return None

@app.route("/api/analyze", methods=["POST"])
def analyze():
    data        = request.json
    requirement = data.get("requirement", "")
    detail      = data.get("detail_level", "standard")
    if not requirement.strip():
        return jsonify({"error": "Requirement cannot be empty"}), 400
    result = analyze_requirement(requirement, detail)
    return jsonify({"result": result})


@app.route("/api/export-docx", methods=["POST"])
def export_doc():
    data        = request.json
    result      = data.get("result", {})
    requirement = data.get("requirement", "")
    path        = export_to_docx(result, requirement)
    if path and os.path.exists(path):
        return send_file(path, as_attachment=True, download_name="architecture_spec.docx")
    return jsonify({"error": "python-docx not installed. Run: pip install python-docx"}), 500


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "task": "Architecture Pipeline Tool"})


if __name__ == "__main__":
    app.run(debug=True, port=5003)