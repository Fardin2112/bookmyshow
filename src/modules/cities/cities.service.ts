import type { CityRepository } from './cities.repository.js';
import type { PaginationQuery } from '../../shared/types/pagination.types.js';
import { paginate } from '../../shared/utils/pagination.js';
export function createCityService(repository: CityRepository) {
  return { list(query: PaginationQuery) {
    
    return paginate(repository.list(), query);
  } };
}
export type CityService = ReturnType<typeof createCityService>;
