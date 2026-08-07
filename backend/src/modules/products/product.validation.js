const HttpError = require("../../utils/http-error");

const allowedFields = [
  "name",
  "slug",
  "category",
  "sku",
  "price",
  "oldPrice",
  "status",
  "image",
  "description",
  "specs",
];

function validateProduct(payload, partial = false) {
  if (
    payload === null ||
    Array.isArray(payload) ||
    typeof payload !== "object"
  ) {
    throw new HttpError(400, "Request body must be a JSON object");
  }

  const unknownFields = Object.keys(payload).filter(
    (field) => !allowedFields.includes(field),
  );

  if (unknownFields.length > 0) {
    throw new HttpError(400, "Unknown fields", unknownFields);
  }

  if (!partial) {
    const required = [
      "name",
      "slug",
      "category",
      "price",
      "status",
      "image",
      "description",
    ];
    const missing = required.filter(
      (field) => payload[field] === undefined || payload[field] === "",
    );

    if (missing.length > 0) {
      throw new HttpError(400, "Required fields are missing", missing);
    }
  }

  if (payload.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(payload.slug)) {
    throw new HttpError(400, "Slug must contain lowercase Latin letters, numbers, and hyphens");
  }

  for (const field of ["name", "category", "status", "image", "description", "sku"]) {
    if (payload[field] !== undefined && payload[field] !== null) {
      payload[field] = String(payload[field]).trim();
    }
  }
  if (payload.sku === "") payload.sku = null;

  for (const field of ["price", "oldPrice"]) {
    if (
      payload[field] !== undefined &&
      payload[field] !== null &&
      (!Number.isFinite(Number(payload[field])) || Number(payload[field]) < 0)
    ) {
      throw new HttpError(400, `${field} must be a non-negative number`);
    }
  }

  if (
    payload.specs !== undefined &&
    (payload.specs === null ||
      Array.isArray(payload.specs) ||
      typeof payload.specs !== "object")
  ) {
    throw new HttpError(400, "specs must be an object");
  }

  return Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined),
  );
}

module.exports = validateProduct;
