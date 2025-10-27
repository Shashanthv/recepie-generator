import React, { useState } from 'react';
import './IngredientInput.css';

const IngredientInput = ({ ingredients, onChange }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      onChange([...ingredients, trimmed]);
      setInputValue('');
    }
  };

  const handleRemove = (index) => {
    onChange(ingredients.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="ingredient-input">
      <div className="ingredient-input-field">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter an ingredient..."
          className="input"
        />
        <button onClick={handleAdd} className="add-button" type="button">
          Add
        </button>
      </div>
      
      {ingredients.length > 0 && (
        <div className="ingredient-list">
          {ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-tag">
              <span>{ingredient}</span>
              <button
                onClick={() => handleRemove(index)}
                className="remove-button"
                type="button"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default IngredientInput;
