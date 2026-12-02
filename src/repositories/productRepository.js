const db = require('../db');

function findAll() {
  return db.prepare('SELECT * FROM products ORDER BY id').all();
}

function findById(id) {
  return db.prepare('SELECT * FROM products WHERE id = ?').get(id);
}

function findBySku(sku) {
  return db.prepare('SELECT * FROM products WHERE sku = ?').get(sku);
}

function create({ name, sku, price, stock, category }) {
  const info = db.prepare(
    'INSERT INTO products (name, sku, price, stock, category) VALUES (?, ?, ?, ?, ?)'
  ).run(name, sku, price, stock ?? 0, category ?? null);
  return findById(Number(info.lastInsertRowid));
}

function update(id, fields) {
  const allowed = ['name', 'sku', 'price', 'stock', 'category'];
  const keys = Object.keys(fields).filter((k) => allowed.includes(k));
  if (keys.length === 0) return findById(id);

  const set = keys.map((k) => `${k} = ?`).join(', ');
  const values = keys.map((k) => fields[k]);
  db.prepare(`UPDATE products SET ${set}, updated_at = datetime('now') WHERE id = ?`).run(...values, id);
  return findById(id);
}

function remove(id) {
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return info.changes > 0;
}

module.exports = { findAll, findById, findBySku, create, update, remove };
StyleSheet