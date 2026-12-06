const fs = require('node:fs');
const path = require('node:path');
const [resultsDir, environmentPath] = process.argv.slice(2);
if (!resultsDir || !environmentPath) throw new Error('Usage: node redact-reports.cjs <results-dir> <runtime-environment>');
const env = JSON.parse(fs.readFileSync(environmentPath, 'utf8'));
const secrets = env.values.map(v => String(v.value || '')).filter(v => v.length > 20 && v.startsWith('eyJ'));
const files = fs.readdirSync(resultsDir).filter(name => /\.(json|html|txt)$/i.test(name));
for (const name of files) {
  const file = path.join(resultsDir, name);
  let data = fs.readFileSync(file, 'utf8');
  for (const token of secrets) {
    data = data.split(token).join('[REDACTED_JWT]');
    data = data.split(`Bearer ${token}`).join('Bearer [REDACTED_JWT]');
  }
  data = data.replace(/\beyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[REDACTED_JWT]');
  fs.writeFileSync(file, data, 'utf8');
}
console.log(`Scanned and redacted ${files.length} result file(s); token values were not emitted.`);
