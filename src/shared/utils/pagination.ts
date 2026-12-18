import type { PaginationQuery } from '../types/pagination.types.js';
import type { ListResponse } from '../types/api-response.types.js';
export const paginationProperties = {
  page: { type: 'integer', minimum: 1, maximum: 1000000, default: 1 },
  limit: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
} as const;
export function paginate<T>(items: readonly T[], query: PaginationQuery): ListResponse<T> {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  return { data: items.slice((page - 1) * limit, page * limit), pagination: { page, limit, total: items.length, totalPages: Math.ceil(items.length / limit) } };
}
