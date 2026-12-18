import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../../src/app.js';

test('shows: lists sample data and paginates consistently', async t => {
  const app = buildApp(); t.after(() => app.close());
  const response = await app.inject('/api/v1/shows?cinemaId=cinema-mumbai-central');
  assert.equal(response.statusCode, 200);
  const body = response.json();
  assert.ok(body.data.length > 0);
  assert.equal(body.pagination.total, body.data.length);
  assert.ok(body.data.every((item: Record<string, unknown>) => item.cinemaId === 'cinema-mumbai-central'));
  const paged = await app.inject('/api/v1/shows?cinemaId=cinema-mumbai-central&page=2&limit=1');
  assert.equal(paged.statusCode, 200);
  assert.deepEqual(paged.json().data, [body.data[1]]);
  assert.equal(paged.json().pagination.total, body.pagination.total);
  const empty = await app.inject('/api/v1/shows?cinemaId=cinema-mumbai-central&page=999&limit=1');
  assert.deepEqual(empty.json().data, []);
});

test('shows: rejects invalid pagination and unexpected query parameters', async t => {
  const app = buildApp(); t.after(() => app.close());
  for (const query of ['page=0', 'page=1.5', 'limit=101', 'limit=-1', 'page=abc', 'extra=1']) {
    const response = await app.inject('/api/v1/shows?cinemaId=cinema-mumbai-central&' + query);
    assert.equal(response.statusCode, 400, query);
    assert.equal(response.json().error.code, 'VALIDATION_ERROR');
  }
});

test('shows: requires a valid parent and reports missing parents', async t => {
  const app = buildApp(); t.after(() => app.close());
  for (const suffix of ['', '?cinemaId=', '?cinemaId=%20', '?cinemaId=one&cinemaId=two']) {
    assert.equal((await app.inject('/api/v1/shows' + suffix)).statusCode, 400);
  }
  const missing = await app.inject('/api/v1/shows?cinemaId=does-not-exist');
  assert.equal(missing.statusCode, 404);
  assert.equal(missing.json().error.code, 'CINEMA_NOT_FOUND');
});
