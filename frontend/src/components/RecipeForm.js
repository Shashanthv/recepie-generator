import React, { useState, useEffect } from 'react';
import './RecipeForm.css';

const RecipeForm = ({ initialData = {}, onSubmit, mode = 'create' }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    ingredients: [{ name: '', quantity: '', unit: '' }],
    instructions: [''],
    prepTime: '',
    cookTime: '',
    servings: '',
    cuisine: '',
    category: '',
    imageUrl: '',
    nutrition: { calories: '', protein: '', carbs: '', fat: '' }
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        ...formData,
        ...initialData,
        ingredients: initialData.ingredients?.length > 0 ? initialData.ingredients : [{ name: '', quantity: '', unit: '' }],
        instructions: initialData.instructions?.length > 0 ? initialData.instructions : [''],
        nutrition: initialData.nutrition || { calories: '', protein: '', carbs: '', fat: '' }
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Recipe name is required';
    if (!formData.prepTime || formData.prepTime < 0) newErrors.prepTime = 'Valid prep time is required';
    if (!formData.cookTime || formData.cookTime < 0) newErrors.cookTime = 'Valid cook time is required';
    if (!formData.servings || formData.servings < 1) newErrors.servings = 'Servings must be at least 1';
    
    const validIngredients = formData.ingredients.filter(ing => ing.name && ing.quantity && ing.unit);
    if (validIngredients.length === 0) newErrors.ingredients = 'At least one ingredient is required';
    
    const validInstructions = formData.instructions.filter(inst => inst.trim());
    if (validInstructions.length === 0) newErrors.instructions = 'At least one instruction is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    try {
      const cleanedData = {
        ...formData,
        ingredients: formData.ingredients.filter(ing => ing.name && ing.quantity && ing.unit),
        instructions: formData.instructions.filter(inst => inst.trim()),
        prepTime: parseInt(formData.prepTime),
        cookTime: parseInt(formData.cookTime),
        servings: parseInt(formData.servings)
      };

      await onSubmit(cleanedData);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleIngredientChange = (index, field, value) => {
    const newIngredients = [...formData.ingredients];
    newIngredients[index][field] = value;
    setFormData(prev => ({ ...prev, ingredients: newIngredients }));
  };

  const addIngredient = () => {
    setFormData(prev => ({
      ...prev,
      ingredients: [...prev.ingredients, { name: '', quantity: '', unit: '' }]
    }));
  };

  const removeIngredient = (index) => {
    if (formData.ingredients.length > 1) {
      setFormData(prev => ({
        ...prev,
        ingredients: prev.ingredients.filter((_, i) => i !== index)
      }));
    }
  };

  const handleInstructionChange = (index, value) => {
    const newInstructions = [...formData.instructions];
    newInstructions[index] = value;
    setFormData(prev => ({ ...prev, instructions: newInstructions }));
  };

  const addInstruction = () => {
    setFormData(prev => ({
      ...prev,
      instructions: [...prev.instructions, '']
    }));
  };

  const removeInstruction = (index) => {
    if (formData.instructions.length > 1) {
      setFormData(prev => ({
        ...prev,
        instructions: prev.instructions.filter((_, i) => i !== index)
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="recipe-form">
      <div className="form-group">
        <label>Recipe Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Ingredients *</label>
        {formData.ingredients.map((ingredient, index) => (
          <div key={index} className="ingredient-row">
            <input
              type="text"
              placeholder="Name"
              value={ingredient.name}
              onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
            />
            <input
              type="number"
              placeholder="Quantity"
              value={ingredient.quantity}
              onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
            />
            <input
              type="text"
              placeholder="Unit"
              value={ingredient.unit}
              onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
            />
            <button type="button" onClick={() => removeIngredient(index)} className="remove-btn">
              ✕
            </button>
          </div>
        ))}
        <button type="button" onClick={addIngredient} className="add-btn">
          + Add Ingredient
        </button>
        {errors.ingredients && <span className="error-message">{errors.ingredients}</span>}
      </div>

      <div className="form-group">
        <label>Instructions *</label>
        {formData.instructions.map((instruction, index) => (
          <div key={index} className="instruction-row">
            <span className="step-number">{index + 1}.</span>
            <textarea
              value={instruction}
              onChange={(e) => handleInstructionChange(index, e.target.value)}
              rows="2"
            />
            <button type="button" onClick={() => removeInstruction(index)} className="remove-btn">
              ✕
            </button>
          </div>
        ))}
        <button type="button" onClick={addInstruction} className="add-btn">
          + Add Step
        </button>
        {errors.instructions && <span className="error-message">{errors.instructions}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Prep Time (minutes) *</label>
          <input
            type="number"
            name="prepTime"
            value={formData.prepTime}
            onChange={handleChange}
            min="0"
            className={errors.prepTime ? 'error' : ''}
          />
          {errors.prepTime && <span className="error-message">{errors.prepTime}</span>}
        </div>

        <div className="form-group">
          <label>Cook Time (minutes) *</label>
          <input
            type="number"
            name="cookTime"
            value={formData.cookTime}
            onChange={handleChange}
            min="0"
            className={errors.cookTime ? 'error' : ''}
          />
          {errors.cookTime && <span className="error-message">{errors.cookTime}</span>}
        </div>

        <div className="form-group">
          <label>Servings *</label>
          <input
            type="number"
            name="servings"
            value={formData.servings}
            onChange={handleChange}
            min="1"
            className={errors.servings ? 'error' : ''}
          />
          {errors.servings && <span className="error-message">{errors.servings}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Cuisine</label>
          <select name="cuisine" value={formData.cuisine} onChange={handleChange}>
            <option value="">Select cuisine</option>
            <option value="Italian">Italian</option>
            <option value="Chinese">Chinese</option>
            <option value="Mexican">Mexican</option>
            <option value="Indian">Indian</option>
            <option value="American">American</option>
            <option value="French">French</option>
            <option value="Japanese">Japanese</option>
            <option value="Thai">Thai</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">Select category</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Snack">Snack</option>
            <option value="Appetizer">Appetizer</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Image URL</label>
        <input
          type="url"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? 'Saving...' : mode === 'create' ? 'Create Recipe' : 'Update Recipe'}
      </button>
    </form>
  );
};

export default RecipeForm;
