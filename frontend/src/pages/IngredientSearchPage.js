import React, { useState } from 'react';
import { useRecipes } from '../context/RecipeContext';
import IngredientInput from '../components/IngredientInput';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import RecipeCard from '../components/RecipeCard';
import './IngredientSearchPage.css';

const IngredientSearchPage = () => {
  const { findByIngredients, loading, error } = useRecipes();
  const [ingredients, setIngredients] = useState([]);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (ingredients.length === 0) {
      alert('Please add at least one ingredient');
      return;
    }

    try {
      const matchedRecipes = await findByIngredients(ingredients);
      setResults(matchedRecipes);
      setSearched(true);
    } catch (err) {
      console.error('Search failed');
    }
  };

  return (
    <div className="ingredient-search-page">
      <div className="search-header">
        <h1>Find Recipes by Ingredients</h1>
        <p>Enter the ingredients you have and discover recipes you can make</p>
      </div>

      <div className="search-container">
        <IngredientInput ingredients={ingredients} onChange={setIngredients} />
        <button onClick={handleSearch} className="search-button" disabled={loading}>
          {loading ? 'Searching...' : 'Find Recipes'}
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      {loading && <LoadingSpinner />}

      {!loading && searched && (
        <div className="search-results">
          <h2>Found {results.length} recipe{results.length !== 1 ? 's' : ''}</h2>
          
          {results.length === 0 ? (
            <div className="no-results">
              <span className="no-results-icon">🔍</span>
              <p>No recipes found with these ingredients</p>
              <p>Try adding more ingredients or different ones</p>
            </div>
          ) : (
            <div className="results-grid">
              {results.map(({ recipe, matchPercentage, matchedIngredients, missingIngredients }) => (
                <div key={recipe._id} className="result-item">
                  <div className="match-badge">{matchPercentage}% Match</div>
                  <RecipeCard recipe={recipe} />
                  <div className="ingredient-details">
                    <div className="matched">
                      <strong>✓ You have:</strong>
                      <p>{matchedIngredients.join(', ')}</p>
                    </div>
                    {missingIngredients.length > 0 && (
                      <div className="missing">
                        <strong>✗ You need:</strong>
                        <p>{missingIngredients.join(', ')}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default IngredientSearchPage;
