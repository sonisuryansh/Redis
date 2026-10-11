# Login OTP with Redis TTL (Time-To-Live)

Architecture and implementation guide for temporary One-Time Password (OTP) verification using Redis TTL (Time-To-Live) expiration.

---

## 💡 Why Redis for OTP?

Traditional SQL/NoSQL databases require periodic cron jobs or worker processes to delete expired OTPs. With Redis:
1. **Automatic Expiry**: Redis automatically evicts the OTP key when its TTL expires.
2. **Sub-millisecond verification**: Checking if an OTP is valid is an in-memory key lookup.
3. **Built-in Rate Limiting**: Can easily prevent brute force attempts by checking attempts count on the same key.

---

## 🔄 Lifecycle & Workflow

```
[User]                 [API Server]                       [Redis]
  |                          |                              |
  |--- 1. Request OTP ------>|                              |
  |    (email/phone)         |--- 2. Generate 6-digit OTP   |
  |                          |--- 3. SETEX otp:user 300 --->| (Expires in 5 min)
  |                          |                              |
  |<-- 4. Send OTP (SMS) ----|                              |
  |                          |                              |
  |--- 5. Submit OTP ------->|                              |
  |                          |--- 6. GET otp:user --------->|
  |                          |<-- Returns OTP / nil --------|
  |                          |                              |
  |                          |--- 7. If match: DEL key ---->|
  |<-- 8. Login Success -----|                              |
```

---

## 🛠️ Redis Commands Used

```redis
# 1. Store OTP for 5 minutes (300 seconds)
SETEX otp:user@example.com 300 482910

# 2. Check remaining time before expiry
TTL otp:user@example.com

# 3. Retrieve and verify
GET otp:user@example.com

# 4. Invalidate immediately after successful verification
DEL otp:user@example.com
```

---

## 📁 Project Structure

- `src/index.html`: Minimal client interface for requesting and verifying OTP.
- `package.json`: Project dependencies and scripts.
