# 🚀 OpsPilot

**A backend platform for managing operational workflows, users, and administrative resources, built with a focus on performance, scalability, and reliable background processing.**

OpsPilot is a Node.js backend application that combines authentication, task management, administrative operations, and cloud-based resource management with modern backend technologies.

## ✨ Features

- **Authentication & Authorization** – JWT-based authentication, email/password login, Google OAuth 2.0 integration, and role-based access control.
- **User Management** – User registration, login, profile management, and role-based permissions.
- **Task Management** – Backend APIs for managing operational tasks.
- **Banner Management** – Upload and delete banner images using Cloudinary and Multer.
- **Redis Caching** – Cache frequently accessed data to reduce database queries and improve response times.
- **Rate Limiting** – Redis-backed API rate limiting to prevent excessive requests.
- **Background Jobs** – BullMQ workers for asynchronous processing of Cloudinary image deletion.
- **Database Migrations** – Structured PostgreSQL schema management with migration tracking and transaction handling.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Runtime | Node.js |
| Backend | Express.js |
| Database | PostgreSQL |
| Caching | Redis |
| Background Jobs | BullMQ |
| Authentication | JWT, Google OAuth 2.0 |
| Cloud Storage | Cloudinary |
| File Uploads | Multer |
| Containerization | Docker, Docker Compose |

## ⚡ Performance

Redis caching was introduced for frequently accessed banner data to reduce repeated database queries.

| Operation | Observed Response Time |
|---|---:|
| PostgreSQL | 80–90 ms |
| Redis Cache | ~8 ms |

Approximately 10x faster response time for the observed cached operation.

*Measurements are based on local development observations, not formal benchmarks.*

## 🏗️ Project Architecture

The application follows a layered architecture to separate responsibilities and improve maintainability.

```text
src/
├── config/
├── controllers/
├── services/
├── repositories/
├── routes/
├── middlewares/
├── lib/
└── workers/
```

- **Routes:** API endpoint definitions.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Contain application and business logic.
- **Repositories:** Handle database operations.
- **Middlewares:** Authentication, authorization, and request processing.
- **Workers:** Handle asynchronous background jobs.
- **Lib:** Shared integrations and utilities.

## 🔄 Background Processing

BullMQ and Redis are used to process Cloudinary image deletion asynchronously.

Instead of performing external image deletion operations during the main API request, jobs are added to a queue and processed by dedicated workers.

This keeps the request-response cycle independent of background processing.

## 🐳 Getting Started

### Prerequisites

- Node.js
- Docker and Docker Compose
- PostgreSQL
- Redis

### Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
cd OpsPilot
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

Create a `.env` file and configure the required credentials:

```env
PORT=
NODE_ENV=

DATABASE_URL=

JWT_SECRET=
JWT_ACCESS_EXPIRES_IN=

REDIS_URL=

GOOGLE_CLIENT_ID=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

4. Start PostgreSQL and Redis using Docker Compose:

```bash
docker compose up -d
```

5. Run the application using your configured npm development script:

```bash
npm run dev
```

## 📌 Future Improvements

- Automated testing.
- Enhanced logging and observability.

---

**OpsPilot** — Building reliable backend systems for operational workflows.
