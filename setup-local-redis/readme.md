# Setup Local Redis & MongoDB Service

An Express API integrating **ioredis** and **mongoose** to verify local Redis and MongoDB connections and health checks.

---

## ⚙️ Configuration & Environment Variables

Default connection settings (can be overridden via `.env` file):

| Variable | Default Value | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port for Express server |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection URL |
| `MONGO_URL` | `mongodb://localhost:27017/surya_redis` | MongoDB connection URL |

---

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Start in development mode (with hot reload via node --watch)
npm run dev

# Start in production mode
npm start
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | API info and available routes. |
| `GET` | `/redis` | Pings Redis (`redis.ping()`) and returns status. |
| `GET` | `/mongo` | Checks MongoDB connection state. |
| `GET` | `/health` | Combined health check verifying Express, Redis, and Mongo status. |

---

## 🛡️ Features

- **Lazy Connection & Retry Strategy**: Configured with `ioredis` to prevent crashing if Redis is momentarily unavailable.
- **Graceful Shutdown**: Listens for `SIGINT` and `SIGTERM` signals to cleanly close HTTP server, Redis connection (`redis.quit()`), and MongoDB connection (`mongoose.disconnect()`).
