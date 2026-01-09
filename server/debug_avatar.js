const db = require('./db');
const fs = require('fs');
const path = require('path');

async function debugAvatar() {
    try {
        console.log("--- CHECKING USER 1 AVATAR ---");
        const [users] = await db.query("SELECT id, name, avatar FROM users WHERE id = 1");
        const user = users[0];
        console.log("User:", user);

        if (user.avatar && user.avatar.includes('uploads')) {
            const filename = user.avatar.split('/').pop();
            const filePath = path.join(__dirname, 'uploads', filename);
            console.log("Checking File Path:", filePath);
            if (fs.existsSync(filePath)) {
                console.log("FILE EXISTS on Disk.");
            } else {
                console.log("FILE MISSING on Disk.");
            }
        } else {
            console.log("Avatar is external URL or default.");
        }
        process.exit(0);
    } catch (err) {
        console.error("DEBUG ERROR:", err);
        process.exit(1);
    }
}

debugAvatar();
