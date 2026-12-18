import Fastify from 'fastify';
import { bootstrap } from './bootstrap/index.js';
export function buildApp(options: { logger?: boolean | { level: string } } = {}) {
  const app = Fastify({ logger: options.logger ?? false, ajv: { customOptions: { removeAdditional: false, coerceTypes: true } } });
  bootstrap(app);
  return app;
}
