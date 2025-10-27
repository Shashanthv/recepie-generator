import React, { useEffect, useState } from 'react';
import { useRecipes } from '../context/RecipeContext';
import RecipeList from '../components/RecipeList';
import SearchBar from '../components/SearchBar';
import ErrorMessage from '../components/ErrorMessage';
import './HomePage.css';

const HomePage = () => {
  const { recipes, loading, error, fetchRecipes, searchRecipes, pagination } = useRecipes();
  const [searchQuery, setSearchQuery] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (!searchQuery && !cuisine && !category) {
      fetchRecipes();
    }
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query || cuisine || category) {
      searchRecipes(query, cuisine, category);
    } else {
      fetchRecipes();
    }
  };

  const handleFilterChange = () => {
    if (searchQuery || cuisine || category) {
      searchRecipes(searchQuery, cuisine, category);
    } else {
      fetchRecipes();
    }
  };

  const handlePageChange = (newPage) => {
    fetchRecipes(newPage, pagination.limit);
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Discover Amazing Recipes</h1>
        <p>Find your next favorite dish from our collection</p>
      </div>

      <div className="search-section">
        <SearchBar onSearch={handleSearch} placeholder="Search recipes..." />
        
        <div className="filters">
          <select 
            value={cuisine} 
            onChange={(e) => { setCuisine(e.target.value); handleFilterChange(); }}
            className="filter-select"
          >
            <option value="">All Cuisines</option>
            <option value="Italian">Italian</option>
            <option value="Chinese">Chinese</option>
            <option value="Mexican">Mexican</option>
            <option value="Indian">Indian</option>
            <option value="American">American</option>
            <option value="French">French</option>
            <option value="Japanese">Japanese</option>
            <option value="Thai">Thai</option>
            <option value="Other">Other</option>
          </select>

          <select 
            value={category} 
            onChange={(e) => { setCategory(e.target.value); handleFilterChange(); }}
            className="filter-select"
          >
            <option value="">All Categories</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Snack">Snack</option>
            <option value="Appetizer">Appetizer</option>
          </select>
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchRecipes} />}
      
      <RecipeList recipes={recipes} loading={loading} />

      {!loading && !error && pagination.pages > 1 && (
        <div className="pagination">
          <button 
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="pagination-btn"
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {pagination.page} of {pagination.pages}
          </span>
          <button 
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.pages}
            className="pagination-btn"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;
