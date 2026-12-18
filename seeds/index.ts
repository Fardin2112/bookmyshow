import cities from './data/cities.json' with { type: 'json' };
import cinemas from './data/cinemas.json' with { type: 'json' };
import shows from './data/shows.json' with { type: 'json' };
import type { City } from '../src/modules/cities/cities.types.js';
import type { Cinema } from '../src/modules/cinemas/cinemas.types.js';
import type { Show } from '../src/modules/shows/shows.types.js';
export interface SampleData { cities: City[]; cinemas: Cinema[]; shows: Show[] }
export function loadSampleData(): SampleData {
  const data = structuredClone({ cities, cinemas, shows });
  for (const records of Object.values(data)) {
    const ids = records.map(record => record.id);
    if (ids.some(id => !id.trim()) || new Set(ids).size !== ids.length) throw new Error('Seed IDs must be nonempty and unique');
  }
  if (data.cinemas.some(cinema => !data.cities.some(city => city.id === cinema.cityId))) throw new Error('Seed cinema references unknown city');
  if (data.shows.some(show => !data.cinemas.some(cinema => cinema.id === show.cinemaId) || !Number.isFinite(Date.parse(show.startsAt)) || show.price < 0 || show.durationMinutes <= 0)) throw new Error('Invalid show seed');
  return data;
}
