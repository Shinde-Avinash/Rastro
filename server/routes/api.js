const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');

const JWT_SECRET = 'supersecretkey123'; // In prod, use .env

// Multer Config
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + path.extname(file.originalname)) // Append extension
    }
  })
const upload = multer({ storage: storage });

// --- AUTHENTICATION ---

// Register
router.post('/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        // Check if user exists
        const [exists] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        if (exists.length > 0) return res.status(400).json({ error: 'User already exists' });

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        // Use random avatar
        const avatar = `https://randomuser.me/api/portraits/lego/${Math.floor(Math.random() * 9)}.jpg`;

        // Insert User
        await db.query(
            "INSERT INTO users (name, email, password, avatar, role) VALUES (?, ?, ?, ?, 'user')", 
            [name, email, hashedPassword, avatar]
        );

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login
router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        // Check User
        const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        if (users.length === 0) return res.status(400).json({ error: 'Invalid credentials' });

        const user = users[0];

        // Check Password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

        // Generate Token
        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

        // Return User Info (excluding password)
        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                role: user.role,
                address: user.address,
                phone: user.phone
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// --- EXISTING ROUTES ---

router.get('/trending-foods', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM foods WHERE category = 'Trending'");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/menu-items', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM foods WHERE category = 'Menu' OR category = 'Trending'");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});




router.get('/reviews', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM reviews ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/reviews', async (req, res) => {
    const { user_name, user_avatar, rating, comment } = req.body;
    try {
        const query = "INSERT INTO reviews (user_name, user_avatar, rating, comment, created_at) VALUES (?, ?, ?, ?, NOW())";
        await db.query(query, [user_name, user_avatar, rating, comment]);
        res.json({ message: 'Review added successfully' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/offers', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM offers");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/reservations', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM reservations ORDER BY date DESC, time ASC");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin Routes (Simplified: no middleware for this demo, usually we verify token here)
router.post('/menu-items', async (req, res) => {
    const { name, price, description, image_url, category } = req.body;
    try {
        const query = "INSERT INTO foods (name, price, description, image_url, category) VALUES (?, ?, ?, ?, ?)";
        await db.query(query, [name, price, description, image_url, category || 'Menu']);
        res.json({ message: 'Menu item added' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/offers', async (req, res) => {
    const { title, discount, description, color } = req.body;
    try {
        const query = "INSERT INTO offers (title, discount, description, color) VALUES (?, ?, ?, ?)";
        await db.query(query, [title, discount, description, color]);
        res.json({ message: 'Offer added' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/reservations', async (req, res) => {
    const { name, date, time, guests, request } = req.body;
    try {
        const query = "INSERT INTO reservations (name, date, time, guests, request) VALUES (?, ?, ?, ?, ?)";
        await db.query(query, [name, date, time, guests, request]);
        res.json({ message: 'Reservation created' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/reservations/:id/confirm', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("UPDATE reservations SET status = 'Confirmed' WHERE id = ?", [id]);
        res.json({ message: 'Reservation confirmed' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- FILE UPLOAD ---
router.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    res.json({ url: `http://localhost:5000/uploads/${req.file.filename}` });
});

// --- USER MANAGEMENT ---

router.get('/users', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT id, name, email, role, avatar, address, phone, created_at FROM users");
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/users/:id', async (req, res) => {
    const { id } = req.params;
    const { name, email, password, avatar, role, address, phone } = req.body;
    try {
        // Dynamic update
        let query = "UPDATE users SET ";
        const params = [];
        if (name !== undefined) { query += "name = ?, "; params.push(name); }
        if (email !== undefined) { query += "email = ?, "; params.push(email); }
        if (password) { 
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            query += "password = ?, "; 
            params.push(hashedPassword); 
        }
        if (avatar !== undefined) { query += "avatar = ?, "; params.push(avatar); }
        if (role !== undefined) { query += "role = ?, "; params.push(role); }
        if (address !== undefined) { query += "address = ?, "; params.push(address); }
        if (phone !== undefined) { query += "phone = ?, "; params.push(phone); }
        
        // If no params, just return the user without error (or handle it)
        if (params.length === 0) {
            const [users] = await db.query("SELECT id, name, email, role, avatar, address, phone FROM users WHERE id = ?", [id]);
            return res.json(users[0]);
        }

        query = query.slice(0, -2); // Remove last comma
        query += " WHERE id = ?";
        params.push(id);

        console.log("EXECUTING UPDATE:", query);
        console.log("PARAMS:", params);

        const [result] = await db.query(query, params);
        
        if (result.affectedRows === 0) {
            // Verify if user exists first
            const [check] = await db.query("SELECT id FROM users WHERE id = ?", [id]);
            if (check.length === 0) return res.status(404).json({ error: 'User not found' });
            
            // If user exists but no changes were made (same data), just return the user
            const [users] = await db.query("SELECT id, name, email, role, avatar, address, phone FROM users WHERE id = ?", [id]);
            return res.json(users[0]);
        }
        
        // Return updated user
        const [users] = await db.query("SELECT id, name, email, role, avatar, address, phone FROM users WHERE id = ?", [id]);
        res.json(users[0]);
    } catch (err) { 
        console.error("Update User Error Stack:", err.stack);
        res.status(500).json({ error: err.message || "Internal Server Error" }); 
    }
});

router.post('/users', async (req, res) => {
    const { name, email, password, role, avatar, address, phone } = req.body;
    try {
        // Check if user exists
        const [exists] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        if (exists.length > 0) return res.status(400).json({ error: 'User already exists' });

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        // Use default if not provided
        const userAvatar = avatar || `https://randomuser.me/api/portraits/lego/${Math.floor(Math.random() * 9)}.jpg`;

        const query = "INSERT INTO users (name, email, password, role, avatar, address, phone) VALUES (?, ?, ?, ?, ?, ?, ?)";
        await db.query(query, [name, email, hashedPassword, role || 'user', userAvatar, address || '', phone || '']);

        res.status(201).json({ message: 'User created successfully' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});


// --- MENU MANAGEMENT ---

router.put('/menu-items/:id', async (req, res) => {
    const { id } = req.params;
    const { name, price, description, image_url, category } = req.body;
    try {
        const query = "UPDATE foods SET name=?, price=?, description=?, image_url=?, category=? WHERE id=?";
        await db.query(query, [name, price, description, image_url, category, id]);
        res.json({ message: 'Menu item updated' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/menu-items/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("DELETE FROM foods WHERE id=?", [id]);
        res.json({ message: 'Menu item deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- NEW CRUD ENDPOINTS ---

// Delete Reservation
router.delete('/reservations/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("DELETE FROM reservations WHERE id=?", [id]);
        res.json({ message: 'Reservation deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Delete User
router.delete('/users/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("DELETE FROM users WHERE id=?", [id]);
        res.json({ message: 'User deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Delete Offer
router.delete('/offers/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("DELETE FROM offers WHERE id=?", [id]);
        res.json({ message: 'Offer deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Update Offer
router.put('/offers/:id', async (req, res) => {
    const { id } = req.params;
    const { title, discount, description, color } = req.body;
    try {
        await db.query("UPDATE offers SET title=?, discount=?, description=?, color=? WHERE id=?", [title, discount, description, color, id]);
        res.json({ message: 'Offer updated' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});


// --- ORDER MANAGEMENT ---

// Create Orders Table (if not exists)
const createOrdersTable = async () => {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_name VARCHAR(100),
                total_amount DECIMAL(10, 2),
                payment_method VARCHAR(50),
                items JSON,
                status VARCHAR(20) DEFAULT 'Pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("Orders table checked/created");
    } catch (err) {
        console.error("Error creating orders table:", err);
    }
};
createOrdersTable();

router.post('/orders', async (req, res) => {
    const { user_name, total_amount, payment_method, items } = req.body;
    try {
        const query = "INSERT INTO orders (user_name, total_amount, payment_method, items) VALUES (?, ?, ?, ?)";
        await db.query(query, [user_name, total_amount, payment_method, JSON.stringify(items)]);
        res.json({ message: 'Order placed successfully' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/orders/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        await db.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
        res.json({ message: `Order status updated to ${status}` });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/orders', async (req, res) => {
    const { user_name } = req.query;
    try {
        let query = "SELECT * FROM orders";
        const params = [];
        
        if (user_name) {
            query += " WHERE user_name = ?";
            params.push(user_name);
        }
        
        query += " ORDER BY created_at DESC";

        const [rows] = await db.query(query, params);
        // Parse items back to JSON
        const orders = rows.map(order => ({
            ...order,
            items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items
        }));
        res.json(orders);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/admin/dashboard-stats', async (req, res) => {
    try {
        const [orders] = await db.query("SELECT total_amount, status FROM orders");
        const [users] = await db.query("SELECT count(*) as count FROM users");
        const [recentOrders] = await db.query("SELECT * FROM orders ORDER BY created_at DESC LIMIT 5");

        const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total_amount || 0), 0);
        const totalOrders = orders.length;
        const totalUsers = users[0].count;
        
        const statusCounts = orders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1;
            return acc;
        }, {});

        res.json({
            totalRevenue,
            totalOrders,
            totalUsers,
            statusCounts,
            recentOrders: recentOrders.map(order => ({
                ...order,
                items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items
            }))
        });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
