const fs = require('node:fs');
const path = require('node:path');

const [environmentFile, serverFile, nodeModules, outputFile, baseUrlArg] = process.argv.slice(2);
if (![environmentFile, serverFile, nodeModules, outputFile].every(Boolean)) {
  throw new Error('Usage: node prepare-baseline-env.cjs <environment> <server.js> <backend-node_modules> <output> [baseUrl]');
}

const jwt = require(path.join(path.resolve(nodeModules), 'jsonwebtoken'));
const source = fs.readFileSync(serverFile, 'utf8');
const found = source.match(/const\s+SECRET_KEY\s*=\s*(['"])(.*?)\1\s*;/);
if (!found) {
  throw new Error('Could not read SUT signing key; refusing to invent a token.');
}
const signingKey = found[2];

const adminJwt = jwt.sign({ id: 1, role: 'admin' }, signingKey);
const userJwt = jwt.sign({ id: 2, role: 'user' }, signingKey);
const couponUserJwt = jwt.sign({ id: 901, role: 'user' }, signingKey);

if (jwt.verify(adminJwt, signingKey).role !== 'admin' || jwt.verify(userJwt, signingKey).role !== 'user') {
  throw new Error('Ephemeral JWT verification failed.');
}

const env = JSON.parse(fs.readFileSync(environmentFile, 'utf8').replace(/^\uFEFF/, ''));
const values = new Map(env.values.map(v => [v.key, v]));
const targetBaseUrl = baseUrlArg || 'http://localhost:3000';

for (const [key, value] of [
  ['baseUrl', targetBaseUrl],
  ['studentId', '23120325'],
  ['validAdminJwt', adminJwt],
  ['validUserJwt', userJwt],
  ['valid_jwt', couponUserJwt],
  ['knownProductCount', '5']
]) {
  const entry = values.get(key);
  if (!entry) throw new Error(`Missing environment variable ${key}.`);
  entry.value = value;
}

fs.writeFileSync(outputFile, JSON.stringify(env, null, 2), { mode: 0o600 });
console.log(`Ephemeral baseline environment prepared for ${targetBaseUrl}; JWT values were not printed.`);
