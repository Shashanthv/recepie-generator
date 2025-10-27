import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import RecipeCard from '../RecipeCard';
import { FavoritesProvider } from '../../context/FavoritesContext';

const mockRecipe = {
  _id: '123',
  name: 'Test Recipe',
  description: 'A test recipe',
  prepTime: 10,
  cookTime: 20,
  servings: 4,
  cuisine: 'Italian',
  category: 'Dinner',
  imageUrl: 'https://example.com/image.jpg'
};

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <FavoritesProvider>
        {component}
      </FavoritesProvider>
    </BrowserRouter>
  );
};

describe('RecipeCard', () => {
  it('renders recipe name', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('Test Recipe')).toBeInTheDocument();
  });

  it('renders recipe description', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('A test recipe')).toBeInTheDocument();
  });

  it('displays total time correctly', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText(/30 min/)).toBeInTheDocument();
  });

  it('displays servings', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText(/4 servings/)).toBeInTheDocument();
  });

  it('displays cuisine and category tags', () => {
    renderWithProviders(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('Italian')).toBeInTheDocument();
    expect(screen.getByText('Dinner')).toBeInTheDocument();
  });
});
