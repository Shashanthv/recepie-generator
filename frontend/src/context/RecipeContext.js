import React, { createContext, useState, useContext } from 'react';
import * as api from '../services/api';

const RecipeContext = createContext();

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [currentRecipe, setCurrentRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 });

  const fetchRecipes = async (page = 1, limit = 10) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getRecipes(page, limit);
      setRecipes(response.data.recipes);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch recipes');
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipeById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getRecipeById(id);
      setCurrentRecipe(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch recipe');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createRecipe = async (recipeData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.createRecipe(recipeData);
      setRecipes(prev => [response.data, ...prev]);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to create recipe');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateRecipe = async (id, recipeData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.updateRecipe(id, recipeData);
      setRecipes(prev => prev.map(r => r._id === id ? response.data : r));
      setCurrentRecipe(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to update recipe');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteRecipe = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await api.deleteRecipe(id);
      setRecipes(prev => prev.filter(r => r._id !== id));
      setCurrentRecipe(null);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to delete recipe');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const searchRecipes = async (query, cuisine, category) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.searchRecipes(query, cuisine, category);
      setRecipes(response.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to search recipes');
    } finally {
      setLoading(false);
    }
  };

  const findByIngredients = async (ingredients) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.findByIngredients(ingredients);
      return response.data.recipes;
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to find recipes');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    recipes,
    currentRecipe,
    loading,
    error,
    pagination,
    fetchRecipes,
    fetchRecipeById,
    createRecipe,
    updateRecipe,
    deleteRecipe,
    searchRecipes,
    findByIngredients,
    setError
  };

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
};
