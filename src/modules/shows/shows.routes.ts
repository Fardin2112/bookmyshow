import type { FastifyInstance } from 'fastify';
import type { ShowService } from './shows.service.js';
import type { ShowsQuery } from './shows.types.js';
import { showsSchema } from './shows.schema.js';
export function registerShowRoutes(app: FastifyInstance, service: ShowService) {
  app.get<{ Querystring: ShowsQuery }>('/api/v1/shows', { schema: showsSchema }, async request => service.list(request.query));
}
