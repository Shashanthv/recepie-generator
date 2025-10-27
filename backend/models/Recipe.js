const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Ingredient name is required'],
    trim: true
  },
  quantity: {
    type: Number,
    required: [true, 'Ingredient quantity is required'],
    min: [0, 'Quantity must be positive']
  },
  unit: {
    type: String,
    required: [true, 'Ingredient unit is required'],
    trim: true
  }
}, { _id: false });

const nutritionSchema = new mongoose.Schema({
  calories: {
    type: Number,
    min: 0
  },
  protein: {
    type: Number,
    min: 0
  },
  carbs: {
    type: Number,
    min: 0
  },
  fat: {
    type: Number,
    min: 0
  }
}, { _id: false });

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Recipe name is required'],
    trim: true,
    maxLength: [200, 'Recipe name cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxLength: [1000, 'Description cannot exceed 1000 characters']
  },
  ingredients: {
    type: [ingredientSchema],
    required: [true, 'At least one ingredient is required'],
    validate: {
      validator: function(v) {
        return v && v.length > 0;
      },
      message: 'Recipe must have at least one ingredient'
    }
  },
  instructions: {
    type: [String],
    required: [true, 'Instructions are required'],
    validate: {
      validator: function(v) {
        return v && v.length > 0;
      },
      message: 'Recipe must have at least one instruction step'
    }
  },
  prepTime: {
    type: Number,
    required: [true, 'Preparation time is required'],
    min: [0, 'Preparation time must be positive']
  },
  cookTime: {
    type: Number,
    required: [true, 'Cooking time is required'],
    min: [0, 'Cooking time must be positive']
  },
  servings: {
    type: Number,
    required: [true, 'Number of servings is required'],
    min: [1, 'Servings must be at least 1']
  },
  cuisine: {
    type: String,
    enum: {
      values: ['Italian', 'Chinese', 'Mexican', 'Indian', 'American', 'French', 'Japanese', 'Thai', 'Other'],
      message: '{VALUE} is not a valid cuisine type'
    },
    trim: true
  },
  category: {
    type: String,
    enum: {
      values: ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer'],
      message: '{VALUE} is not a valid category'
    },
    trim: true
  },
  imageUrl: {
    type: String,
    trim: true
  },
  nutrition: nutritionSchema
}, {
  timestamps: true
});

// Create text index for search functionality
recipeSchema.index({ name: 'text', description: 'text' });

// Create indexes for filtering
recipeSchema.index({ cuisine: 1 });
recipeSchema.index({ category: 1 });

// Virtual for total time
recipeSchema.virtual('totalTime').get(function() {
  return this.prepTime + this.cookTime;
});

// Ensure virtuals are included in JSON output
recipeSchema.set('toJSON', { virtuals: true });
recipeSchema.set('toObject', { virtuals: true });

const Recipe = mongoose.model('Recipe', recipeSchema);

module.exports = Recipe;
