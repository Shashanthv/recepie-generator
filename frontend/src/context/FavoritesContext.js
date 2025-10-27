import React, { createContext, useState, useContext, useEffect } from 'react';
import * as api from '../services/api';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // For MVP, use a simple userId (in production, this would come from authentication)
  const userId = 'demo-user';

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getFavorites(userId);
      setFavorites(response.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch favorites');
    } finally {
      setLoading(false);
    }
  };

  const addToFavorites = async (recipeId) => {
    setError(null);
    try {
      await api.addFavorite(recipeId, userId);
      await fetchFavorites(); // Refresh favorites list
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to add favorite');
      throw err;
    }
  };

  const removeFromFavorites = async (recipeId) => {
    setError(null);
    try {
      await api.removeFavorite(recipeId, userId);
      setFavorites(prev => prev.filter(fav => fav._id !== recipeId));
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to remove favorite');
      throw err;
    }
  };

  const isFavorite = (recipeId) => {
    return favorites.some(fav => fav._id === recipeId);
  };

  const value = {
    favorites,
    loading,
    error,
    userId,
    fetchFavorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};
