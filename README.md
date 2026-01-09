# 🍽️ Rastro — Modern Food Ordering Platform

> **Rastro** is a full‑stack food ordering web application that lets users discover dishes, place orders, save favorites, and explore culinary content — all powered by a modern React frontend and a scalable Node.js backend.

---

## ✨ Highlights
<img width="1364" height="597" alt="image" src="https://github.com/user-attachments/assets/f3c87953-2f1e-45dc-bafe-c2c70ed5ab56" />
<img width="1359" height="597" alt="image" src="https://github.com/user-attachments/assets/778c1195-bdd4-40a2-9e4b-4be0c4ac63ab" />

* ⚡ Fast and responsive UI built with **React + Vite**
* 🛒 Secure food ordering with authentication
* ❤️ Favorites, reviews, and social interactions
* 📊 Admin dashboard with analytics
* 🗄️ Reliable **MySQL** database backend

---

## 🚀 Features

### 👤 User Features

* **Browse & Search**  
  Explore trending foods and menu items with real‑time search filtering.

* **Pagination**  
  Smooth navigation through large menus.

* **Ordering System**  
  Add items to cart and place orders (authentication required).

* **Favorites**  
  Save your favorite dishes for quick access anytime.

* **Reviews & Ratings**  
  Read user reviews and submit your own ratings and comments.

* **Culinary Content**  
  Read food articles and watch curated cooking guide videos.

* **Social Feed**  
  Like, comment, and share food‑related posts.

---

### 🛠️ Admin & Backend Features

* **Admin Dashboard**  
  Monitor sales, users, and overall platform activity.

* **RESTful API**  
  Manage foods, orders, reviews, and users efficiently.

* **Database Management**  
  Structured data persistence using MySQL.

---

## 🧰 Tech Stack

### Frontend

* React
* Vite
* React Router
* Chart.js

### Backend

* Node.js
* Express.js

### Database

* MySQL

### Styling

* CSS Modules
* Custom CSS

---

## 📦 Installation & Setup

### ✅ Prerequisites

Make sure you have the following installed:

* **Node.js** (v16+ recommended)
* **MySQL** (running locally or remotely)

---

### 🗄️ 1. Database Setup

Execute the SQL schema file to create tables and seed initial data:

```bash
server/schema.sql
```

Run this file using your MySQL client or CLI.

---

### 🔧 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and add:

```env
DB_HOST=your_host
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database
```

Start the backend server:

```bash
npm run dev
```

📍 Server runs on **[http://localhost:5000](http://localhost:5000)**

---

### 🎨 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

📍 Frontend runs on **[http://localhost:5173](http://localhost:5173)**

---

## 🔐 Authentication

* Register a new user account, or
* Use demo credentials (if provided via seed data)

🔒 Certain features like **Ordering**, **Reviews**, and **Favorites** require authentication.

---

## 📁 Project Structure

```
rastro/
├── client/        # React frontend
├── server/        # Node.js backend
│   ├── routes/
│   ├── controllers/
│   ├── schema.sql
│   └── server.js
└── README.md
```

---

## 📜 License

This project is **open‑source** and intended for **learning and educational purposes**.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to fork the repository and submit a pull request.

---

⭐ If you find this project useful, don’t forget to give it a star on GitHub!
