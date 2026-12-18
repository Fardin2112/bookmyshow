import type { CinemaRepository } from './cinemas.repository.js';
import type { CityRepository } from '../cities/cities.repository.js';
import type { CinemasQuery } from './cinemas.types.js';
import { AppError } from '../../shared/errors/app-error.js';
import { paginate } from '../../shared/utils/pagination.js';
export function createCinemaService(repository: CinemaRepository, parentRepository: CityRepository) {
  return { list(query: CinemasQuery) {
    if (!parentRepository.findById(query.cityId)) throw new AppError(404, 'CITY_NOT_FOUND', 'City not found');
    return paginate(repository.list(query.cityId), query);
  } };
}
export type CinemaService = ReturnType<typeof createCinemaService>;
