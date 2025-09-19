const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: 'postgres',
  password: 'postgres', // Make sure this matches your PostgreSQL password
  host: 'localhost',
  port: 5432,
  database: 'postgres',
  ssl: false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

// Test the connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection error:', err);
  } else {
    console.log('✅ Successfully connected to PostgreSQL');
    console.log('Current database time:', res.rows[0].now);
  }
});

// Error handling
pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Close all connections when the process is terminated
const closeAll = async () => {
  await pool.end();
  console.log('Database connections closed');
};

// Initialize database and run migrations
const initializeDatabase = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ Database connection established');
    client.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = {
  query: (text, params) => pool.query(text, params),
  getClient: () => pool.connect(),
  closeAll,
  initializeDatabase,
  pool
};