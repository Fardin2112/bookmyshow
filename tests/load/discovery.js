import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend } from 'k6/metrics';

export const options = {
  thresholds: {
    checks: ['rate==1'],
    http_req_failed: ['rate==0'],
    iterations: ['count>0'],
  },
};

const durations = {
  cities: new Trend('cities_ms', true),
  cinemas: new Trend('cinemas_ms', true),
  shows: new Trend('shows_ms', true),
};

function selectRecord(resource, key, id) {
  const query = key ? `?${key}=${encodeURIComponent(id)}` : '';
  const response = http.get(`${__ENV.BASE_URL}/api/v1/${resource}${query}`, {
    tags: { name: resource }, timeout: '5s',
  });
  durations[resource].add(response.timings.duration);
  let records;
  try {
    records = response.json('data');
  } catch {
    // A non-JSON error response must also fail the checks below.
    records = null;
  }
  const valid = check(response, {
    [resource + ' returns 200']: r => r.status === 200,
    [resource + ' has matching records']: () => Array.isArray(records) && records.length > 0
      && records.every(item => item?.id && (!key || item[key] === id)),
  });
  if (valid) return records[(__VU + __ITER - 1) % records.length];
}

export default function () {
  const city = selectRecord('cities');
  const cinema = city && selectRecord('cinemas', 'cityId', city.id);
  if (cinema) selectRecord('shows', 'cinemaId', cinema.id);
  sleep(1);
}
