import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useFavorites } from '../context/FavoritesContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import './RecipeDetailPage.css';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchRecipeById, deleteRecipe, loading, error } = useRecipes();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const [recipe, setRecipe] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const data = await fetchRecipeById(id);
        setRecipe(data);
      } catch (err) {
        console.error('Failed to load recipe');
      }
    };
    loadRecipe();
  }, [id]);

  const handleFavoriteToggle = async () => {
    try {
      if (isFavorite(id)) {
        await removeFromFavorites(id);
      } else {
        await addToFavorites(id);
      }
    } catch (err) {
      console.error('Failed to toggle favorite');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteRecipe(id);
      navigate('/');
    } catch (err) {
      console.error('Failed to delete recipe');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!recipe) return <ErrorMessage message="Recipe not found" />;

  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <div className="recipe-detail-page">
      <div className="recipe-detail-header">
        {recipe.imageUrl && (
          <img src={recipe.imageUrl} alt={recipe.name} className="recipe-detail-image" />
        )}
        <div className="recipe-detail-info">
          <h1>{recipe.name}</h1>
          {recipe.description && <p className="recipe-description">{recipe.description}</p>}
          
          <div className="recipe-meta">
            {recipe.cuisine && <span className="meta-tag">{recipe.cuisine}</span>}
            {recipe.category && <span className="meta-tag">{recipe.category}</span>}
          </div>

          <div className="recipe-stats">
            <div className="stat">
              <span className="stat-label">Prep Time</span>
              <span className="stat-value">{recipe.prepTime} min</span>
            </div>
            <div className="stat">
              <span className="stat-label">Cook Time</span>
              <span className="stat-value">{recipe.cookTime} min</span>
            </div>
            <div className="stat">
              <span className="stat-label">Total Time</span>
              <span className="stat-value">{totalTime} min</span>
            </div>
            <div className="stat">
              <span className="stat-label">Servings</span>
              <span className="stat-value">{recipe.servings}</span>
            </div>
          </div>

          <div className="recipe-actions">
            <button onClick={handleFavoriteToggle} className="action-btn favorite-btn">
              {isFavorite(id) ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
            </button>
            <button onClick={() => navigate(`/edit/${id}`)} className="action-btn edit-btn">
              ✏️ Edit
            </button>
            <button onClick={() => setShowDeleteConfirm(true)} className="action-btn delete-btn">
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>

      <div className="recipe-detail-content">
        <section className="ingredients-section">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ing, index) => (
              <li key={index}>
                <span className="ingredient-quantity">{ing.quantity} {ing.unit}</span>
                <span className="ingredient-name">{ing.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="instructions-section">
          <h2>Instructions</h2>
          <ol className="instructions-list">
            {recipe.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </section>

        {recipe.nutrition && (
          <section className="nutrition-section">
            <h2>Nutrition Information</h2>
            <div className="nutrition-grid">
              {recipe.nutrition.calories && (
                <div className="nutrition-item">
                  <span className="nutrition-label">Calories</span>
                  <span className="nutrition-value">{recipe.nutrition.calories}</span>
                </div>
              )}
              {recipe.nutrition.protein && (
                <div className="nutrition-item">
                  <span className="nutrition-label">Protein</span>
                  <span className="nutrition-value">{recipe.nutrition.protein}g</span>
                </div>
              )}
              {recipe.nutrition.carbs && (
                <div className="nutrition-item">
                  <span className="nutrition-label">Carbs</span>
                  <span className="nutrition-value">{recipe.nutrition.carbs}g</span>
                </div>
              )}
              {recipe.nutrition.fat && (
                <div className="nutrition-item">
                  <span className="nutrition-label">Fat</span>
                  <span className="nutrition-value">{recipe.nutrition.fat}g</span>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Recipe?</h3>
            <p>Are you sure you want to delete this recipe? This action cannot be undone.</p>
            <div className="modal-actions">
              <button onClick={() => setShowDeleteConfirm(false)} className="cancel-btn">
                Cancel
              </button>
              <button onClick={handleDelete} className="confirm-delete-btn">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetailPage;
