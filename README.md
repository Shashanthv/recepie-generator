# Recipe Generator

A full-stack MERN application for discovering, creating, and managing recipes.

## Features

- Browse and search recipes
- Generate recipe suggestions based on available ingredients
- Create and edit your own recipes
- Save favorite recipes
- Responsive design for all devices

## Tech Stack

- **Frontend**: React 18, React Router, Axios, Context API
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Testing**: Jest, React Testing Library, Supertest

## Project Structure

```
recipe-generator/
├── backend/          # Express API server
│   ├── models/       # Mongoose schemas
│   ├── controllers/  # Route controllers
│   ├── routes/       # API routes
│   ├── middleware/   # Custom middleware
│   └── server.js     # Entry point
├── frontend/         # React application
│   ├── public/       # Static files
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── context/     # Context providers
│       ├── services/    # API services
│       └── App.js       # Main app component
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/recipe-generator
   PORT=5000
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The application will open at `http://localhost:3000`

## API Endpoints

### Recipes
- `GET /api/recipes` - Get all recipes (with pagination)
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/search` - Search recipes
- `POST /api/recipes/by-ingredients` - Find recipes by ingredients

### Favorites
- `GET /api/favorites` - Get user favorites
- `POST /api/favorites/:recipeId` - Add to favorites
- `DELETE /api/favorites/:recipeId` - Remove from favorites

## Running Tests

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## License

ISC
