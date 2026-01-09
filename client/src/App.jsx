import { Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Restaurant from './pages/Restaurant';
import Menus from './pages/Menus';
import Offers from './pages/Offers';
import Reservation from './pages/Reservation';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Article from './pages/Article';
import Guide from './pages/Guide';
import Feed from './pages/Feed';
import Reviews from './pages/Reviews';
import AdminDashboard from './pages/AdminDashboard';
import ChefDashboard from './pages/ChefDashboard';

import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import Orders from './pages/Orders';  // Will create next
import Favorites from './pages/Favorites'; // Will create next

import { SearchProvider } from './context/SearchContext';

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    );
  }

  return (
    <FavoritesProvider>
    <CartProvider>
    <SearchProvider>
    <div className="app-container" style={{ display: 'flex', height: '100vh', backgroundColor: 'var(--bg-dark)', color: 'var(--text-primary)' }}>
      <Sidebar />
      <div className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Header />
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/restaurant" element={<Restaurant />} />
            <Route path="/menus" element={<Menus />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/article" element={<Article />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/chef" element={<ChefDashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </div>
      </div>
    </div>
    </SearchProvider>
    </CartProvider>
    </FavoritesProvider>
  );
}

export default App;
