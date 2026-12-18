import type { PaginationQuery } from '../../shared/types/pagination.types.js';
export interface Cinema { id: string; cityId: string; name: string; address: string }
export interface CinemasQuery extends PaginationQuery { cityId: string }
