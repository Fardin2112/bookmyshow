# Local sample API

All routes are public, read-only GET endpoints. Data is fictional demo data.

| Route | Query | Behavior |
| --- | --- | --- |
| /health | None | Health and local-sample data source |
| /api/v1/cities | page, limit | List cities |
| /api/v1/cinemas | Required cityId; page, limit | Cinemas belonging to a city |
| /api/v1/shows | Required cinemaId; page, limit | Shows belonging to a cinema |

page defaults to 1 (range 1–1000000); limit defaults to 20 (range 1–100).
Unknown query parameters and invalid values return 400. Unknown parent IDs return
404. Pages beyond the available records return an empty data array. Results retain
sample-file order. Show times include a timezone offset; prices are in INR.
Demo shows have fixed dates and are not filtered by the current date.

List responses have data and pagination fields:

```json
{"data":[],"pagination":{"page":1,"limit":20,"total":0,"totalPages":0}}
```

Errors use this shape:

```json
{"error":{"code":"CITY_NOT_FOUND","message":"City not found"}}
```

Validation errors use VALIDATION_ERROR, unknown routes NOT_FOUND, unknown cinemas
CINEMA_NOT_FOUND, and unexpected server failures INTERNAL_ERROR.
