const pool = require("../../config/db");

const columns = {
  name: "name",
  slug: "slug",
  category: "category",
  sku: "sku",
  price: "price",
  oldPrice: "old_price",
  status: "status",
  image: "image",
  description: "description",
  specs: "specs",
};

const returning = `
  id, name, slug, category, sku, price,
  old_price AS "oldPrice", status, image, description, specs,
  created_at AS "createdAt", updated_at AS "updatedAt"
`;

async function findAll(filters = {}) {
  const conditions = [];
  const values = [];
  const add = (sql, value) => {
    values.push(value);
    conditions.push(sql.replace("?", `$${values.length}`));
  };

  if (filters.q) {
    values.push(`%${filters.q}%`);
    conditions.push(`(name ILIKE $${values.length} OR sku ILIKE $${values.length})`);
  }
  if (filters.category) add("category = ?", filters.category);
  if (filters.status) add("status = ?", filters.status);
  if (filters.minPrice !== undefined) add("price >= ?", filters.minPrice);
  if (filters.maxPrice !== undefined) add("price <= ?", filters.maxPrice);

  const orderBy = {
    newest: "created_at DESC",
    price_asc: "price ASC, name ASC",
    price_desc: "price DESC, name ASC",
    name: "name ASC",
  }[filters.sort] || "created_at DESC";

  const result = await pool.query(`
    SELECT
      id,
      name,
      slug,
      category,
      sku,
      price,
      old_price AS "oldPrice",
      status,
      image,
      description,
      specs,
      created_at AS "createdAt",
      updated_at AS "updatedAt"
    FROM products
    ${conditions.length ? `WHERE ${conditions.join(" AND ")}` : ""}
    ORDER BY ${orderBy}
  `, values);

  return result.rows;
}

async function findBySlug(slug) {
  const { rows } = await pool.query(
    `SELECT ${returning} FROM products WHERE slug = $1`,
    [slug],
  );
  return rows[0] || null;
}

async function getStats() {
  const { rows } = await pool.query(`
    SELECT COUNT(*)::int AS "totalProducts",
      COUNT(DISTINCT category)::int AS "totalCategories",
      COUNT(*) FILTER (WHERE status = 'В наявності')::int AS "inStock",
      COALESCE(ROUND(AVG(price), 2), 0) AS "averagePrice",
      COALESCE(SUM(price), 0) AS "catalogValue"
    FROM products
  `);
  return rows[0];
}

async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${returning} FROM products WHERE id = $1`,
    [id],
  );
  return rows[0] || null;
}

async function create(product) {
  const fields = Object.keys(product);
  const values = Object.values(product);
  const queryColumns = fields.map((field) => columns[field]).join(", ");
  const placeholders = fields.map((_, index) => `$${index + 1}`).join(", ");

  const { rows } = await pool.query(
    `INSERT INTO products (${queryColumns})
     VALUES (${placeholders})
     RETURNING ${returning}`,
    values,
  );
  return rows[0];
}

async function update(id, product) {
  const fields = Object.keys(product);

  if (fields.length === 0) {
    return findById(id);
  }

  const assignments = fields
    .map((field, index) => `${columns[field]} = $${index + 1}`)
    .join(", ");
  const values = [...Object.values(product), id];

  const { rows } = await pool.query(
    `UPDATE products
     SET ${assignments}, updated_at = NOW()
     WHERE id = $${values.length}
     RETURNING ${returning}`,
    values,
  );
  return rows[0] || null;
}

async function remove(id) {
  const result = await pool.query("DELETE FROM products WHERE id = $1", [id]);
  return result.rowCount > 0;
}

module.exports = { findAll, findById, findBySlug, getStats, create, update, remove };
