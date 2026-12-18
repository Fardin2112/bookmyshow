# API test commands

Run from the project root with k6 on your PATH. Each load test starts and stops
its own local sample API. Each user loads cities → cinemas → shows, then waits
one second before repeating.

## Constant load

```powershell
npm run test:constant -- --users 100 --seconds 30
```

Start all 100 users immediately and hold for 30 seconds. Use this to test a
sudden burst of connections. The original `npm run test:load` works the same way.

## Gradual load

```powershell
npm run test:ramp -- --users 100 --seconds 30 --ramp-up 10 --ramp-down 5
```

Increase from 0 to 100 users over 10 seconds, hold for 30, then return to 0
over 5 seconds. The schedule lasts 45 seconds. Active requests may finish later.

| Option | Default | Meaning |
| --- | ---: | --- |
| `--users` | 5 | Target concurrent users |
| `--seconds` | 10 | Seconds at target |
| `--ramp-up` | 10 | Seconds to reach target, ramp only |
| `--ramp-down` | 5 | Seconds to return to zero, ramp only |

Use positive whole numbers. Keep the standalone `--` before the options.

## Compare results

Run one mode at a time with the same target and hold time. Compare
`http_req_failed` (failure rate), `http_reqs` (requests per second), and
`http_req_duration` p(95) (time for 95% of requests). Ramp summaries include
the lower-load stages. Failures only during a sudden start suggest connection
pressure. They do not establish the cause.

Any failed HTTP request, failed response check, or zero completed iterations
fails the run. For functional checks without load, use `npm test`.
Use `npm run check` to include TypeScript and lint checks.
