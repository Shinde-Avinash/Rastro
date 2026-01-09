const db = require('./db');

async function debugSchema() {
    try {
        console.log("--- CHECKING USERS TABLE ---");
        const [cols] = await db.query("SHOW COLUMNS FROM users");
        console.log(cols.map(c => c.Field).join(', '));
        
        console.log("\n--- CHECKING USERS DATA ---");
        const [users] = await db.query("SELECT * FROM users LIMIT 1");
        console.log(users);
        
        process.exit(0);
    } catch (err) {
        console.error("DEBUG ERROR:", err);
        process.exit(1);
    }
}

debugSchema();
