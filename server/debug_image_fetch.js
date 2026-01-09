const axios = require('axios');

async function checkImage() {
    // URL from previous debug_avatar output
    const url = 'http://localhost:5000/uploads/1767798739341.png'; 
    try {
        console.log(`Fetching ${url}...`);
        const res = await axios.get(url);
        console.log("Status:", res.status);
        console.log("Content-Type:", res.headers['content-type']);
        console.log("Content-Length:", res.headers['content-length']);
    } catch (err) {
        console.error("Fetch Failed:", err.message);
        if (err.response) {
            console.error("Server Responded:", err.response.status);
        }
    }
}

checkImage();
