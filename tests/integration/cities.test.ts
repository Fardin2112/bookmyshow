import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../../src/app.js';

test('cities: lists sample data and paginates consistently', async t => {
  const app = buildApp(); t.after(() => app.close());
  const response = await app.inject('/api/v1/cities');
  assert.equal(response.statusCode, 200);
  const body = response.json();
  assert.ok(body.data.length > 0);
  assert.equal(body.pagination.total, body.data.length);
  
  const paged = await app.inject('/api/v1/cities?page=2&limit=1');
  assert.equal(paged.statusCode, 200);
  assert.deepEqual(paged.json().data, [body.data[1]]);
  assert.equal(paged.json().pagination.total, body.pagination.total);
  const empty = await app.inject('/api/v1/cities?page=999&limit=1');
  assert.deepEqual(empty.json().data, []);
});

test('cities: rejects invalid pagination and unexpected query parameters', async t => {
  const app = buildApp(); t.after(() => app.close());
  for (const query of ['page=0', 'page=1.5', 'limit=101', 'limit=-1', 'page=abc', 'extra=1']) {
    const response = await app.inject('/api/v1/cities?' + query);
    assert.equal(response.statusCode, 400, query);
    assert.equal(response.json().error.code, 'VALIDATION_ERROR');
  }
});
