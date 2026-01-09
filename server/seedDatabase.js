const fs = require('fs');
const path = require('path');
const db = require('./db');

async function seed() {
  try {
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    const statements = schemaSql.split(/;\s*$/m);

    const connection = await db.getConnection();
    console.log('Connected to database.');

    for (const statement of statements) {
      if (statement.trim().length > 0) {
        await connection.query(statement);
      }
    }
    
    console.log('Database seeded successfully.');
    connection.release();
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}

seed();
