import React from 'react';
import RecipeCard from './RecipeCard';
import LoadingSpinner from './LoadingSpinner';
import './RecipeList.css';

const RecipeList = ({ recipes, loading }) => {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">🍽️</span>
        <h3>No recipes found</h3>
        <p>Try adjusting your search or create a new recipe!</p>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      {recipes.map(recipe => (
        <RecipeCard key={recipe._id} recipe={recipe} />
      ))}
    </div>
  );
};

export default RecipeList;
