# Contract Management Platform (Full Stack)

## Overview
This is a full-stack Contract Management Platform that allows users to create reusable contract blueprints, generate contracts from those blueprints, and manage contracts through a strictly enforced lifecycle.

The project demonstrates:
- Backend workflow enforcement
- REST API design
- Frontend–backend integration
- Data persistence
- Docker-based deployment

---

## Features

### 1. Blueprint Management
- Create reusable contract blueprints
- Configurable fields per blueprint
- Supported field types:
  - Text
  - Date
  - Signature
  - Checkbox
- Each field stores:
  - Field type
  - Label
  - Position (x / y coordinates)
- Blueprints are persisted in the database

---

### 2. Contract Creation from Blueprint
- Select an existing blueprint
- Generate a contract instance from it
- Contract inherits all blueprint fields
- Enter values for each field
- Persist contract data in the database

---

### 3. Contract Lifecycle Management
Each contract follows this lifecycle:

CREATED → APPROVED → SENT → SIGNED → LOCKED
REVOKED (allowed after CREATED or SENT)

yaml
Copy code

#### Rules
- Lifecycle transitions are enforced on the backend
- Invalid transitions are rejected via API
- Locked contracts are immutable
- Revoked contracts cannot move forward
- Frontend only allows valid actions based on current status

---

### 4. Contract Dashboard
- Displays contracts in a table
- Table columns:
  - Contract name
  - Blueprint name
  - Current status
  - Created date
  - Actions (approve, send, sign, lock, revoke)
- Contracts can be grouped by:
  - Active
  - Pending
  - Signed

---

## Tech Stack

### Backend
- Node.js
- Express
- SQLite
- REST APIs

### Frontend
- React (Vite)
- Axios

### DevOps / SRE
- Docker
- Docker Compose
- Node.js 20 (standardized runtime)

---

## Architecture Overview

[ React Frontend ] → http://localhost:5173
|
v
[ Node.js Backend ] → http://localhost:5000
|
v
SQLite Database (file-based)

markdown
Copy code

- Frontend communicates with backend using REST APIs
- Backend enforces lifecycle and business rules
- SQLite stores blueprint and contract data
- Docker Compose runs the full system with one command

---

## API Design Summary

### Blueprint APIs
- `POST /blueprints` – Create a blueprint
- `GET /blueprints` – Retrieve all blueprints

### Contract APIs
- `POST /contracts` – Create a contract from a blueprint
- `GET /contracts` – Retrieve all contracts
- `POST /contracts/:id/status` – Change contract lifecycle status

Invalid lifecycle transitions return `400 Bad Request`.

---

## Database Design

### Blueprints Table
- `id` (primary key)
- `name`
- `fields` (JSON: type, label, position)
- `createdAt`

### Contracts Table
- `id` (primary key)
- `name`
- `blueprintId`
- `fields` (JSON: user-entered values)
- `status`
- `createdAt`

SQLite is used as a lightweight relational database for simplicity and portability.

---

## Setup Instructions

### Local Development (Without Docker)

#### Backend
```bash
cd backend
npm install
npm run dev
Frontend
bash
Copy code
cd frontend
npm install
npm run dev
Frontend: http://localhost:5173
Backend: http://localhost:5000

Docker Setup (Recommended)
Prerequisites
Docker Desktop

Docker Compose v2

Run the full application
bash
Copy code
docker compose up --build
Services
Frontend: http://localhost:5173

Backend: http://localhost:5000

Local development without Docker is also supported.

Assumptions and Trade-offs
Authentication is mocked and not implemented

UI focuses on clarity and workflow rather than visual polish

SQLite is used instead of a managed database for simplicity

JSON fields are used to keep the schema flexible

No Kubernetes or CI/CD due to assignment scope

Key Engineering Decisions
Lifecycle rules are enforced strictly on the backend

Frontend cannot bypass backend lifecycle validation

Docker containers manage dependencies to avoid OS conflicts

Node.js version standardized to avoid runtime issues


Conclusion
This project demonstrates full-stack development with strong backend workflow enforcement, clean API design, frontend integration, and practical DevOps/SRE practices through Docker-based deployment.