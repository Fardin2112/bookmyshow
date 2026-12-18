import { paginationProperties } from '../../shared/utils/pagination.js';
export const citiesSchema = {
  querystring: {
    type: 'object', additionalProperties: false,
    
    properties: { ...paginationProperties },
  },
};
