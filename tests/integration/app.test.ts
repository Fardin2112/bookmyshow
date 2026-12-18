import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../../src/app.js';
import { readEnv } from '../../src/config/env.js';

test('health, unknown routes and complete city -> cinema -> show flow', async t => {
  const app = buildApp(); t.after(() => app.close());
  assert.deepEqual((await app.inject('/health')).json(), { status: 'ok', dataSource: 'local-sample' });
  assert.equal((await app.inject('/missing')).statusCode, 404);
  const cities = (await app.inject('/api/v1/cities')).json().data;
  for (const city of cities) {
    const cinemas = (await app.inject('/api/v1/cinemas?cityId=' + city.id)).json().data;
    assert.ok(cinemas.length);
    for (const cinema of cinemas) {
      const shows = (await app.inject('/api/v1/shows?cinemaId=' + cinema.id)).json().data;
      assert.ok(shows.length);
      assert.ok(shows.every((show: { cinemaId: string }) => show.cinemaId === cinema.id));
    }
  }
});
test('configuration validates port and log level', () => {
  assert.equal(readEnv({}).port, 3000);
  for (const PORT of ['0', '65536', 'abc', '3.5', '']) assert.throws(() => readEnv({ PORT }));
  assert.throws(() => readEnv({ LOG_LEVEL: 'unknown' }));
});
test('unexpected failures hide internal details', async t => {
  const app = buildApp(); t.after(() => app.close());
  app.get('/failure', async () => { throw new Error('private implementation detail'); });
  const response = await app.inject('/failure');
  assert.equal(response.statusCode, 500);
  assert.deepEqual(response.json(), { error: { code: 'INTERNAL_ERROR', message: 'Internal server error' } });
});
