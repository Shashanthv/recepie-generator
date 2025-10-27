import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();
  const { isFavorite } = useFavorites();
  
  const handleClick = () => {
    navigate(`/recipes/${recipe._id}`);
  };

  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <div className="recipe-card" onClick={handleClick}>
      <div className="recipe-card-image">
        {recipe.imageUrl ? (
          <img src={recipe.imageUrl} alt={recipe.name} />
        ) : (
          <div className="recipe-card-placeholder">
            <span>🍳</span>
          </div>
        )}
        {isFavorite(recipe._id) && (
          <div className="favorite-badge">❤️</div>
        )}
      </div>
      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.name}</h3>
        {recipe.description && (
          <p className="recipe-card-description">{recipe.description}</p>
        )}
        <div className="recipe-card-meta">
          {recipe.cuisine && (
            <span className="recipe-card-tag">{recipe.cuisine}</span>
          )}
          {recipe.category && (
            <span className="recipe-card-tag">{recipe.category}</span>
          )}
        </div>
        <div className="recipe-card-footer">
          <span className="recipe-card-time">⏱️ {totalTime} min</span>
          <span className="recipe-card-servings">🍽️ {recipe.servings} servings</span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
