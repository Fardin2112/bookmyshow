import type { ShowRepository } from './shows.repository.js';
import type { CinemaRepository } from '../cinemas/cinemas.repository.js';
import type { ShowsQuery } from './shows.types.js';
import { AppError } from '../../shared/errors/app-error.js';
import { paginate } from '../../shared/utils/pagination.js';
export function createShowService(repository: ShowRepository, parentRepository: CinemaRepository) {
  return { list(query: ShowsQuery) {
    if (!parentRepository.findById(query.cinemaId)) throw new AppError(404, 'CINEMA_NOT_FOUND', 'Cinema not found');
    return paginate(repository.list(query.cinemaId), query);
  } };
}
export type ShowService = ReturnType<typeof createShowService>;
