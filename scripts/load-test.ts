import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { parseArgs } from 'node:util';
import { buildApp } from '../src/app.js';

function positiveInteger(value: string, name: string) {
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    throw new Error(`--${name} must be a positive whole number`);
  }
  return value;
}

async function run() {
  const { values } = parseArgs({
    options: {
      users: { type: 'string', default: '5' },
      seconds: { type: 'string', default: '10' },
      ramp: { type: 'boolean' },
      'ramp-up': { type: 'string' },
      'ramp-down': { type: 'string' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) {
    console.log('npm run test:constant -- --users 5 --seconds 10');
    console.log('npm run test:ramp -- --users 5 --seconds 10 --ramp-up 10 --ramp-down 5');
    console.log('Defaults shown. --seconds is time at the target user count, excluding ramps.');
    return;
  }
  const users = positiveInteger(values.users, 'users');
  const seconds = positiveInteger(values.seconds, 'seconds');
  if (!values.ramp && (values['ramp-up'] !== undefined || values['ramp-down'] !== undefined)) {
    throw new Error('Use npm run test:ramp for --ramp-up or --ramp-down.');
  }
  const up = positiveInteger(values['ramp-up'] ?? '10', 'ramp-up');
  const down = positiveInteger(values['ramp-down'] ?? '5', 'ramp-down');
  const profile = values.ramp
    ? ['--vus', '0', '--stage', `${up}s:${users}`, '--stage', `${seconds}s:${users}`, '--stage', `${down}s:0`]
    : ['--vus', users, '--duration', seconds + 's'];
  const app = buildApp();
  try {
    const url = await app.listen({ host: '127.0.0.1', port: 0 });
    console.log(`Testing ${url} with ${users} virtual users for ${seconds}s at target`);
    if (values.ramp) console.log(`Ramp up ${up}s, hold ${seconds}s, ramp down ${down}s`);
    const child = spawn('k6', [
      'run', '--no-usage-report', ...profile,
      '-e', 'BASE_URL=' + url, 'tests/load/discovery.js',
    ], { stdio: 'inherit' });
    const [code] = await once(child, 'exit');
    process.exitCode = code ?? 1;
  } finally {
    await app.close();
  }
}

run().catch(error => {
  console.error(error.code === 'ENOENT' ? 'Install k6 and add it to PATH.' : error.message);
  process.exitCode = 1;
});
