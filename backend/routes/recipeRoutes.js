const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const { validateRecipeCreation, validateRecipeUpdate, handleValidationErrors } = require('../middleware/validation');

// Search recipes (must be before /:id route)
router.get('/search', recipeController.searchRecipes);

// Find recipes by ingredients (must be before /:id route)
router.post('/by-ingredients', recipeController.findRecipesByIngredients);

// Get all recipes with pagination
router.get('/', recipeController.getAllRecipes);

// Get single recipe by ID
router.get('/:id', recipeController.getRecipeById);

// Create new recipe
router.post('/', validateRecipeCreation, handleValidationErrors, recipeController.createRecipe);

// Update recipe
router.put('/:id', validateRecipeUpdate, handleValidationErrors, recipeController.updateRecipe);

// Delete recipe
router.delete('/:id', recipeController.deleteRecipe);

module.exports = router;
