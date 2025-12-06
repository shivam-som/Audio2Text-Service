# VoiceOwl – Assignment  
Node.js + TypeScript + MongoDB + Azure Speech (Mocked)

A complete minimal yet scalable transcription service that supports:
- Audio URL ingestion
- Mocked transcription & Azure Speech transcription
- MongoDB storage
- Indexing strategy for large datasets
- Scalability design
- Optional frontend (React + TS)
- Optional realtime/workflow extensions

<img width="1341" height="893" alt="image" src="https://github.com/user-attachments/assets/363c684e-486d-42ea-9b96-87a69af7d1f5" />

---

# 🚀 Backend Setup

## 1️⃣ Install Dependencies
```
cd backend
npm install
```

## 2️⃣ Create `.env`
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/voiceowl
AZURE_SPEECH_KEY=your-azure-key
AZURE_SPEECH_REGION=your-region
```

## 3️⃣ Start Server
```
npm run dev
```

Server runs at:
```
http://localhost:4000
```

---

# 📌 API Documentation

## 1️⃣ POST /transcription
**Body:**
```json
{
  "audioUrl": "https://example.com/sample.mp3"
}
```

**Response:**
```json
{
  "_id": "65a7d8e29c28b25f1e7d9c11",
  "message": "Transcription completed"
}
```

---

## 2️⃣ GET /transcriptions  
Returns only last **30 days** records.

---

## 3️⃣ POST /azure-transcription
**Body:**
```json
{
  "audioUrl": "https://example.com/sample.mp3"
}
```

Uses Azure SDK (mock if no key).  
Saves transcription with `source: "azure"`.

---

# 🧪 Running Tests
```
npm run test
```

---

# 🗄 MongoDB Indexing (Required)

Query used:
```ts
Transcription.find({
  createdAt: { $gte: new Date(Date.now() - 30*24*60*60*1000) }
})
```

### Recommended Index for 100M+ documents:
```
db.transcriptions.createIndex({ createdAt: 1 })
```

Why?
- Optimizes range-based queries  
- Prevents collection scans  
- Works well with TTL or time-bounded datasets  

---

# ⚙ Scalability Design (Required)

To handle **10k+ concurrent requests**:

## 1️⃣ Horizontal Scaling
- Run multiple Node.js instances  
- Use a load balancer (NGINX, AWS ALB)

## 2️⃣ Message Queue for Heavy Tasks
- Offload transcription to workers
- Use SQS, RabbitMQ, Kafka

## 3️⃣ Containerization & Autoscaling
- Dockerize backend
- Deploy on Kubernetes, ECS, or AKS
- Auto-scale based on CPU/memory/load

## 4️⃣ Distributed Caching
- Redis caching for:
  - duplicate transcription requests
  - GET /transcriptions

## 5️⃣ Rate Limiting + Circuit Breaking
- Prevent abuse & throttling  
- Resilient Azure API calls  

---

# 🔌 Azure Speech Integration Notes

If Azure SDK is used:

- Transcription handled via `SpeechRecognizer`
- Uses API key from env vars
- Retries with exponential backoff for failures
- Graceful timeout handling

Mocking is also supported using `stub mode`.

---

# 🎧 Realtime / Workflow (Optional Bonus)

## Option A – WebSocket Realtime Streaming
- Accept fake audio chunks  
- Return partial dummy transcripts  
- Store streaming session metadata  

## Option B – Workflow Engine
States:
```
UPLOADED → TRANSCRIBED → REVIEW → APPROVED
```

Uses MongoDB to persist workflow state.

---

# 🌐 Frontend (Optional Full-Stack Task)

Tech stack:
- React + TypeScript
- Axios / fetch
- Vite

Features:
- Input audio URL
- Trigger transcription
- Show transcription ID
- List transcriptions from backend

Run frontend:
```
cd frontend
npm install
npm run dev
```


