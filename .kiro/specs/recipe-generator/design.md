# Recipe Generator Design Document

## Overview

The Recipe Generator is a full-stack MERN application that provides recipe discovery, creation, and management capabilities. The system follows a three-tier architecture with a React frontend, Express.js REST API backend, and MongoDB database. The application enables users to search recipes by name or ingredients, create and manage their own recipes, and maintain a favorites collection.

## Architecture

### System Architecture

```mermaid
graph TB
    subgraph "Frontend - React"
        A[React App]
        B[React Router]
        C[Component Library]
        D[State Management - Context API]
        E[HTTP Client - Axios]
    end
    
    subgraph "Backend - Node.js/Express"
        F[Express Server]
        G[REST API Routes]
        H[Controllers]
        I[Services]
        J[Middleware]
    end
    
    subgraph "Database"
        K[(MongoDB)]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> K
    F --> J
```

### Technology Stack

**Frontend:**
- React 18.x for UI components
- React Router for navigation
- Axios for HTTP requests
- Context API for state management
- CSS Modules or Styled Components for styling

**Backend:**
- Node.js runtime environment
- Express.js web framework
- Mongoose ODM for MongoDB
- CORS middleware for cross-origin requests
- Express Validator for input validation

**Database:**
- MongoDB for document storage
- Mongoose schemas for data modeling

## Components and Interfaces

### Frontend Components

#### Page Components

1. **HomePage**
   - Displays featured recipes and search interface
   - Renders RecipeList component
   - Provides navigation to other sections

2. **RecipeDetailPage**
   - Shows complete recipe information
   - Displays ingredients, instructions, and metadata
   - Provides favorite/unfavorite functionality
   - Shows edit/delete buttons for user's own recipes

3. **CreateRecipePage**
   - Form for creating new recipes
   - Input validation and error display
   - Ingredient list management (add/remove)
   - Instruction steps management

4. **EditRecipePage**
   - Pre-populated form with existing recipe data
   - Same functionality as CreateRecipePage
   - Update submission handling

5. **FavoritesPage**
   - Displays user's saved favorite recipes
   - Grid or list view of recipe cards

6. **IngredientSearchPage**
   - Interface for entering available ingredients
   - Displays matching recipes with match percentage
   - Shows which ingredients are used/missing

#### Reusable Components

1. **RecipeCard**
   - Props: recipe object, onClick handler
   - Displays recipe thumbnail, name, prep time
   - Favorite indicator icon

2. **RecipeList**
   - Props: recipes array, loading state
   - Renders grid of RecipeCard components
   - Handles empty state

3. **SearchBar**
   - Props: onSearch callback, placeholder
   - Debounced search input
   - Clear button functionality

4. **IngredientInput**
   - Props: ingredients array, onChange callback
   - Add/remove ingredient functionality
   - Autocomplete suggestions (optional)

5. **RecipeForm**
   - Props: initialData, onSubmit, mode (create/edit)
   - Handles all recipe input fields
   - Client-side validation
   - Error message display

6. **Navbar**
   - Navigation links
   - Active route highlighting
   - Responsive mobile menu

### Backend API Endpoints

#### Recipe Endpoints

```
GET    /api/recipes              - Get all recipes (with pagination)
GET    /api/recipes/:id          - Get single recipe by ID
POST   /api/recipes              - Create new recipe
PUT    /api/recipes/:id          - Update existing recipe
DELETE /api/recipes/:id          - Delete recipe
GET    /api/recipes/search       - Search recipes by name/cuisine
POST   /api/recipes/by-ingredients - Find recipes by ingredients
```

#### Favorites Endpoints

```
GET    /api/favorites            - Get user's favorite recipes
POST   /api/favorites/:recipeId  - Add recipe to favorites
DELETE /api/favorites/:recipeId  - Remove recipe from favorites
```

### API Request/Response Formats

#### Recipe Object

```json
{
  "_id": "string",
  "name": "string",
  "description": "string",
  "ingredients": [
    {
      "name": "string",
      "quantity": "number",
      "unit": "string"
    }
  ],
  "instructions": ["string"],
  "prepTime": "number",
  "cookTime": "number",
  "servings": "number",
  "cuisine": "string",
  "category": "string",
  "imageUrl": "string",
  "nutrition": {
    "calories": "number",
    "protein": "number",
    "carbs": "number",
    "fat": "number"
  },
  "createdAt": "date",
  "updatedAt": "date"
}
```

#### Ingredient Search Request

```json
{
  "ingredients": ["string"]
}
```

#### Ingredient Search Response

```json
{
  "recipes": [
    {
      "recipe": "Recipe Object",
      "matchPercentage": "number",
      "matchedIngredients": ["string"],
      "missingIngredients": ["string"]
    }
  ]
}
```

## Data Models

### Recipe Schema (Mongoose)

```javascript
{
  name: {
    type: String,
    required: true,
    trim: true,
    maxLength: 200
  },
  description: {
    type: String,
    maxLength: 1000
  },
  ingredients: [{
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      required: true
    }
  }],
  instructions: [{
    type: String,
    required: true
  }],
  prepTime: {
    type: Number,
    required: true
  },
  cookTime: {
    type: Number,
    required: true
  },
  servings: {
    type: Number,
    required: true,
    min: 1
  },
  cuisine: {
    type: String,
    enum: ['Italian', 'Chinese', 'Mexican', 'Indian', 'American', 'French', 'Japanese', 'Thai', 'Other']
  },
  category: {
    type: String,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer']
  },
  imageUrl: {
    type: String
  },
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number
  },
  timestamps: true
}
```

### Favorite Schema (Mongoose)

```javascript
{
  userId: {
    type: String,
    required: true,
    index: true
  },
  recipeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recipe',
    required: true
  },
  timestamps: true
}
```

### Indexes

- Recipe: Index on `name` (text search), `cuisine`, `category`
- Favorite: Compound index on `userId` and `recipeId` (unique)

## Error Handling

### Frontend Error Handling

1. **Network Errors**
   - Display user-friendly error messages
   - Provide retry mechanism
   - Show loading states during requests

2. **Validation Errors**
   - Display field-specific error messages
   - Highlight invalid fields
   - Prevent form submission until valid

3. **404 Errors**
   - Redirect to 404 page for invalid routes
   - Show "Recipe not found" message

### Backend Error Handling

1. **Validation Errors (400)**
   - Return structured error response with field details
   - Use express-validator for input validation

2. **Not Found Errors (404)**
   - Return appropriate message when resource doesn't exist

3. **Server Errors (500)**
   - Log error details for debugging
   - Return generic error message to client
   - Don't expose internal error details

4. **Database Errors**
   - Handle connection failures gracefully
   - Implement retry logic for transient failures
   - Log errors for monitoring

### Error Response Format

```json
{
  "success": false,
  "error": {
    "message": "string",
    "code": "string",
    "details": {}
  }
}
```

## Testing Strategy

### Frontend Testing

1. **Component Testing**
   - Test individual components with React Testing Library
   - Mock API calls
   - Test user interactions and state changes
   - Focus on RecipeForm, RecipeCard, SearchBar

2. **Integration Testing**
   - Test page components with routing
   - Test API integration with mock server
   - Test state management flow

3. **E2E Testing (Optional)**
   - Test critical user flows
   - Recipe creation and editing flow
   - Search and favorites flow

### Backend Testing

1. **Unit Testing**
   - Test service layer functions
   - Test utility functions
   - Mock database calls

2. **Integration Testing**
   - Test API endpoints with test database
   - Test request validation
   - Test error handling
   - Test database operations

3. **API Testing**
   - Test all endpoints with various inputs
   - Test authentication/authorization (if added)
   - Test edge cases and error scenarios

### Testing Tools

- Frontend: Jest, React Testing Library
- Backend: Jest, Supertest
- Test Database: MongoDB Memory Server

## Design Decisions and Rationales

### 1. Context API vs Redux
**Decision:** Use Context API for state management
**Rationale:** The application has moderate state complexity. Context API is sufficient for managing favorites and recipe data without the overhead of Redux. This keeps the bundle size smaller and reduces boilerplate code.

### 2. REST API vs GraphQL
**Decision:** Use REST API
**Rationale:** REST is simpler to implement and sufficient for the application's needs. The data structure is straightforward, and we don't need the flexibility of GraphQL's query language.

### 3. Mongoose vs Native MongoDB Driver
**Decision:** Use Mongoose ODM
**Rationale:** Mongoose provides schema validation, middleware hooks, and a cleaner API. This reduces boilerplate code and provides better data consistency.

### 4. Client-Side vs Server-Side Rendering
**Decision:** Client-Side Rendering (SPA)
**Rationale:** The application is interactive and doesn't require SEO optimization for every recipe page. CSR provides better user experience with faster navigation after initial load.

### 5. Ingredient Matching Algorithm
**Decision:** Simple percentage-based matching
**Rationale:** Calculate match percentage as (matched ingredients / total required ingredients) * 100. This is straightforward to implement and provides good user experience. More complex algorithms can be added later if needed.

### 6. Image Storage
**Decision:** Store image URLs (external hosting)
**Rationale:** For MVP, users can provide image URLs. This avoids complexity of file uploads and storage. Future enhancement can add image upload with cloud storage (AWS S3, Cloudinary).

### 7. Authentication
**Decision:** Deferred to future phase
**Rationale:** For MVP, we'll use a simple userId system. Full authentication with JWT can be added in a later phase without major refactoring.

### 8. Pagination Strategy
**Decision:** Offset-based pagination
**Rationale:** Simple to implement with skip/limit. Sufficient for the expected data volume. Can migrate to cursor-based pagination if performance becomes an issue.
