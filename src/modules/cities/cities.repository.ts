import type { City } from './cities.types.js';
export function createCityRepository(records: readonly City[]) {
  return {
    findById: (id: string) => records.find(record => record.id === id),
    list: () => records,
  };
}
export type CityRepository = ReturnType<typeof createCityRepository>;
