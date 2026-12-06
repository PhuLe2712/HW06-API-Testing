const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, 'CI_Baseline_Regression.postman_collection.json');
const collection = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const flatten = items => (items || []).flatMap(item => item.request ? [item] : flatten(item.item));
const items = flatten(collection.item);

if (items.length !== 37) {
  throw new Error(`Expected 37 baseline cases, found ${items.length}.`);
}

const ids = items.map(item => String(item.name || '').match(/^(REG-\d{3}|FR09-\d{3}|FR15-\d{3})\b/)?.[1] || '');
if (new Set(ids).size !== 37 || ids.some(id => !id)) {
  throw new Error('Baseline test case IDs are missing or duplicated.');
}

for (const item of items) {
  const headers = item.request.header || [];
  const studentHeader = headers.find(h => h.key.toLowerCase() === 'x-student-id');
  if (!studentHeader || !['23120325', '{{studentId}}'].includes(studentHeader.value)) {
    throw new Error(`${item.name} lacks the required X-Student-Id header.`);
  }
  const testScripts = (item.event || []).filter(e => e.listen === 'test').map(e => (e.script?.exec || []).join('\n')).join('\n');
  if (!/pm\.test\s*\(/.test(testScripts)) {
    throw new Error(`${item.name} lacks pm.test assertions.`);
  }
}

console.log('Baseline collection validated: 37 unique traced cases with X-Student-Id and pm.test assertions.');
