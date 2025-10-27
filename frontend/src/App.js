import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import CreateRecipePage from './pages/CreateRecipePage';
import EditRecipePage from './pages/EditRecipePage';
import FavoritesPage from './pages/FavoritesPage';
import IngredientSearchPage from './pages/IngredientSearchPage';
import { RecipeProvider } from './context/RecipeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import './App.css';

function App() {
  return (
    <Router>
      <RecipeProvider>
        <FavoritesProvider>
          <div className="App">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/recipes/:id" element={<RecipeDetailPage />} />
                <Route path="/create" element={<CreateRecipePage />} />
                <Route path="/edit/:id" element={<EditRecipePage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/ingredient-search" element={<IngredientSearchPage />} />
              </Routes>
            </main>
          </div>
        </FavoritesProvider>
      </RecipeProvider>
    </Router>
  );
}

export default App;
