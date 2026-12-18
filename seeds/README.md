# Local sample data

The app loads these JSON files at startup through seeds/index.ts. There is no database
and no seed command to run. Records are fictional and linked city -> cinema -> show.
The loader checks unique IDs, parent references, show dates, prices, and durations.

Edit data/cities.json, data/cinemas.json, and data/shows.json to change sample content.
Restart development mode after data edits; rebuild before using npm start. Production
builds copy imported JSON files into dist/seeds/data. Dates are fixed demo showtimes,
not a real schedule. Each app instance receives an independent copy of the data.
