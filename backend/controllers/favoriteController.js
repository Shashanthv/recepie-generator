const Favorite = require('../models/Favorite');
const Recipe = require('../models/Recipe');
const mongoose = require('mongoose');

// Get user's favorite recipes
const getFavorites = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'User ID is required',
          code: 'MISSING_USER_ID',
          details: {}
        }
      });
    }

    const favorites = await Favorite.find({ userId })
      .populate('recipeId')
      .sort({ createdAt: -1 });

    // Extract recipe data from populated favorites
    const recipes = favorites
      .filter(fav => fav.recipeId) // Filter out favorites with deleted recipes
      .map(fav => fav.recipeId);

    res.json({
      success: true,
      data: recipes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch favorites',
        code: 'FETCH_ERROR',
        details: error.message
      }
    });
  }
};

// Add recipe to favorites
const addFavorite = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'User ID is required',
          code: 'MISSING_USER_ID',
          details: {}
        }
      });
    }

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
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
    const recipe = await Recipe.findById(recipeId);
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

    // Check if already favorited
    const existingFavorite = await Favorite.findOne({ userId, recipeId });
    if (existingFavorite) {
      return res.json({
        success: true,
        data: existingFavorite,
        message: 'Recipe already in favorites'
      });
    }

    // Create new favorite
    const favorite = new Favorite({ userId, recipeId });
    await favorite.save();

    res.status(201).json({
      success: true,
      data: favorite,
      message: 'Recipe added to favorites'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to add favorite',
        code: 'ADD_ERROR',
        details: error.message
      }
    });
  }
};

// Remove recipe from favorites
const removeFavorite = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'User ID is required',
          code: 'MISSING_USER_ID',
          details: {}
        }
      });
    }

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid recipe ID format',
          code: 'INVALID_ID',
          details: {}
        }
      });
    }

    // Delete favorite (returns success even if it doesn't exist)
    await Favorite.findOneAndDelete({ userId, recipeId });

    res.json({
      success: true,
      message: 'Recipe removed from favorites'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to remove favorite',
        code: 'REMOVE_ERROR',
        details: error.message
      }
    });
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite
};
