const productService = require("./product.service");
const validateProduct = require("./product.validation");
const HttpError = require("../../utils/http-error");

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "Product id must be a positive integer");
  }
  return id;
}

async function getProducts(request, response) {
  const { q, category, status, sort = "newest" } = request.query;
  const numberOrUndefined = (value, label) => {
    if (value === undefined || value === "") return undefined;
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) throw new HttpError(400, `${label} must be a non-negative number`);
    return parsed;
  };
  if (!["newest", "price_asc", "price_desc", "name"].includes(sort)) throw new HttpError(400, "Invalid sort value");
  const products = await productService.findAll({
    q: String(q || "").trim(), category, status, sort,
    minPrice: numberOrUndefined(request.query.minPrice, "minPrice"),
    maxPrice: numberOrUndefined(request.query.maxPrice, "maxPrice"),
  });

  response.json({
    data: products,
  });
}

async function getProductBySlug(request, response) {
  const product = await productService.findBySlug(request.params.slug);
  if (!product) throw new HttpError(404, "Product not found");
  response.json({ data: product });
}

async function getStats(request, response) {
  response.json({ data: await productService.getStats() });
}

async function getProduct(request, response) {
  const product = await productService.findById(parseId(request.params.id));
  if (!product) throw new HttpError(404, "Product not found");
  response.json({ data: product });
}

async function createProduct(request, response) {
  const product = validateProduct(request.body);
  response.status(201).json({ data: await productService.create(product) });
}

async function updateProduct(request, response) {
  const product = validateProduct(request.body, true);
  const updated = await productService.update(parseId(request.params.id), product);
  if (!updated) throw new HttpError(404, "Product not found");
  response.json({ data: updated });
}

async function deleteProduct(request, response) {
  const deleted = await productService.remove(parseId(request.params.id));
  if (!deleted) throw new HttpError(404, "Product not found");
  response.sendStatus(204);
}

module.exports = {
  getProducts,
  getProduct,
  getProductBySlug,
  getStats,
  createProduct,
  updateProduct,
  deleteProduct,
};
