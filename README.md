# BookMyShow API

Runnable, read-only cities, cinemas, and shows APIs using **local fictional sample
data**. No database services are required. Includes 3 cities, 4 cinemas, and 8 shows.

## Run locally

Use Node.js 24 or newer. From this folder:

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:3000/health or these API URLs:

- http://127.0.0.1:3000/api/v1/cities
- http://127.0.0.1:3000/api/v1/cinemas?cityId=city-mumbai
- http://127.0.0.1:3000/api/v1/shows?cinemaId=cinema-mumbai-central

Add page=1 and limit=20 query parameters for pagination. Each list returns data
and pagination metadata. Missing/invalid query values return 400; unknown city or
cinema IDs return 404. See [API details](docs/api.md).

Optional: copy .env.example to .env to customize HOST, PORT, or LOG_LEVEL. Defaults
are 127.0.0.1, 3000, and info. Stop the server with Ctrl+C.

## Build and verify

```powershell
npm run check
npm run build
npm start
```

check runs type checking, Oxlint, and API integration tests. build compiles the app
and copies its imported sample JSON files into dist. start runs the compiled app.

The stack uses Fastify, TypeScript 7, and Oxlint. Exact dependency versions are
recorded in package.json and package-lock.json.

## Load testing with k6

Choose a constant or gradual load. See [Test details](docs/readme/test-details.md)
for options, defaults, and how to compare results.

```powershell
npm run test:constant -- --users 20 --seconds 30
npm run test:ramp -- --users 20 --seconds 30 --ramp-up 10 --ramp-down 5
```

The original `npm run test:load` still runs constant load. Both modes default to
5 users for 10 seconds at target. The runner starts a temporary copy of the API on
a free local port with sample data and request logging off, then closes it.
You can leave your development server running separately.

Each user requests cities, selects a city, requests its cinemas, selects a
cinema, requests its shows, and waits one second before repeating. k6 allows
in-progress iterations to finish after the requested duration. The test expects
nonempty lists with matching IDs, as provided by the sample data. It exits with
a failure if any check or HTTP request fails or no iteration completes.

Read `http_reqs` for total requests and throughput. The `cities_ms`, `cinemas_ms`,
and `shows_ms` rows show per-route timings. The p(95) column gives the time
within which 95% of those requests completed.

## Scope

These are public discovery endpoints, without booking or data modification APIs.
Sample records are loaded at startup, not persisted to a database. Shows have fixed
demo dates and are not filtered by today's date. Edit seeds/data and restart/rebuild
to change them. See [seed notes](seeds/README.md).

MongoDB, Redis, Elasticsearch, messaging, JWT, telemetry, CORS/security plugins,
Docker, and Nginx remain reserved placeholders. They are not needed or started by
this version. See [architecture](docs/architecture.md).

## Project tree

Generated node_modules/ and dist/ are omitted.

```text
bookmyshow/
├── docker/
│   ├── app/
│   │   └── Dockerfile
│   ├── elasticsearch/
│   │   └── elasticsearch.yml
│   ├── mongodb/
│   │   └── mongod.conf
│   ├── nginx/
│   │   ├── conf.d/
│   │   │   └── app.conf
│   │   └── nginx.conf
│   └── redis/
│       └── redis.conf
├── docs/
│   ├── readme/
│   │   └── test-details.md
│   ├── api.md
│   └── architecture.md
├── scripts/
│   ├── load-test.ts
│   └── reindex.ts
├── seeds/
│   ├── data/
│   │   ├── cinemas.json
│   │   ├── cities.json
│   │   └── shows.json
│   ├── index.ts
│   └── README.md
├── src/
│   ├── bootstrap/
│   │   ├── cors.ts
│   │   ├── elasticsearch.ts
│   │   ├── error-handler.ts
│   │   ├── helmet.ts
│   │   ├── index.ts
│   │   ├── jwt.ts
│   │   ├── logger.ts
│   │   ├── messaging.ts
│   │   ├── mongodb.ts
│   │   ├── redis.ts
│   │   ├── routes.ts
│   │   ├── shutdown.ts
│   │   └── telemetry.ts
│   ├── config/
│   │   └── env.ts
│   ├── integrations/
│   │   ├── email/
│   │   │   ├── email.client.ts
│   │   │   └── email.types.ts
│   │   ├── sms/
│   │   │   ├── sms.client.ts
│   │   │   └── sms.types.ts
│   │   └── whatsapp/
│   │       ├── whatsapp.client.ts
│   │       └── whatsapp.types.ts
│   ├── modules/
│   │   ├── cinemas/
│   │   │   ├── cinemas.repository.ts
│   │   │   ├── cinemas.routes.ts
│   │   │   ├── cinemas.schema.ts
│   │   │   ├── cinemas.service.ts
│   │   │   └── cinemas.types.ts
│   │   ├── cities/
│   │   │   ├── cities.repository.ts
│   │   │   ├── cities.routes.ts
│   │   │   ├── cities.schema.ts
│   │   │   ├── cities.service.ts
│   │   │   └── cities.types.ts
│   │   └── shows/
│   │       ├── shows.repository.ts
│   │       ├── shows.routes.ts
│   │       ├── shows.schema.ts
│   │       ├── shows.service.ts
│   │       └── shows.types.ts
│   ├── shared/
│   │   ├── auth/
│   │   │   └── authenticate.ts
│   │   ├── errors/
│   │   │   └── app-error.ts
│   │   ├── types/
│   │   │   ├── api-response.types.ts
│   │   │   └── pagination.types.ts
│   │   └── utils/
│   │       ├── date.ts
│   │       └── pagination.ts
│   ├── app.ts
│   └── server.ts
├── tests/
│   ├── fixtures/
│   │   └── .gitkeep
│   ├── helpers/
│   │   └── .gitkeep
│   ├── integration/
│   │   ├── app.test.ts
│   │   ├── cinemas.test.ts
│   │   ├── cities.test.ts
│   │   └── shows.test.ts
│   └── load/
│       └── discovery.js
├── .dockerignore
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── compose.yaml
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.build.json
└── tsconfig.json
```
