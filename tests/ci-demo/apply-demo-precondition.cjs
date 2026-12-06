const fs = require('node:fs');
const path = require('node:path');

const [runtimeDbPath, nodeModulesPath] = process.argv.slice(2);
if (!runtimeDbPath || !nodeModulesPath) {
  throw new Error('Usage: node apply-demo-precondition.cjs <isolated-runtime-db.sqlite> <backend-node_modules>');
}
if (!fs.existsSync(runtimeDbPath)) {
  throw new Error(`Isolated runtime database not found: ${runtimeDbPath}`);
}

const sqlite3 = require(path.join(path.resolve(nodeModulesPath), 'sqlite3'));
const db = new sqlite3.Database(runtimeDbPath);

const get = (sql, params = []) => new Promise((res, rej) => db.get(sql, params, (e, r) => e ? rej(e) : res(r)));
const run = (sql, params = []) => new Promise((res, rej) => db.run(sql, params, function (e) { e ? rej(e) : res(this); }));

(async () => {
  const coupon = await get('SELECT id, code, max_uses_per_user FROM coupons WHERE code = ?', ['BIGBUY']);
  if (!coupon) throw new Error('Seed coupon BIGBUY not found in isolated runtime database.');
  await run('INSERT INTO coupon_usage (coupon_id, user_id) VALUES (?, ?)', [coupon.id, 901]);
  const countRow = await get('SELECT COUNT(*) AS uses FROM coupon_usage WHERE coupon_id = ? AND user_id = ?', [coupon.id, 901]);
  const integ = await get('PRAGMA integrity_check');
  db.close();
  console.log(JSON.stringify({
    mode: 'CONTROLLED_SINGLE_FAIL_DEMO',
    coupon: coupon.code,
    userId: 901,
    usageCount: countRow.uses,
    maxUsesPerUser: coupon.max_uses_per_user,
    integrity: integ.integrity_check
  }));
})().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
