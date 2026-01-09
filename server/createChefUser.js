const db = require('./db');
const bcrypt = require('bcryptjs');

const createChef = async () => {
    try {
        const email = 'gopal@s.com';
        const password = 'avi10';

        // Check if user exists
        const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        
        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        if (rows.length > 0) {
            console.log("User already exists. Updating role to 'chef'...");
            await db.query("UPDATE users SET role = 'chef', password = ? WHERE email = ?", [hashedPassword, email]);
        } else {
            console.log("Creating new Chef user...");
            await db.query(`
                INSERT INTO users (name, email, password, role, avatar) 
                VALUES (?, ?, ?, ?, ?)
            `, ['Gopal', email, hashedPassword, 'chef', 'https://ui-avatars.com/api/?name=Gopal+Chef&background=random']);
        }

        console.log("Chef 'Gopal' created/updated successfully with hashed password.");
        process.exit(0);
    } catch (err) {
        console.error("Error creating chef:", err);
        process.exit(1);
    }
};

createChef();
