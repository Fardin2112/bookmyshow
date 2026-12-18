import type { FastifyInstance } from 'fastify';
import { loadSampleData } from '../../seeds/index.js';
import { registerErrorHandler } from './error-handler.js';
import { registerRoutes } from './routes.js';
export function bootstrap(app: FastifyInstance) {
  registerErrorHandler(app);
  registerRoutes(app, loadSampleData());
}
