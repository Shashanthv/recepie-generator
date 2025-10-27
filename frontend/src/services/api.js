import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Recipe API functions
export const getRecipes = async (page = 1, limit = 10) => {
  const response = await api.get(`/recipes?page=${page}&limit=${limit}`);
  return response.data;
};

export const getRecipeById = async (id) => {
  const response = await api.get(`/recipes/${id}`);
  return response.data;
};

export const createRecipe = async (recipeData) => {
  const response = await api.post('/recipes', recipeData);
  return response.data;
};

export const updateRecipe = async (id, recipeData) => {
  const response = await api.put(`/recipes/${id}`, recipeData);
  return response.data;
};

export const deleteRecipe = async (id) => {
  const response = await api.delete(`/recipes/${id}`);
  return response.data;
};

export const searchRecipes = async (query, cuisine, category) => {
  const params = new URLSearchParams();
  if (query) params.append('q', query);
  if (cuisine) params.append('cuisine', cuisine);
  if (category) params.append('category', category);
  
  const response = await api.get(`/recipes/search?${params.toString()}`);
  return response.data;
};

export const findByIngredients = async (ingredients) => {
  const response = await api.post('/recipes/by-ingredients', { ingredients });
  return response.data;
};

// Favorites API functions
export const getFavorites = async (userId) => {
  const response = await api.get(`/favorites?userId=${userId}`);
  return response.data;
};

export const addFavorite = async (recipeId, userId) => {
  const response = await api.post(`/favorites/${recipeId}`, { userId });
  return response.data;
};

export const removeFavorite = async (recipeId, userId) => {
  const response = await api.delete(`/favorites/${recipeId}`, { data: { userId } });
  return response.data;
};

export default api;
