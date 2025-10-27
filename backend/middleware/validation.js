const { body, validationResult } = require('express-validator');

// Validation rules for creating a recipe
const validateRecipeCreation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Recipe name is required')
    .isLength({ max: 200 }).withMessage('Recipe name cannot exceed 200 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  
  body('ingredients')
    .isArray({ min: 1 }).withMessage('At least one ingredient is required'),
  
  body('ingredients.*.name')
    .trim()
    .notEmpty().withMessage('Ingredient name is required'),
  
  body('ingredients.*.quantity')
    .isFloat({ min: 0 }).withMessage('Ingredient quantity must be a positive number'),
  
  body('ingredients.*.unit')
    .trim()
    .notEmpty().withMessage('Ingredient unit is required'),
  
  body('instructions')
    .isArray({ min: 1 }).withMessage('At least one instruction step is required'),
  
  body('instructions.*')
    .trim()
    .notEmpty().withMessage('Instruction step cannot be empty'),
  
  body('prepTime')
    .isInt({ min: 0 }).withMessage('Preparation time must be a positive number'),
  
  body('cookTime')
    .isInt({ min: 0 }).withMessage('Cooking time must be a positive number'),
  
  body('servings')
    .isInt({ min: 1 }).withMessage('Servings must be at least 1'),
  
  body('cuisine')
    .optional()
    .trim()
    .isIn(['Italian', 'Chinese', 'Mexican', 'Indian', 'American', 'French', 'Japanese', 'Thai', 'Other'])
    .withMessage('Invalid cuisine type'),
  
  body('category')
    .optional()
    .trim()
    .isIn(['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer'])
    .withMessage('Invalid category'),
  
  body('imageUrl')
    .optional()
    .trim()
    .isURL().withMessage('Image URL must be a valid URL'),
  
  body('nutrition.calories')
    .optional()
    .isFloat({ min: 0 }).withMessage('Calories must be a positive number'),
  
  body('nutrition.protein')
    .optional()
    .isFloat({ min: 0 }).withMessage('Protein must be a positive number'),
  
  body('nutrition.carbs')
    .optional()
    .isFloat({ min: 0 }).withMessage('Carbs must be a positive number'),
  
  body('nutrition.fat')
    .optional()
    .isFloat({ min: 0 }).withMessage('Fat must be a positive number')
];

// Validation rules for updating a recipe
const validateRecipeUpdate = [
  body('name')
    .optional()
    .trim()
    .notEmpty().withMessage('Recipe name cannot be empty')
    .isLength({ max: 200 }).withMessage('Recipe name cannot exceed 200 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  
  body('ingredients')
    .optional()
    .isArray({ min: 1 }).withMessage('At least one ingredient is required'),
  
  body('ingredients.*.name')
    .optional()
    .trim()
    .notEmpty().withMessage('Ingredient name is required'),
  
  body('ingredients.*.quantity')
    .optional()
    .isFloat({ min: 0 }).withMessage('Ingredient quantity must be a positive number'),
  
  body('ingredients.*.unit')
    .optional()
    .trim()
    .notEmpty().withMessage('Ingredient unit is required'),
  
  body('instructions')
    .optional()
    .isArray({ min: 1 }).withMessage('At least one instruction step is required'),
  
  body('instructions.*')
    .optional()
    .trim()
    .notEmpty().withMessage('Instruction step cannot be empty'),
  
  body('prepTime')
    .optional()
    .isInt({ min: 0 }).withMessage('Preparation time must be a positive number'),
  
  body('cookTime')
    .optional()
    .isInt({ min: 0 }).withMessage('Cooking time must be a positive number'),
  
  body('servings')
    .optional()
    .isInt({ min: 1 }).withMessage('Servings must be at least 1'),
  
  body('cuisine')
    .optional()
    .trim()
    .isIn(['Italian', 'Chinese', 'Mexican', 'Indian', 'American', 'French', 'Japanese', 'Thai', 'Other'])
    .withMessage('Invalid cuisine type'),
  
  body('category')
    .optional()
    .trim()
    .isIn(['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer'])
    .withMessage('Invalid category'),
  
  body('imageUrl')
    .optional()
    .trim()
    .isURL().withMessage('Image URL must be a valid URL'),
  
  body('nutrition.calories')
    .optional()
    .isFloat({ min: 0 }).withMessage('Calories must be a positive number'),
  
  body('nutrition.protein')
    .optional()
    .isFloat({ min: 0 }).withMessage('Protein must be a positive number'),
  
  body('nutrition.carbs')
    .optional()
    .isFloat({ min: 0 }).withMessage('Carbs must be a positive number'),
  
  body('nutrition.fat')
    .optional()
    .isFloat({ min: 0 }).withMessage('Fat must be a positive number')
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: errors.array()
      }
    });
  }
  
  next();
};

module.exports = {
  validateRecipeCreation,
  validateRecipeUpdate,
  handleValidationErrors
};
