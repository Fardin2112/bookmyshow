import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../../src/app.js';

test('cinemas: lists sample data and paginates consistently', async t => {
  const app = buildApp(); t.after(() => app.close());
  const response = await app.inject('/api/v1/cinemas?cityId=city-mumbai');
  assert.equal(response.statusCode, 200);
  const body = response.json();
  assert.ok(body.data.length > 0);
  assert.equal(body.pagination.total, body.data.length);
  assert.ok(body.data.every((item: Record<string, unknown>) => item.cityId === 'city-mumbai'));
  const paged = await app.inject('/api/v1/cinemas?cityId=city-mumbai&page=2&limit=1');
  assert.equal(paged.statusCode, 200);
  assert.deepEqual(paged.json().data, [body.data[1]]);
  assert.equal(paged.json().pagination.total, body.pagination.total);
  const empty = await app.inject('/api/v1/cinemas?cityId=city-mumbai&page=999&limit=1');
  assert.deepEqual(empty.json().data, []);
});

test('cinemas: rejects invalid pagination and unexpected query parameters', async t => {
  const app = buildApp(); t.after(() => app.close());
  for (const query of ['page=0', 'page=1.5', 'limit=101', 'limit=-1', 'page=abc', 'extra=1']) {
    const response = await app.inject('/api/v1/cinemas?cityId=city-mumbai&' + query);
    assert.equal(response.statusCode, 400, query);
    assert.equal(response.json().error.code, 'VALIDATION_ERROR');
  }
});

test('cinemas: requires a valid parent and reports missing parents', async t => {
  const app = buildApp(); t.after(() => app.close());
  for (const suffix of ['', '?cityId=', '?cityId=%20', '?cityId=one&cityId=two']) {
    assert.equal((await app.inject('/api/v1/cinemas' + suffix)).statusCode, 400);
  }
  const missing = await app.inject('/api/v1/cinemas?cityId=does-not-exist');
  assert.equal(missing.statusCode, 404);
  assert.equal(missing.json().error.code, 'CITY_NOT_FOUND');
});
