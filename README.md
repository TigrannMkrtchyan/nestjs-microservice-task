# NestJS gRPC Microservices

Two NestJS services communicating over gRPC:

- **Producer** — reads `users.json`, filters users with `age > 18`, exposes the result via gRPC on port `50051`
- **Consumer** — calls the Producer over gRPC on startup and logs the filtered users

## Project Structure

```
nestjs-microservice-task/
├── producer/
│   ├── src/
│   │   ├── data/users.json          # User data source
│   │   ├── proto/users.proto        # gRPC schema
│   │   ├── users/
│   │   │   ├── users.controller.ts  # gRPC handler
│   │   │   ├── users.module.ts
│   │   │   └── users.service.ts     # Reads & filters JSON
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── ...
├── consumer/
│   ├── src/
│   │   ├── proto/users.proto        # Shared gRPC schema
│   │   ├── app.module.ts            # Registers gRPC client
│   │   ├── app.service.ts           # Calls producer, logs results
│   │   └── main.ts
│   └── ...
└── docker-compose.yml
```

## Running with Docker (Recommended)

```bash
docker-compose up --build
```

The consumer logs appear in the `grpc-consumer` container output. To see them:

```bash
docker-compose logs -f consumer
```

Expected output:
```
Filtered Users: [
  { "id": 1, "name": "Alice", "age": 25 },
  { "id": 3, "name": "Charlie", "age": 30 },
  { "id": 5, "name": "Eve", "age": 22 },
  { "id": 6, "name": "Frank", "age": 19 }
]
```

## Running Locally

### Prerequisites

- Node.js 18+
- npm

### Step 1 — Start the Producer

```bash
cd producer
npm install
npm run build
npm run start:prod
```

The producer gRPC service starts on `localhost:50051`.

### Step 2 — Start the Consumer (new terminal)

```bash
cd consumer
npm install
npm run build
npm run start:prod
```

The consumer connects to the producer, fetches filtered users, and prints them to the console.

### Development mode (with hot reload)

```bash
# Terminal 1 — Producer
cd producer && npm install && npm run start:dev

# Terminal 2 — Consumer
cd consumer && npm install && npm run start:dev
```

## gRPC API

**Proto file:** `proto/users.proto`

```proto
service UserService {
  rpc GetFilteredUsers (Empty) returns (UserList);
}
```

| Field        | Type   | Description                    |
|--------------|--------|--------------------------------|
| `id`         | int32  | Unique user identifier         |
| `name`       | string | User's name                    |
| `age`        | int32  | User's age                     |

Filter rule: only users with `age > 18` are returned.
