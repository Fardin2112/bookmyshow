import type { PaginationMeta } from './pagination.types.js';
export interface ListResponse<T> { data: T[]; pagination: PaginationMeta }
export interface ErrorResponse { error: { code: string; message: string } }
