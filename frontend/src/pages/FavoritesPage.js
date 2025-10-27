import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import RecipeList from '../components/RecipeList';
import ErrorMessage from '../components/ErrorMessage';
import './FavoritesPage.css';

const FavoritesPage = () => {
  const { favorites, loading, error, fetchFavorites } = useFavorites();

  return (
    <div className="favorites-page">
      <h1>My Favorite Recipes</h1>
      <p className="favorites-subtitle">Your saved recipes in one place</p>
      
      {error && <ErrorMessage message={error} onRetry={fetchFavorites} />}
      
      <RecipeList recipes={favorites} loading={loading} />
    </div>
  );
};

export default FavoritesPage;
