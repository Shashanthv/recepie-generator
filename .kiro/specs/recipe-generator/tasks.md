# Implementation Plan

- [x] 1. Set up project structure and initialize MERN stack


  - Create root directory with separate frontend and backend folders
  - Initialize Node.js project in backend folder with package.json
  - Initialize React app in frontend folder using Create React App or Vite
  - Set up .gitignore files for both frontend and backend
  - Create basic README with project setup instructions
  - _Requirements: All requirements depend on proper project setup_



- [x] 2. Configure backend server and database connection





  - Install Express.js, Mongoose, CORS, and dotenv packages
  - Create Express server entry point (server.js or index.js)
  - Configure CORS middleware to allow frontend requests
  - Set up MongoDB connection using Mongoose with connection string from environment variables
  - Create .env file template with MongoDB URI and PORT variables
  - Add error handling for database connection failures
  - _Requirements: 1.4, 8.2_

- [x] 3. Implement Recipe data model and schema


  - Create Recipe schema with Mongoose including all fields (name, description, ingredients, instructions, prepTime, cookTime, servings, cuisine, category, imageUrl, nutrition)
  - Add validation rules for required fields and data types
  - Define ingredient subdocument schema with name, quantity, and unit fields
  - Add timestamps for createdAt and updatedAt
  - Create indexes on name (text), cuisine, and category fields for search optimization
  - Export Recipe model for use in controllers
  - _Requirements: 1.3, 3.2, 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 4. Implement Favorite data model and schema


  - Create Favorite schema with userId and recipeId fields
  - Add reference to Recipe model for population
  - Create compound unique index on userId and recipeId
  - Add timestamps for tracking when favorites were added
  - Export Favorite model for use in controllers
  - _Requirements: 4.2, 4.3, 4.5_

- [x] 5. Create recipe API endpoints and controllers

- [x] 5.1 Implement GET /api/recipes endpoint with pagination


  - Create recipe controller with getAllRecipes function
  - Add pagination support using skip and limit query parameters
  - Return recipes array with total count
  - Handle empty results gracefully
  - _Requirements: 1.1, 1.4_

- [x] 5.2 Implement GET /api/recipes/:id endpoint


  - Create getRecipeById controller function
  - Validate MongoDB ObjectId format
  - Return 404 error if recipe not found
  - Return complete recipe object with all fields
  - _Requirements: 1.3, 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 5.3 Implement POST /api/recipes endpoint


  - Create createRecipe controller function
  - Add express-validator middleware for input validation
  - Validate required fields (name, ingredients, instructions, prepTime, cookTime, servings)
  - Save new recipe to database
  - Return created recipe with 201 status code
  - Return validation errors with 400 status if data is invalid
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 5.4 Implement PUT /api/recipes/:id endpoint


  - Create updateRecipe controller function
  - Validate recipe ID and check if recipe exists
  - Add input validation for update data
  - Update recipe in database
  - Return updated recipe object
  - _Requirements: 7.2, 7.3_

- [x] 5.5 Implement DELETE /api/recipes/:id endpoint


  - Create deleteRecipe controller function
  - Validate recipe ID and check if recipe exists
  - Delete recipe from database
  - Delete associated favorites when recipe is deleted
  - Return success message
  - _Requirements: 7.4, 7.5_


- [x] 5.6 Implement GET /api/recipes/search endpoint

  - Create searchRecipes controller function
  - Add query parameter support for search term, cuisine, and category filters
  - Use MongoDB text search on name field
  - Filter by cuisine and category if provided
  - Return matching recipes array
  - _Requirements: 1.2, 1.5_

- [x] 5.7 Implement POST /api/recipes/by-ingredients endpoint


  - Create findRecipesByIngredients controller function
  - Accept array of ingredient names in request body
  - Query recipes and calculate match percentage for each
  - Sort results by match percentage (highest first)
  - Return recipes with matchPercentage, matchedIngredients, and missingIngredients
  - Handle case when no matches found
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 5.8 Write integration tests for recipe endpoints


  - Set up test environment with MongoDB Memory Server
  - Write tests for all recipe CRUD operations
  - Test pagination functionality
  - Test search and filter functionality
  - Test ingredient-based search with various scenarios
  - Test error cases (invalid IDs, missing fields, not found)
  - _Requirements: All Requirement 1, 2, 3, 5, 7_

- [-] 6. Create favorites API endpoints and controllers

- [x] 6.1 Implement GET /api/favorites endpoint

  - Create getFavorites controller function
  - Accept userId as query parameter
  - Query favorites by userId and populate recipe details
  - Return array of favorite recipes
  - _Requirements: 4.3_

- [x] 6.2 Implement POST /api/favorites/:recipeId endpoint


  - Create addFavorite controller function
  - Accept userId in request body
  - Check if recipe exists before adding to favorites
  - Create favorite document with userId and recipeId
  - Handle duplicate favorites (return existing favorite)
  - Return success message
  - _Requirements: 4.1, 4.2_



- [ ] 6.3 Implement DELETE /api/favorites/:recipeId endpoint







  - Create removeFavorite controller function
  - Accept userId in request body
  - Find and delete favorite by userId and recipeId
  - Return success message even if favorite doesn't exist

  - _Requirements: 4.4_

- [x] 6.4 Write integration tests for favorites endpoints

  - Test adding favorites
  - Test retrieving user favorites
  - Test removing favorites
  - Test duplicate favorite handling
  - Test with non-existent recipes
  - _Requirements: All Requirement 4_

- [x] 7. Set up error handling middleware


  - Create global error handler middleware
  - Format error responses with consistent structure (success, error object with message, code, details)
  - Handle Mongoose validation errors
  - Handle MongoDB duplicate key errors
  - Handle 404 not found errors
  - Log errors to console for debugging
  - Return appropriate HTTP status codes
  - _Requirements: 8.1, 8.2, 8.4, 8.5_

- [x] 8. Set up React frontend project structure


  - Create folder structure (components, pages, context, services, utils, styles)
  - Install necessary dependencies (react-router-dom, axios)
  - Set up React Router with route definitions
  - Create basic layout component with navigation
  - Configure axios base URL for API calls
  - _Requirements: All frontend requirements_

- [x] 9. Create API service layer in frontend

  - Create api.js service file with axios instance
  - Implement functions for all recipe endpoints (getRecipes, getRecipeById, createRecipe, updateRecipe, deleteRecipe, searchRecipes, findByIngredients)
  - Implement functions for favorites endpoints (getFavorites, addFavorite, removeFavorite)
  - Add error handling and response transformation
  - Export all API functions
  - _Requirements: All requirements involving API communication_


- [x] 10. Implement state management with Context API

  - Create RecipeContext for managing recipe state
  - Create FavoritesContext for managing favorites state
  - Implement context providers with state and actions
  - Add functions for fetching, creating, updating, and deleting recipes
  - Add functions for managing favorites
  - Wrap App component with context providers
  - _Requirements: 4.5, and all requirements involving state management_

- [x] 11. Build reusable UI components

- [x] 11.1 Create RecipeCard component


  - Accept recipe prop with recipe data
  - Display recipe image, name, prep time, and cuisine
  - Add favorite indicator icon
  - Add click handler to navigate to recipe detail
  - Style with CSS for responsive layout
  - _Requirements: 1.1_

- [x] 11.2 Create RecipeList component


  - Accept recipes array and loading state props
  - Render grid of RecipeCard components
  - Display loading spinner when loading is true
  - Show "No recipes found" message when array is empty
  - Make grid responsive for different screen sizes
  - _Requirements: 1.1, 6.2_

- [x] 11.3 Create SearchBar component

  - Accept onSearch callback and placeholder props
  - Implement debounced input to avoid excessive API calls
  - Add clear button to reset search
  - Style input field with proper spacing
  - _Requirements: 1.2_

- [x] 11.4 Create IngredientInput component

  - Accept ingredients array and onChange callback props
  - Display list of current ingredients with remove buttons
  - Add input field and button to add new ingredients
  - Validate ingredient input before adding
  - Style as a clean, user-friendly interface
  - _Requirements: 2.1_


- [x] 11.5 Create RecipeForm component





  - Accept initialData, onSubmit, and mode (create/edit) props
  - Create form fields for all recipe properties
  - Implement dynamic ingredient list (add/remove ingredients)
  - Implement dynamic instruction steps (add/remove steps)
  - Add client-side validation for required fields
  - Display validation error messages
  - Add submit button with loading state
  - Style form with proper layout and spacing
  - _Requirements: 3.1, 3.5, 7.2_


- [ ] 11.6 Create Navbar component
  - Add navigation links (Home, Create Recipe, Favorites, Ingredient Search)
  - Highlight active route
  - Implement responsive mobile menu with hamburger icon
  - Style with consistent branding
  - _Requirements: 6.1, 6.2_

- [x] 12. Build page components

- [x] 12.1 Create HomePage

  - Display featured recipes using RecipeList component
  - Add SearchBar component for recipe search
  - Implement search functionality that calls API and updates displayed recipes
  - Add filter dropdowns for cuisine and category
  - Implement pagination controls
  - Handle loading and error states
  - _Requirements: 1.1, 1.2, 1.4, 1.5_

- [x] 12.2 Create RecipeDetailPage

  - Get recipe ID from URL parameters
  - Fetch recipe details on component mount
  - Display complete recipe information (image, name, description, ingredients, instructions, times, servings, nutrition)
  - Add favorite/unfavorite button with toggle functionality
  - Show edit and delete buttons (for now, show for all recipes)
  - Implement delete confirmation dialog
  - Handle loading and error states (show 404 message if recipe not found)
  - _Requirements: 1.3, 4.1, 5.1, 5.2, 5.3, 5.4, 5.5, 7.1_

- [x] 12.3 Create CreateRecipePage

  - Render RecipeForm component in create mode
  - Implement form submission handler that calls createRecipe API
  - Show success message and redirect to recipe detail on successful creation
  - Handle validation errors from API
  - Display error messages to user
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 12.4 Create EditRecipePage

  - Get recipe ID from URL parameters
  - Fetch recipe data on component mount
  - Render RecipeForm component with existing recipe data
  - Implement form submission handler that calls updateRecipe API
  - Show success message and redirect to recipe detail on successful update
  - Handle validation errors from API
  - _Requirements: 7.1, 7.2, 7.3_

- [x] 12.5 Create FavoritesPage

  - Fetch user's favorite recipes on component mount
  - Display favorites using RecipeList component
  - Show empty state message when no favorites exist
  - Handle loading and error states
  - _Requirements: 4.3_

- [x] 12.6 Create IngredientSearchPage

  - Render IngredientInput component for entering ingredients
  - Add search button to trigger ingredient-based search
  - Display matching recipes with match percentage
  - Show matched and missing ingredients for each recipe
  - Sort results by match percentage
  - Handle case when no matches found
  - Handle loading and error states
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_


- [ ] 13. Implement responsive design and styling
  - Create global CSS styles with CSS variables for colors and spacing
  - Ensure all components are responsive using media queries
  - Test layouts on mobile (320px), tablet (768px), and desktop (1024px+) breakpoints
  - Add touch-friendly button sizes for mobile devices
  - Implement smooth transitions for interactive elements
  - Ensure text remains readable at all screen sizes
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_


- [ ] 14. Add error handling and user feedback
  - Create ErrorMessage component for displaying errors
  - Create LoadingSpinner component for loading states
  - Implement error boundaries for React components
  - Add toast notifications for success/error messages
  - Display network error messages with retry option
  - Show validation errors inline on forms
  - Handle API errors gracefully throughout the app
  - _Requirements: 8.1, 8.2, 8.3, 8.4_


- [ ] 15. Connect frontend to backend and test integration
  - Update frontend API base URL to point to backend server
  - Test all user flows end-to-end (browse, search, create, edit, delete, favorites, ingredient search)
  - Verify error handling works correctly
  - Test responsive design on different devices
  - Fix any integration issues discovered during testing
  - _Requirements: All requirements_

- [x] 16. Write frontend component tests


  - Write tests for RecipeCard component
  - Write tests for RecipeForm component with validation
  - Write tests for SearchBar component with debouncing
  - Write tests for IngredientInput component
  - Write tests for page components with mocked API calls
  - Test error handling and loading states
  - _Requirements: All frontend requirements_
