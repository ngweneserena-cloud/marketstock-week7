const service = require('../services/productService');

function list(req, res, next) {
  try {
    res.json(service.listProducts());
  } catch (err) { next(err); }
}

function get(req, res, next) {
  try {
    res.json(service.getProduct(req.params.id));
  } catch (err) { next(err); }
}

function create(req, res, next) {
  try {
    res.status(201).json(service.createProduct(req.body));
  } catch (err) { next(err); }
}

function update(req, res, next) {
  try {
    res.json(service.updateProduct(req.params.id, req.body));
  } catch (err) { next(err); }
}

function remove(req, res, next) {
  try {
    service.deleteProduct(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { list, get, create, update, remove };
ss