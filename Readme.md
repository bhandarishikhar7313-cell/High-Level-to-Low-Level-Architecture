# 🏗️ High-Level to Low-Level Architecture Pipeline

<p align="center">
  <img src="Architecture.png" alt="Architecture Pipeline" width="100%">
</p>

An AI-powered automation tool that converts high-level business requirements into detailed low-level technical specifications.

The system analyzes business requirements using Claude AI and automatically generates modules, database schemas, API specifications, pseudocode, SQL scripts, architecture diagrams, user stories, and technical documentation.

---

## 🚀 Features

* Convert business requirements into technical specifications
* Automatic module identification and decomposition
* Database schema generation
* REST API endpoint generation
* Pseudocode generation
* SQL script generation
* Architecture diagram generation (Mermaid)
* User story generation
* Tech stack recommendations
* Export complete specification to DOCX
* REST API for frontend integration

---

## 🏗️ Pipeline

```text
Business Requirement
        ↓
Claude AI Analysis
        ↓
Requirement Understanding
        ↓
Architecture Breakdown
        ↓
 ┌──────────────┬──────────────┬──────────────┐
 ↓              ↓              ↓
Modules      Schemas       APIs
 ↓              ↓              ↓
Pseudocode   SQL Scripts   User Stories
        ↓
Architecture Diagram
        ↓
DOCX Report Export
```

---

## 🛠️ Tech Stack

### Backend

* Python
* Flask
* Flask-CORS

### AI Model

* Claude Sonnet (Anthropic API)

### Document Generation

* python-docx

### Data Format

* JSON

### Environment

* python-dotenv

---

## 📖 How the Project Works

### 1. Requirement Collection

The user enters a high-level business requirement through the web interface.

Example:

```text
Build an e-commerce platform where users can browse products,
place orders, and track deliveries.
```

The requirement is sent to the Flask backend.

---

### 2. AI Requirement Analysis

Claude AI analyzes the requirement and identifies:

* Business entities
* User interactions
* Functional requirements
* Data relationships
* System workflows

This transforms unstructured business text into structured technical information.

---

### 3. Module Generation

The AI automatically breaks the system into modules.

Example:

* Authentication Module
* Product Module
* Order Module
* Payment Module
* Notification Module

Each module includes:

* Description
* Responsibilities
* Dependencies

---

### 4. Database Schema Generation

The AI extracts business entities and generates database schemas.

Example:

```sql
CREATE TABLE Users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);
```

The output also includes table relationships and constraints.

---

### 5. API Endpoint Generation

REST API specifications are automatically created.

Example:

```http
POST /api/auth/login
GET  /api/products
POST /api/orders
PUT  /api/orders/:id
```

Each endpoint contains:

* Method
* Route
* Request Body
* Response Structure

---

### 6. Pseudocode Generation

Business logic is converted into implementation-ready pseudocode.

Example:

```text
authenticateUser()

1. Validate email
2. Find user in database
3. Verify password
4. Generate JWT token
5. Return response
```

This accelerates backend development.

---

### 7. SQL Script Generation

The system generates executable SQL scripts for database creation.

Outputs include:

* CREATE TABLE statements
* Foreign Keys
* Constraints
* Relationships

---

### 8. User Story Generation

The AI creates Agile-style user stories.

Example:

```text
As a user, I want to register so that I can access the platform.

As an admin, I want to manage users so that I can control access.
```

---

### 9. Architecture Diagram Generation

The tool generates Mermaid architecture diagrams.

Example:

```mermaid
graph TD
    User --> Frontend
    Frontend --> API
    API --> AuthModule
    API --> CoreModule
    CoreModule --> Database
```

---

### 10. DOCX Export

All generated artifacts are compiled into a professional DOCX report.

The report contains:

* Modules
* Schemas
* APIs
* Pseudocode
* SQL Scripts
* User Stories
* Architecture Notes

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/bhandarishikhar7313-cell/High-Level-to-Low-Level-Architecture
cd architecture-pipeline
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / Mac

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root.

```env
ANTHROPIC_API_KEY=YOUR_API_KEY
```

---

## ▶️ Run Application

```bash
python app.py
```

Application will start at:

```text
http://127.0.0.1:5003
```

---

## 📡 API Endpoints

### Analyze Requirement

```http
POST /api/analyze
```

Request:

```json
{
  "requirement": "Build an e-commerce platform",
  "detail_level": "standard"
}
```

---

### Export DOCX

```http
POST /api/export-docx
```

Exports generated architecture documentation.

---

### Health Check

```http
GET /api/health
```

---

## 📊 Outputs Generated

The system generates:

* Technical Summary
* Modules
* Database Schemas
* Pseudocode
* API Endpoints
* SQL Scripts
* User Stories
* Architecture Diagram
* Tech Stack Recommendations
* DOCX Documentation

---

## 🔮 Future Improvements

* UML Diagram Generation
* ER Diagram Generation
* Microservice Architecture Suggestions
* PDF Export
* Cloud Architecture Recommendations
* Kubernetes Deployment Templates
* Infrastructure-as-Code Generation
* Multi-LLM Support

---

## 📜 License

This project is developed for educational and demonstration purposes.

---

## 👨‍💻 Author

Developed as part of an AI Automation project demonstrating how Large Language Models can automate software architecture design and requirement engineering workflows.
