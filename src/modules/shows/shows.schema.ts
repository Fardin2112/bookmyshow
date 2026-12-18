import { paginationProperties } from '../../shared/utils/pagination.js';
export const showsSchema = {
  querystring: {
    type: 'object', additionalProperties: false,
    required: ['cinemaId'],
    properties: { ...paginationProperties, cinemaId: { type: 'string', minLength: 1, maxLength: 100, pattern: '^[a-zA-Z0-9_-]+$' } },
  },
};
