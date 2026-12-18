import type { FastifyInstance } from 'fastify';
import type { SampleData } from '../../seeds/index.js';
import { createCityRepository } from '../modules/cities/cities.repository.js';
import { createCinemaRepository } from '../modules/cinemas/cinemas.repository.js';
import { createShowRepository } from '../modules/shows/shows.repository.js';
import { createCityService } from '../modules/cities/cities.service.js';
import { createCinemaService } from '../modules/cinemas/cinemas.service.js';
import { createShowService } from '../modules/shows/shows.service.js';
import { registerCityRoutes } from '../modules/cities/cities.routes.js';
import { registerCinemaRoutes } from '../modules/cinemas/cinemas.routes.js';
import { registerShowRoutes } from '../modules/shows/shows.routes.js';
export function registerRoutes(app: FastifyInstance, data: SampleData) {
  const cities = createCityRepository(data.cities);
  const cinemas = createCinemaRepository(data.cinemas);
  registerCityRoutes(app, createCityService(cities));
  registerCinemaRoutes(app, createCinemaService(cinemas, cities));
  registerShowRoutes(app, createShowService(createShowRepository(data.shows), cinemas));
  app.get('/health', async () => ({ status: 'ok', dataSource: 'local-sample' }));
}
