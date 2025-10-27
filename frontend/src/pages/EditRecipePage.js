import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import RecipeForm from '../components/RecipeForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import './EditRecipePage.css';

const EditRecipePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchRecipeById, updateRecipe, loading, error } = useRecipes();
  const [recipe, setRecipe] = useState(null);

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

  const handleSubmit = async (recipeData) => {
    try {
      await updateRecipe(id, recipeData);
      alert('Recipe updated successfully!');
      navigate(`/recipes/${id}`);
    } catch (error) {
      alert('Failed to update recipe. Please try again.');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!recipe) return <LoadingSpinner />;

  return (
    <div className="edit-recipe-page">
      <h1>Edit Recipe</h1>
      <RecipeForm initialData={recipe} onSubmit={handleSubmit} mode="edit" />
    </div>
  );
};

export default EditRecipePage;
