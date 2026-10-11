# Redis Learning & Projects Workspace

A minimal hands-on repository covering Redis basics, local setup, and practical Node.js / Express use cases.

---

## 📁 Repository Structure

| Folder / File | Description |
|---|---|
| [`docker-compose.yml`](file:///c:/Users/sonis/Desktop/Redis/docker-compose.yml) | Docker setup for local Redis (port 6379) and MongoDB (port 27017). |
| [`Redis01/`](file:///c:/Users/sonis/Desktop/Redis/Redis01/readme.md) | Redis foundations, core data structures, and CLI command cheatsheet. |
| [`setup-local-redis/`](file:///c:/Users/sonis/Desktop/Redis/setup-local-redis/readme.md) | Express + ioredis + Mongoose service with health check endpoints. |
| [`site-banner/`](file:///c:/Users/sonis/Desktop/Redis/site-banner/readme.md) | Live site-banner microservice using Redis string operations (`SET`, `GET`, `DEL`, `EXISTS`). |
| [`login-otp-TTL/`](file:///c:/Users/sonis/Desktop/Redis/login-otp-TTL/readme.md) | OTP generation and verification architecture using Redis TTL (Time-To-Live). |

---

## 🚀 Quick Start (Local Infrastructure)

Start Redis and MongoDB containers using Docker Compose:

```bash
docker compose up -d
```

- **Redis**: `localhost:6379`
- **MongoDB**: `localhost:27017`

To stop the services:
```bash
docker compose down
```
