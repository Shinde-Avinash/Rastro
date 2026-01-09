DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    avatar VARCHAR(255) DEFAULT 'https://randomuser.me/api/portraits/lego/1.jpg',
    address TEXT,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS foods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  rating DECIMAL(2, 1) DEFAULT 5.0,
  image_url VARCHAR(500),
  description TEXT,
  category VARCHAR(50) DEFAULT 'Menu'
);

CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_name VARCHAR(100) NOT NULL,
  user_avatar VARCHAR(500),
  rating INT NOT NULL,
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(100) NOT NULL,
  value INT NOT NULL,
  type VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS offers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    discount VARCHAR(50) NOT NULL,
    description VARCHAR(255),
    color VARCHAR(20) DEFAULT '#4caf50'
);

CREATE TABLE IF NOT EXISTS reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    guests INT DEFAULT 2,
    request TEXT,
    status VARCHAR(20) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Data --
DELETE FROM foods;
DELETE FROM reviews;
DELETE FROM stats;
DELETE FROM offers;

INSERT INTO foods (name, price, rating, image_url, description, category) VALUES
('Pepperoni Pizza', 350.00, 5.0, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000&auto=format&fit=crop', 'Classic pepperoni with cheesy crust.', 'Trending'),
('Beef Pasta', 150.00, 4.5, 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1000&auto=format&fit=crop', 'Creamy beef pasta with herbs.', 'Trending'),
('Chicken Salad', 250.00, 4.8, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop', 'Healthy grilled chicken salad.', 'Trending'),
('Meat Sandwich', 180.00, 4.2, 'https://images.unsplash.com/photo-1553909489-cd47e332307f?q=80&w=1000&auto=format&fit=crop', 'Loaded meat sandwich.', 'Trending'),
('Chicken Grill', 120.00, 4.5, 'https://plus.unsplash.com/premium_photo-1661600135592-3c35b8613133?q=80&w=1000&auto=format&fit=crop', 'Spicy grilled chicken.', 'Menu'),
('Vegetable Dish', 220.00, 4.0, 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1000&auto=format&fit=crop', 'Fresh seasonal vegetables.', 'Menu'),
('Mexican Nachos', 180.00, 4.7, 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop', 'Crispy nachos with dip.', 'Menu'),
('Chicken Burger', 150.00, 4.3, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop', 'Juicy chicken burger.', 'Menu'),
('Avocado Toast', 130.00, 4.6, 'https://images.unsplash.com/photo-1588137372308-15f75323ca8f?q=80&w=1000&auto=format&fit=crop', 'Healthy breakfast option.', 'Menu');

INSERT INTO reviews (user_name, user_avatar, rating, comment) VALUES
('Vivek Oberoi', 'https://randomuser.me/api/portraits/men/32.jpg', 5, 'Great food!'),
('Ayushman', 'https://randomuser.me/api/portraits/men/45.jpg', 4, 'Nice place.');

INSERT INTO stats (label, value, type) VALUES
('User', 30, 'pie'),
('App Sale', 45, 'pie'),
('Order', 25, 'pie'),
('Review', 10, 'pie');

INSERT INTO offers (title, discount, description, color) VALUES
('Weekend Special', '20% OFF', 'On all pasta dishes.', '#f44336'),
('Happy Hour', 'Buy 1 Get 1', 'On all drinks 5pm - 7pm.', '#ffc107'),
('Family Pack', 'Flat $50', 'Meal for 4 people.', '#4caf50');
