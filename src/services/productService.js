const repo = require('../repositories/productRepository');
const { notFound, badRequest, conflict } = require('../errors');

function listProducts() {
  return repo.findAll();
}

function getProduct(id) {
  const product = repo.findById(Number(id));
  if (!product) throw notFound('Product not found');
  return product;
}

function createProduct(data) {
  const { name, sku, price, stock = 0, category } = data || {};
  if (!name || !String(name).trim()) throw badRequest('name is required');
  if (!sku || !String(sku).trim()) throw badRequest('sku is required');
  if (price === undefined || Number.isNaN(Number(price)) || Number(price) < 0) {
    throw badRequest('price must be >= 0');
  }
  if (Number(stock) < 0) throw badRequest('stock must be >= 0');
  if (repo.findBySku(sku)) throw conflict('sku already exists');
  return repo.create({ name: name.trim(), sku: sku.trim(), price: Number(price), stock: Number(stock), category });
}

function updateProduct(id, data) {
  const existing = getProduct(id);
  if (!data || Object.keys(data).length === 0) throw badRequest('No fields to update');

  if (data.price !== undefined && (Number.isNaN(Number(data.price)) || Number(data.price) < 0)) {
    throw badRequest('price must be >= 0');
  }
  if (data.stock !== undefined && Number(data.stock) < 0) {
    throw badRequest('stock must be >= 0');
  }
  if (data.sku && data.sku !== existing.sku && repo.findBySku(data.sku)) {
    throw conflict('sku already exists');
  }

  const clean = {};
  if (data.name !== undefined) clean.name = String(data.name).trim();
  if (data.sku !== undefined) clean.sku = String(data.sku).trim();
  if (data.price !== undefined) clean.price = Number(data.price);
  if (data.stock !== undefined) clean.stock = Number(data.stock);
  if (data.category !== undefined) clean.category = data.category;

  return repo.update(existing.id, clean);
}

function deleteProduct(id) {
  getProduct(id);
  return repo.remove(Number(id));
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
ss