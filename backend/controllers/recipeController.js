const Recipe = require('../models/Recipe');
const Favorite = require('../models/Favorite');
const mongoose = require('mongoose');

// Get all recipes with pagination
const getAllRecipes = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const recipes = await Recipe.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Recipe.countDocuments();

    res.json({
      success: true,
      data: {
        recipes,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch recipes',
        code: 'FETCH_ERROR',
        details: error.message
      }
    });
  }
};

// Get single recipe by ID
const getRecipeById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid recipe ID format',
          code: 'INVALID_ID',
          details: {}
        }
      });
    }

    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Recipe not found',
          code: 'NOT_FOUND',
          details: {}
        }
      });
    }

    res.json({
      success: true,
      data: recipe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch recipe',
        code: 'FETCH_ERROR',
        details: error.message
      }
    });
  }
};

// Create new recipe
const createRecipe = async (req, res) => {
  try {
    const recipeData = req.body;
    
    const recipe = new Recipe(recipeData);
    await recipe.save();

    res.status(201).json({
      success: true,
      data: recipe,
      message: 'Recipe created successfully'
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          code: 'VALIDATION_ERROR',
          details: validationErrors
        }
      });
    }

    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to create recipe',
        code: 'CREATE_ERROR',
        details: error.message
      }
    });
  }
};

// Update recipe
const updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid recipe ID format',
          code: 'INVALID_ID',
          details: {}
        }
      });
    }

    // Check if recipe exists
    const existingRecipe = await Recipe.findById(id);
    if (!existingRecipe) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Recipe not found',
          code: 'NOT_FOUND',
          details: {}
        }
      });
    }

    // Update recipe
    const recipe = await Recipe.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: recipe,
      message: 'Recipe updated successfully'
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          code: 'VALIDATION_ERROR',
          details: validationErrors
        }
      });
    }

    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to update recipe',
        code: 'UPDATE_ERROR',
        details: error.message
      }
    });
  }
};

// Delete recipe
const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid recipe ID format',
          code: 'INVALID_ID',
          details: {}
        }
      });
    }

    // Check if recipe exists
    const recipe = await Recipe.findById(id);
    if (!recipe) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Recipe not found',
          code: 'NOT_FOUND',
          details: {}
        }
      });
    }

    // Delete recipe
    await Recipe.findByIdAndDelete(id);

    // Delete associated favorites
    await Favorite.deleteMany({ recipeId: id });

    res.json({
      success: true,
      message: 'Recipe deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to delete recipe',
        code: 'DELETE_ERROR',
        details: error.message
      }
    });
  }
};

// Search recipes
const searchRecipes = async (req, res) => {
  try {
    const { q, cuisine, category } = req.query;
    
    let query = {};

    // Text search on name and description
    if (q) {
      query.$text = { $search: q };
    }

    // Filter by cuisine
    if (cuisine) {
      query.cuisine = cuisine;
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    const recipes = await Recipe.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: recipes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to search recipes',
        code: 'SEARCH_ERROR',
        details: error.message
      }
    });
  }
};

// Find recipes by ingredients
const findRecipesByIngredients = async (req, res) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Ingredients array is required',
          code: 'INVALID_INPUT',
          details: {}
        }
      });
    }

    // Normalize user ingredients to lowercase for case-insensitive matching
    const userIngredients = ingredients.map(ing => ing.toLowerCase().trim());

    // Get all recipes
    const allRecipes = await Recipe.find();

    // Calculate match percentage for each recipe
    const recipesWithMatches = allRecipes.map(recipe => {
      const recipeIngredients = recipe.ingredients.map(ing => ing.name.toLowerCase().trim());
      
      // Find matched and missing ingredients
      const matchedIngredients = recipeIngredients.filter(recipeIng => 
        userIngredients.some(userIng => recipeIng.includes(userIng) || userIng.includes(recipeIng))
      );
      
      const missingIngredients = recipeIngredients.filter(recipeIng => 
        !userIngredients.some(userIng => recipeIng.includes(userIng) || userIng.includes(recipeIng))
      );

      // Calculate match percentage
      const matchPercentage = recipeIngredients.length > 0 
        ? Math.round((matchedIngredients.length / recipeIngredients.length) * 100)
        : 0;

      return {
        recipe,
        matchPercentage,
        matchedIngredients: matchedIngredients.map(ing => 
          recipe.ingredients.find(i => i.name.toLowerCase().trim() === ing).name
        ),
        missingIngredients: missingIngredients.map(ing => 
          recipe.ingredients.find(i => i.name.toLowerCase().trim() === ing).name
        )
      };
    });

    // Filter recipes with at least some match and sort by match percentage
    const matchedRecipes = recipesWithMatches
      .filter(item => item.matchPercentage > 0)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    res.json({
      success: true,
      data: {
        recipes: matchedRecipes
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to find recipes by ingredients',
        code: 'SEARCH_ERROR',
        details: error.message
      }
    });
  }
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  searchRecipes,
  findRecipesByIngredients
};
