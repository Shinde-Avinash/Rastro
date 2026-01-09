import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
      const stored = localStorage.getItem('favorites');
      return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
      localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (item) => {
      setFavorites(prev => {
          if (prev.find(i => i.id === item.id)) return prev;
          return [...prev, item];
      });
  };

  const removeFavorite = (id) => {
      setFavorites(prev => prev.filter(i => i.id !== id));
  };

  const isFavorite = (id) => {
      return favorites.some(i => i.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
