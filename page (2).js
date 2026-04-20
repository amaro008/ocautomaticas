/**
 * lib/db.js
 * Utilidades para conectarse a Neon PostgreSQL
 */

const { Pool } = require('pg');

let pool;

function getPool() {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      // Evitar problemas de conexión
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }
  return pool;
}

/**
 * Ejecutar query a la BD
 * @param {string} query - SQL query
 * @param {array} params - Parámetros
 * @returns {Promise<object>} Resultado
 */
async function query(sql, params = []) {
  const client = await getPool().connect();
  try {
    const result = await client.query(sql, params);
    return result;
  } finally {
    client.release();
  }
}

/**
 * Obtener un registro
 */
async function getOne(sql, params = []) {
  const result = await query(sql, params);
  return result.rows[0];
}

/**
 * Obtener múltiples registros
 */
async function getAll(sql, params = []) {
  const result = await query(sql, params);
  return result.rows;
}

/**
 * Insertar registro
 */
async function insert(table, data) {
  const keys = Object.keys(data);
  const values = Object.values(data);
  const placeholders = keys.map((_, i) => `$${i + 1}`).join(',');
  
  const sql = `
    INSERT INTO ${table} (${keys.join(',')})
    VALUES (${placeholders})
    RETURNING *;
  `;
  
  return await getOne(sql, values);
}

/**
 * Actualizar registro
 */
async function update(table, id, data) {
  const keys = Object.keys(data);
  const values = Object.values(data);
  
  const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(',');
  const sql = `
    UPDATE ${table}
    SET ${setClause}, updated_at = CURRENT_TIMESTAMP
    WHERE id = $${keys.length + 1}
    RETURNING *;
  `;
  
  return await getOne(sql, [...values, id]);
}

module.exports = {
  query,
  getOne,
  getAll,
  insert,
  update,
};
