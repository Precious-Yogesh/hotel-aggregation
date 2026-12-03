# hotel-offer-orchestrator

# Hotel Aggregation API

A simple hotel aggregation API built using Node.js and Express. It fetches hotel data from two mock suppliers, removes duplicate hotels, and returns the cheapest available price for each hotel.

Redis is used for caching, Temporal handles the workflow, and Docker Compose runs all services.

## Tech Used

- Node.js and Express
- Redis
- Temporal
- Docker and Docker Compose

## Setup

Clone the project and install dependencies:

```bash
git clone <repository-url>
cd hotel-aggregation
npm install
```

Create a `.env` file:

```env
PORT=4800
NODE_ENV=development
REDIS_URL=redis://127.0.0.1:6379
TEMPORAL_ADDRESS=localhost:7233
TEMPORAL_NAMESPACE=default
TEMPORAL_TASK_QUEUE=hotel-task-queue
```

Start the application:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

## API

**Get hotels by city**

```http
GET /api/hotels?city=delhi
```

**Filter by price**

```http
GET /api/hotels?city=delhi&minPrice=1000&maxPrice=5000
```

**Mock supplier APIs**

```http
GET /supplierA/hotels?city=delhi
GET /supplierB/hotels?city=delhi
```

## How It Works

1. The API first checks Redis for cached data.
2. If data is not available, it starts a Temporal workflow.
3. Temporal fetches hotels from both suppliers in parallel.
4. Duplicate hotels are removed based on their names.
5. The cheapest price is selected for each hotel.
6. Price filters are applied if provided.
7. The result is stored in Redis for 5 minutes.

## Services

| Service | URL / Port |
|---|---|
| API | http://localhost:4800 |
| Temporal UI | http://localhost:8233 |
| Redis | localhost:6379 |
| Temporal | localhost:7233 |

## Useful Commands

```bash
# View all services
docker compose ps

# View logs
docker compose logs -f

# View worker logs
docker compose logs -f worker

# Stop services
docker compose down

# Stop services and remove Redis data
docker compose down -v
```

## Testing

Test the API:

```bash
curl "http://localhost:4800/api/hotels?city=delhi"
```

To test Redis caching, clear the cache first:

```bash
docker compose exec redis redis-cli DEL "hotels:delhi:min:all:max:all"
```

Call the API twice. The first request should execute the Temporal workflow, while the second should return the cached result.

## Notes

- Supplier data is currently mocked.
- Duplicate hotels are matched using hotel names.
- The cheapest supplier offer is returned.
- Redis cache expires after 300 seconds (5 minutes).