import type { Cinema } from './cinemas.types.js';
export function createCinemaRepository(records: readonly Cinema[]) {
  return {
    findById: (id: string) => records.find(record => record.id === id),
    list: (cityId: string) => records.filter(record => record.cityId === cityId),
  };
}
export type CinemaRepository = ReturnType<typeof createCinemaRepository>;
