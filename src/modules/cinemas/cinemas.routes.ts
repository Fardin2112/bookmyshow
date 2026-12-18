import type { FastifyInstance } from 'fastify';
import type { CinemaService } from './cinemas.service.js';
import type { CinemasQuery } from './cinemas.types.js';
import { cinemasSchema } from './cinemas.schema.js';
export function registerCinemaRoutes(app: FastifyInstance, service: CinemaService) {
  app.get<{ Querystring: CinemasQuery }>('/api/v1/cinemas', { schema: cinemasSchema }, async request => service.list(request.query));
}
