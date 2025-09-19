const { Pool } = require('pg');
require('dotenv').config();

// Only include password in config if it's set in .env
const config = {
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: 'postgres', // Connect to default postgres database first
};

// Only add password if it's set in .env
if (process.env.DB_PASSWORD) {
  config.password = process.env.DB_PASSWORD;
}

const dbName = process.env.DB_NAME || 'nagar_nigam_db';

async function createDatabase() {
  const pool = new Pool(config);
  
  try {
    console.log('Attempting to connect to PostgreSQL server...');
    const client = await pool.connect();
    console.log('✅ Connected to PostgreSQL server');
    
    // Check if database exists
    const dbCheck = await client.query(
      'SELECT 1 FROM pg_database WHERE datname = $1', 
      [dbName]
    );
    
    if (dbCheck.rows.length === 0) {
      console.log(`Creating database: ${dbName}`);
      await client.query(`CREATE DATABASE ${dbName}`);
      console.log('✅ Database created successfully');
      
      // Connect to the new database to create extensions
      const newConfig = { ...config, database: dbName };
      if (!process.env.DB_PASSWORD) delete newConfig.password;
      
      const newPool = new Pool(newConfig);
      const newClient = await newPool.connect();
      
      try {
        // Enable PostGIS extension
        await newClient.query('CREATE EXTENSION IF NOT EXISTS postgis');
        console.log('✅ PostGIS extension enabled');
      } finally {
        newClient.release();
        await newPool.end();
      }
    } else {
      console.log(`✅ Database '${dbName}' already exists`);
    }
    
    client.release();
  } catch (error) {
    console.error('❌ Error creating database:', error.message);
    console.log('\nTroubleshooting tips:');
    console.log('1. Make sure PostgreSQL is running');
    console.log('2. Check if the postgres user has a password set');
    console.log('3. Verify your connection details in the .env file');
    process.exit(1);
  } finally {
    await pool.end();
  }
}

createDatabase();