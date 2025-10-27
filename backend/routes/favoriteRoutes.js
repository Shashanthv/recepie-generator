const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');

// Get user's favorites
router.get('/', favoriteController.getFavorites);

// Add recipe to favorites
router.post('/:recipeId', favoriteController.addFavorite);

// Remove recipe from favorites
router.delete('/:recipeId', favoriteController.removeFavorite);

module.exports = router;
