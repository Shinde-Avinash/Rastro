const db = require('./db');

async function fixColumn() {
    try {
        console.log("Fixing Phone Column Size...");
        await db.query("ALTER TABLE users MODIFY COLUMN phone VARCHAR(255)");
        console.log("Phone Column Modified to VARCHAR(255)");
        process.exit(0);
    } catch (err) {
        console.error("Fix Error:", err);
        process.exit(1);
    }
}

fixColumn();
