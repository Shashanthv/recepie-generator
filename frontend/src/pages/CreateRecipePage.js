import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import RecipeForm from '../components/RecipeForm';
import './CreateRecipePage.css';

const CreateRecipePage = () => {
  const navigate = useNavigate();
  const { createRecipe } = useRecipes();

  const handleSubmit = async (recipeData) => {
    try {
      const newRecipe = await createRecipe(recipeData);
      alert('Recipe created successfully!');
      navigate(`/recipes/${newRecipe._id}`);
    } catch (error) {
      alert('Failed to create recipe. Please try again.');
    }
  };

  return (
    <div className="create-recipe-page">
      <h1>Create New Recipe</h1>
      <RecipeForm onSubmit={handleSubmit} mode="create" />
    </div>
  );
};

export default CreateRecipePage;
