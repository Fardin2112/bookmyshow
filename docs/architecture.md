# Current architecture

Node.js + Fastify + TypeScript + Oxlint. This version serves local JSON sample data.
server.ts reads environment configuration, starts the app, and installs graceful
shutdown handlers. app.ts constructs an isolated app, also used by integration tests.
Bootstrap wires repositories, services, routes, and centralized error handling.

Each module owns its types, query schemas, repository, service, and route. Services
check parent existence and paginate results. Repositories read a per-app copy of the
sample data. Only shared pagination/response contracts live in shared/types.
seeds/index.ts loads linked city -> cinema -> show records and verifies unique IDs,
parent references, and basic show validity. No database seed command is needed.

Future infrastructure remains explicitly unimplemented: MongoDB as source of truth,
Redis cache, Elasticsearch derived search/reindexing, external messaging, JWT,
telemetry, CORS/security plugins, and Docker/Nginx deployment. Their reserved files
are placeholders and are not imported by the running app. Integrations will wrap
provider calls; bootstrap will own client initialization and cleanup when added.
