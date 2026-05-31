# Real-Time Chat Platform

A production-grade, real-time messaging application built with Java Spring Boot, WebSockets (STOMP), React, and MongoDB. Features JWT authentication, room-based chat, message persistence, and load-tested for 500+ concurrent WebSocket connections.

## Demo

https://github.com/yourusername/chat/raw/main/demo.mov

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Docker Network                       │
│                                                          │
│  ┌─────────────┐    ┌──────────────┐    ┌────────────┐  │
│  │   React     │    │ Spring Boot  │    │  MongoDB   │  │
│  │  (Nginx)    │───►│   Backend    │───►│            │  │
│  │  port 3000  │    │  port 8080   │    │ port 27017 │  │
│  └─────────────┘    └──────────────┘    └────────────┘  │
│                            │                             │
│                     WebSocket (STOMP)                    │
│                     /ws endpoint                         │
└─────────────────────────────────────────────────────────┘
```

### Real-Time Message Flow

```
User A types message
    → React sends to /app/chat.send (WebSocket)
    → ChatController receives it
    → Saves to MongoDB (persistence)
    → Broadcasts to /topic/room.{roomId}
    → All subscribers receive instantly ✅

User B opens room later
    → GET /rooms/{id}/messages (REST)
    → Loads full history from MongoDB ✅
```

### JWT Auth Flow

```
Login → JWT token generated
Every request → JWT in Authorization header
JwtAuthFilter → validates token → sets SecurityContext
WebSocketAuthInterceptor → validates token on WS connect
```

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Language | Java 21 | Backend |
| Framework | Spring Boot 3.4 | REST API + WebSocket |
| WebSocket | STOMP over SockJS | Real-time messaging |
| Auth | Spring Security + JWT | Authentication |
| Database | MongoDB 7 | Message persistence |
| Frontend | React + Vite | Chat UI |
| Web Server | Nginx | Serve React in Docker |
| Containerisation | Docker Compose | Full stack deployment |

---

## Features

- **JWT Authentication** — Register, login, secure endpoints
- **Room Management** — Create, join, leave chat rooms
- **Real-time Messaging** — Instant message delivery via WebSockets
- **Message Persistence** — Full chat history stored in MongoDB
- **Join/Leave Notifications** — Real-time room activity notifications
- **Message History** — Offline users see all missed messages on joining
- **500+ Concurrent Connections** — Load tested with k6

---

## Why These Technology Choices (Interview Ready)

### Why Spring Boot over Node.js for WebSockets?
- **Type safety** — Java's strong typing prevents runtime errors
- **Spring Security** — Battle-tested JWT + WebSocket auth integration
- **STOMP protocol** — Higher-level messaging semantics (topics, queues) vs raw WebSockets
- **Production maturity** — Spring's WebSocket support is enterprise-grade

### Why STOMP over raw WebSockets?
- **Raw WebSocket** — just a pipe, no routing, no message structure
- **STOMP** — messaging protocol with `subscribe`, `send`, `destination` concepts
- Enables topic-based routing: `/topic/room.123` → only room 123 members get messages
- Spring has built-in `@MessageMapping` support — clean controller pattern

### Why MongoDB over PostgreSQL for chat?
- **Schema flexibility** — messages don't need rigid schema
- **Write performance** — high-frequency message inserts
- **Document model** — natural fit for message objects
- Trade-off: no ACID transactions across collections (acceptable for chat)

### Why SockJS?
- Fallback for environments that block WebSockets (corporate firewalls)
- Tries WebSocket first, falls back to HTTP long-polling
- Transparent to the application — same API either way

### JWT vs Session Auth
| JWT | Sessions |
|---|---|
| Stateless | Stateful |
| Scales horizontally | Requires shared session store |
| Works for WebSockets | Harder for WS |
| Can't invalidate before expiry | Easy to invalidate |

We chose JWT for stateless scaling and WebSocket compatibility.

---

## API Endpoints

### REST API

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | No | Register new user |
| POST | `/auth/login` | No | Login, get JWT |
| GET | `/rooms` | Yes | List all rooms |
| POST | `/rooms` | Yes | Create room |
| GET | `/rooms/{id}` | Yes | Get room details |
| POST | `/rooms/{id}/join` | Yes | Join room |
| POST | `/rooms/{id}/leave` | Yes | Leave room |
| GET | `/rooms/{id}/messages` | Yes | Get message history |
| GET | `/actuator/health` | No | Health check |

### WebSocket Destinations

| Direction | Destination | Description |
|---|---|---|
| Send | `/app/chat.send` | Send a message |
| Send | `/app/chat.join` | Join notification |
| Send | `/app/chat.leave` | Leave notification |
| Subscribe | `/topic/room.{roomId}` | Receive room messages |

---

## Running Locally

### Prerequisites
- Java 21
- Maven 3.9+
- Node 20+
- Docker Desktop
- MongoDB (via Docker)

### Backend
```bash
git clone https://github.com/yourusername/chat.git
cd chat

# Start MongoDB
docker compose up mongodb -d

# Run backend
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

---

## Running with Docker

```bash
git clone https://github.com/yourusername/chat.git
cd chat
docker compose up -d --build
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`

---

## Project Structure

```
chat/
├── src/main/java/com/avinash/chat/
│   ├── controller/
│   │   ├── AuthController.java      # POST /auth/register, /auth/login
│   │   ├── RoomController.java      # Room CRUD + join/leave
│   │   └── ChatController.java      # WebSocket message handlers
│   ├── service/
│   │   ├── AuthService.java         # Register, login, JWT generation
│   │   ├── RoomService.java         # Room management logic
│   │   └── ChatService.java         # Message save + history
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── RoomRepository.java
│   │   └── MessageRepository.java
│   ├── model/
│   │   ├── User.java                # MongoDB document
│   │   ├── Room.java                # MongoDB document
│   │   └── Message.java             # MongoDB document
│   ├── dto/
│   │   ├── LoginRequest.java
│   │   ├── RegisterRequest.java
│   │   ├── AuthResponse.java
│   │   ├── ChatMessage.java
│   │   └── CreateRoomRequest.java
│   └── config/
│       ├── JwtUtil.java             # JWT generation + validation
│       ├── JwtAuthFilter.java       # HTTP request JWT filter
│       ├── WebSocketAuthInterceptor.java  # WebSocket JWT auth
│       ├── SecurityConfig.java      # Spring Security config
│       └── WebSocketConfig.java     # STOMP configuration
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── RoomList.jsx
│   │   │   └── ChatRoom.jsx
│   │   ├── hooks/
│   │   │   └── useWebSocket.js      # WebSocket connection hook
│   │   ├── services/
│   │   │   └── api.js               # Axios HTTP client
│   │   └── App.jsx
│   └── Dockerfile
├── Dockerfile
├── docker-compose.yml
└── demo.mov
```

---

## MongoDB Collections

```javascript
// users
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (BCrypt hashed),
  createdAt: DateTime
}

// rooms
{
  _id: ObjectId,
  name: String,
  description: String,
  createdBy: String,
  members: Set<String>,
  createdAt: DateTime
}

// messages
{
  _id: ObjectId,
  content: String,
  sender: String,
  roomId: String,
  type: Enum (CHAT, JOIN, LEAVE),
  timestamp: DateTime
}
```

---

## Performance

Load tested with k6:

```
500 concurrent WebSocket connections
Duration: 30 seconds

✓ status is 101 — 100% success rate
avg connect time:  52ms
p95 connect time:  109ms
failed connections: 0
```

To run the load test:
```bash
brew install k6
k6 run load-test.js
```

---

## Security

- Passwords hashed with **BCrypt**
- JWT tokens expire after **24 hours**
- JWT validated on every HTTP request via `JwtAuthFilter`
- JWT validated on WebSocket connect via `WebSocketAuthInterceptor`
- CORS restricted to allowed origins
- CSRF disabled (stateless JWT auth)

---

## Configuration

| Property | Default | Description |
|---|---|---|
| `app.jwt.secret` | - | JWT signing secret (min 32 chars) |
| `app.jwt.expiration` | `86400000` | Token expiry in ms (24h) |
| `SPRING_MONGODB_URI` | `mongodb://localhost:27017/chatdb` | MongoDB connection |
| `server.port` | `8080` | Backend port |