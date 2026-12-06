const fs = require('node:fs');
const path = require('node:path');

const [environmentFile, serverFile, nodeModules, outputFile, baseUrlArg] = process.argv.slice(2);
if (![environmentFile, serverFile, nodeModules, outputFile].every(Boolean)) {
  throw new Error('Usage: node prepare-environment.cjs <environment> <server.js> <backend-node_modules> <output> [baseUrl]');
}

const jwt = require(path.join(path.resolve(nodeModules), 'jsonwebtoken'));
const source = fs.readFileSync(serverFile, 'utf8');
const found = source.match(/const\s+SECRET_KEY\s*=\s*(['"])(.*?)\1\s*;/);
if (!found) {
  throw new Error('The SUT signing configuration could not be located; refusing to invent a token.');
}
const signingKey = found[2];

const admin = jwt.sign({ id: 1, role: 'admin' }, signingKey);
const user = jwt.sign({ id: 2, role: 'user' }, signingKey);
if (jwt.verify(admin, signingKey).role !== 'admin' || jwt.verify(user, signingKey).role !== 'user') {
  throw new Error('Ephemeral JWT verification failed.');
}

const environment = JSON.parse(fs.readFileSync(environmentFile, 'utf8').replace(/^\uFEFF/, ''));
const values = new Map(environment.values.map(v => [v.key, v]));
const targetBaseUrl = baseUrlArg || 'http://localhost:3000';

for (const [key, value] of [
  ['baseUrl', targetBaseUrl],
  ['studentId', '23120325'],
  ['validAdminJwt', admin],
  ['validUserJwt', user],
  ['knownProductCount', '5']
]) {
  const entry = values.get(key);
  if (!entry) throw new Error(`Missing environment variable ${key}.`);
  entry.value = value;
}

fs.writeFileSync(outputFile, JSON.stringify(environment, null, 2), { mode: 0o600 });
console.log(`Ephemeral FR15 test environment prepared for ${targetBaseUrl}; JWT values were not printed.`);
