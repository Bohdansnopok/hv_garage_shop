const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../../config/db");
const { jwtSecret, jwtExpiresIn } = require("../../config/env");
const HttpError = require("../../utils/http-error");

const publicUserFields = `
  id, name, email, role, created_at AS "createdAt"
`;

function createToken(user) {
  return jwt.sign(
    {
      email: user.email,
      role: user.role,
    },
    jwtSecret,
    {
      subject: String(user.id),
      expiresIn: jwtExpiresIn,
    },
  );
}

async function register({ name, email, password }) {
  const existingUser = await pool.query(
    "SELECT id FROM users WHERE LOWER(email) = LOWER($1)",
    [email],
  );

  if (existingUser.rowCount > 0) {
    throw new HttpError(409, "User with this email already exists");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING ${publicUserFields}`,
    [name, email, passwordHash],
  );

  const user = rows[0];
  return { user, token: createToken(user) };
}

async function login({ email, password }) {
  const { rows } = await pool.query(
    `SELECT id, name, email, role, password_hash,
            created_at AS "createdAt"
     FROM users
     WHERE LOWER(email) = LOWER($1)`,
    [email],
  );

  const user = rows[0];
  const passwordMatches =
    user && (await bcrypt.compare(password, user.password_hash));

  if (!passwordMatches) {
    throw new HttpError(401, "Invalid email or password");
  }

  delete user.password_hash;
  return { user, token: createToken(user) };
}

async function findPublicUserById(id) {
  const { rows } = await pool.query(
    `SELECT ${publicUserFields} FROM users WHERE id = $1`,
    [id],
  );
  return rows[0] || null;
}

module.exports = { register, login, findPublicUserById };
