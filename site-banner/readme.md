# Site Banner Service

A lightweight microservice built with **Express** and **ioredis** demonstrating real-world usage of Redis String commands (`SET`, `GET`, `DEL`, `EXISTS`) to manage a live site-wide announcement banner.

---

## 📌 Concept

Instead of querying a traditional database on every page request to fetch an announcement banner, the banner message is stored directly in Redis under key `app:banner`. This gives near-zero latency reads across high traffic volumes.

---

## 🚀 Running the Service

```bash
# Install dependencies
npm install

# Start development server on port 3001
npm run dev
```

Server runs by default at `http://localhost:3001`.

---

## 📡 API Endpoints

| Method | Endpoint | Redis Command | Description |
|---|---|---|---|
| `POST` | `/banner` | `SET app:banner <msg>` | Sets or updates the banner message. Expects JSON `{ "message": "..." }`. |
| `GET` | `/banner` | `GET app:banner` | Fetches active banner message. Returns 404 if no banner is set. |
| `DELETE` | `/banner` | `DEL app:banner` | Removes the active banner. |
| `GET` | `/banner/exists` | `EXISTS app:banner` | Checks if a banner key exists (returns `{ "exists": true/false }`). |

---

## 🧪 Testing with cURL

```bash
# 1. Set banner
curl -X POST http://localhost:3001/banner \
  -H "Content-Type: application/json" \
  -d '{"message": "Diwali Sale: Flat 50% OFF!"}'

# 2. Get active banner
curl http://localhost:3001/banner

# 3. Check existence
curl http://localhost:3001/banner/exists

# 4. Delete banner
curl -X DELETE http://localhost:3001/banner
```
