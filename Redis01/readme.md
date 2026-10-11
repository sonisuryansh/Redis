# Foundation of Redis

Redis (Remote Dictionary Server) is an open-source, in-memory key-value data structure store used as a database, cache, message broker, and streaming engine.

---

## ⚡ Key Characteristics

- **In-Memory**: Operates directly in RAM for ultra-fast read/write operations (sub-millisecond latency).
- **Single-Threaded Event Loop**: Handles requests sequentially using non-blocking I/O, preventing race conditions on commands.
- **Persistence Options**:
  - **RDB (Redis Database Snapshots)**: Point-in-time point dumps to disk.
  - **AOF (Append Only File)**: Logs every write command for durability.

---

## 📦 Core Data Structures

| Data Structure | Description | Common Use Case |
|---|---|---|
| **String** | Text or binary data (up to 512MB) | Caching, counters, site banners, tokens |
| **Hash** | Field-value pairs (like an object/dictionary) | User profiles, session data |
| **List** | Ordered collection of strings (linked list) | Queues, recent activity timeline |
| **Set** | Unordered collection of unique strings | Tags, unique visitors, mutual followers |
| **Sorted Set (ZSet)**| Unique strings ordered by a score | Leaderboards, rate limiting windows |

---

## 🛠️ Essential Commands Cheatsheet

```redis
# Connection & Server
PING                         # Returns PONG if server is alive
FLUSHALL                     # Clear all keys from all databases

# Basic Key-Value (Strings)
SET key value                # Store a key-value pair
GET key                      # Retrieve value of key
DEL key                      # Delete a key
EXISTS key                   # Check if key exists (returns 1 or 0)

# Expiration (TTL)
SETEX key seconds value      # Set key with expiration in seconds
EXPIRE key seconds           # Add expiration to existing key
TTL key                      # Check remaining time-to-live in seconds (-1: immortal, -2: expired/not found)
PERSIST key                  # Remove expiration from key

# Inspection
KEYS *                       # List all keys (use SCAN in production)
TYPE key                     # Check data type of key
```
