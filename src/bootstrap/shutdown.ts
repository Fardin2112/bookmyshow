import type { FastifyInstance } from 'fastify';
export function registerShutdown(app: FastifyInstance) {
  let stopping = false;
  const shutdown = async () => {
    if (stopping) return;
    stopping = true;
    const timeout = setTimeout(() => process.exit(1), 10000).unref();
    try { await app.close(); } catch (error) { app.log.error(error); process.exitCode = 1; }
    finally { clearTimeout(timeout); }
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
  app.addHook('onClose', async () => {
    process.off('SIGINT', shutdown);
    process.off('SIGTERM', shutdown);
  });
}
