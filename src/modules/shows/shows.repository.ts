import type { Show } from './shows.types.js';
export function createShowRepository(records: readonly Show[]) {
  return {
    findById: (id: string) => records.find(record => record.id === id),
    list: (cinemaId: string) => records.filter(record => record.cinemaId === cinemaId),
  };
}
export type ShowRepository = ReturnType<typeof createShowRepository>;
