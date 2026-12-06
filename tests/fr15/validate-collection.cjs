const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, 'FR15_Product_CRUD.postman_collection.json');
const collection = JSON.parse(fs.readFileSync(file, 'utf8'));
const flatten = items => (items || []).flatMap(item => item.request ? [item] : flatten(item.item));
const items = flatten(collection.item);
if (items.length !== 40) throw new Error(`Expected 40 FR15 collection requests, found ${items.length}.`);
const ids = items.map(item => String(item.name).match(/FR15-\d{3}/)?.[0] || '');
if (new Set(ids).size !== 40 || ids.some(id => !id)) throw new Error('FR15 IDs are missing or duplicated.');
for (const item of items) {
  const headers = item.request.header || [];
  if (!headers.some(h => h.key === 'X-Student-Id' && h.value === '{{studentId}}')) {
    throw new Error(`${item.name} lacks the required X-Student-Id variable header.`);
  }
  if (item.request.url !== '{{baseUrl}}/api/products') throw new Error(`${item.name} has an unexpected request target.`);
}
console.log('Collection validated: 40 unique FR15 requests with X-Student-Id.');
