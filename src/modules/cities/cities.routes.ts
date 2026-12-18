import type { FastifyInstance } from 'fastify';
import type { CityService } from './cities.service.js';
import type { PaginationQuery } from '../../shared/types/pagination.types.js';
import { citiesSchema } from './cities.schema.js';
export function registerCityRoutes(app: FastifyInstance, service: CityService) {
  app.get<{ Querystring: PaginationQuery }>('/api/v1/cities', { schema: citiesSchema }, async request => service.list(request.query));
}
