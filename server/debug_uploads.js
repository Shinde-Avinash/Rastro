const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'uploads');
try {
    const files = fs.readdirSync(dir);
    console.log(`Files in ${dir}:`);
    files.forEach(file => {
        const stats = fs.statSync(path.join(dir, file));
        console.log(`${file} - ${stats.size} bytes - Created: ${stats.birthtime}`);
    });
} catch (err) {
    console.error("Error reading uploads:", err);
}
