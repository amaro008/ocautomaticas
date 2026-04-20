#!/usr/bin/env node

/**
 * Script: Crear tablas en Neon
 * Uso: node scripts/migrate.js
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function migrate() {
  try {
    console.log('🔄 Conectando a Neon...');
    await client.connect();
    console.log('✅ Conectado a Neon\n');

    // Leer schema.sql
    const schemaPath = path.join(__dirname, '..', 'db', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    console.log('🚀 Ejecutando migraciones...\n');
    await client.query(schema);
    console.log('✅ Migraciones completadas exitosamente\n');

    // Verificar tablas creadas
    const result = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    console.log('📊 Tablas creadas:');
    result.rows.forEach((row) => {
      console.log(`  ✓ ${row.table_name}`);
    });

  } catch (error) {
    console.error('❌ Error en migraciones:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

migrate();
