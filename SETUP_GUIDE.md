# Recipe Generator - Quick Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Installation Steps

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Backend Environment
The `.env` file is already created with default values:
```
MONGODB_URI=mongodb://localhost:27017/recipe-generator
PORT=5000
```

**Important:** If you're using MongoDB Atlas or a different MongoDB instance, update the `MONGODB_URI` in `backend/.env`

### 3. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
- **Local MongoDB:** Start the MongoDB service
- **MongoDB Atlas:** Ensure your connection string is correct in `backend/.env`

### 5. Start the Backend Server
```bash
cd backend
npm run dev
```
The API will be available at `http://localhost:5000`

### 6. Start the Frontend Application
Open a new terminal:
```bash
cd frontend
npm start
```
The application will open at `http://localhost:3000`

## Testing

### Run Backend Tests
```bash
cd backend
npm test
```

### Run Frontend Tests
```bash
cd frontend
npm test
```

## Features Implemented

✅ Browse and search recipes
✅ Filter by cuisine and category
✅ Create new recipes with ingredients and instructions
✅ Edit existing recipes
✅ Delete recipes with confirmation
✅ Add/remove recipes from favorites
✅ Search recipes by available ingredients
✅ Responsive design for mobile, tablet, and desktop
✅ Error handling and loading states
✅ Pagination for recipe lists
✅ Full CRUD operations with MongoDB
✅ RESTful API with Express.js
✅ React Context API for state management
✅ Comprehensive test coverage

## API Endpoints

### Recipes
- `GET /api/recipes` - Get all recipes (paginated)
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/search` - Search recipes
- `POST /api/recipes/by-ingredients` - Find recipes by ingredients

### Favorites
- `GET /api/favorites?userId=<userId>` - Get user favorites
- `POST /api/favorites/:recipeId` - Add to favorites
- `DELETE /api/favorites/:recipeId` - Remove from favorites

## Project Structure

```
recipe-generator/
├── backend/
│   ├── models/           # Mongoose schemas
│   ├── controllers/      # Route controllers
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── __tests__/        # Backend tests
│   └── server.js         # Entry point
├── frontend/
│   ├── public/           # Static files
│   └── src/
│       ├── components/   # Reusable components
│       ├── pages/        # Page components
│       ├── context/      # Context providers
│       ├── services/     # API services
│       └── App.js        # Main app component
└── README.md
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the connection string in `backend/.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: React will prompt to use a different port

### CORS Issues
- The backend is configured to accept requests from all origins
- If issues persist, check the CORS configuration in `backend/server.js`

## Next Steps

1. **Add Authentication:** Implement JWT-based authentication for user accounts
2. **Image Upload:** Add image upload functionality with cloud storage (AWS S3, Cloudinary)
3. **Recipe Ratings:** Allow users to rate and review recipes
4. **Social Features:** Share recipes, follow users, comment on recipes
5. **Advanced Search:** Add more filters and sorting options
6. **Recipe Collections:** Create and manage recipe collections/cookbooks

## Support

For issues or questions, please refer to the main README.md file or check the requirements and design documents in `.kiro/specs/recipe-generator/`
