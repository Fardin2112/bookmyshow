import { buildApp } from './app.js';
import { readEnv } from './config/env.js';
import { registerShutdown } from './bootstrap/shutdown.js';
try {
  const config = readEnv();
  const app = buildApp({ logger: { level: config.logLevel } });
  registerShutdown(app);
  try { await app.listen({ host: config.host, port: config.port }); }
  catch (error) { await app.close(); throw error; }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
