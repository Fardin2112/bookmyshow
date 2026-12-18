import { paginationProperties } from '../../shared/utils/pagination.js';
export const cinemasSchema = {
  querystring: {
    type: 'object', additionalProperties: false,
    required: ['cityId'],
    properties: { ...paginationProperties, cityId: { type: 'string', minLength: 1, maxLength: 100, pattern: '^[a-zA-Z0-9_-]+$' } },
  },
};
