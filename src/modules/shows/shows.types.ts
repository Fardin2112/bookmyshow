import type { PaginationQuery } from '../../shared/types/pagination.types.js';
export interface Show { id: string; cinemaId: string; movieTitle: string; language: string; format: string; startsAt: string; durationMinutes: number; price: number; currency: string }
export interface ShowsQuery extends PaginationQuery { cinemaId: string }
