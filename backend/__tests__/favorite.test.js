const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../server');
const Recipe = require('../models/Recipe');
const Favorite = require('../models/Favorite');

let mongoServer;

beforeAll(async () => {
  // Close existing connection if any
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  // Create in-memory MongoDB instance
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  
  await mongoose.connect(mongoUri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  // Clear all collections after each test
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany();
  }
});

describe('Favorite API Endpoints', () => {
  const sampleRecipe = {
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta dish',
    ingredients: [
      { name: 'Spaghetti', quantity: 400, unit: 'g' },
      { name: 'Eggs', quantity: 4, unit: 'pieces' }
    ],
    instructions: ['Boil pasta', 'Mix eggs', 'Combine'],
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    cuisine: 'Italian',
    category: 'Dinner'
  };

  const userId = 'test-user-123';
  let recipeId;

  beforeEach(async () => {
    // Create a sample recipe
    const recipe = await Recipe.create(sampleRecipe);
    recipeId = recipe._id.toString();
  });

  describe('POST /api/favorites/:recipeId', () => {
    it('should add a recipe to favorites', async () => {
      const response = await request(app)
        .post(`/api/favorites/${recipeId}`)
        .send({ userId })
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Recipe added to favorites');
      expect(response.body.data.userId).toBe(userId);
      expect(response.body.data.recipeId).toBe(recipeId);
    });

    it('should return existing favorite if already favorited', async () => {
      // Add favorite first time
      await request(app)
        .post(`/api/favorites/${recipeId}`)
        .send({ userId })
        .expect(201);

      // Try to add again
      const response = await request(app)
        .post(`/api/favorites/${recipeId}`)
        .send({ userId })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Recipe already in favorites');
    });

    it('should return 400 for missing userId', async () => {
      const response = await request(app)
        .post(`/api/favorites/${recipeId}`)
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('MISSING_USER_ID');
    });

    it('should return 404 for non-existent recipe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .post(`/api/favorites/${fakeId}`)
        .send({ userId })
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('NOT_FOUND');
    });

    it('should return 400 for invalid recipe ID format', async () => {
      const response = await request(app)
        .post('/api/favorites/invalid-id')
        .send({ userId })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_ID');
    });
  });

  describe('GET /api/favorites', () => {
    beforeEach(async () => {
      // Create multiple recipes and add to favorites
      const recipe2 = await Recipe.create({
        ...sampleRecipe,
        name: 'Pizza Margherita'
      });
      
      await Favorite.create([
        { userId, recipeId },
        { userId, recipeId: recipe2._id }
      ]);
    });

    it('should get all favorites for a user', async () => {
      const response = await request(app)
        .get(`/api/favorites?userId=${userId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.data[0].name).toBeDefined();
    });

    it('should return empty array for user with no favorites', async () => {
      const response = await request(app)
        .get('/api/favorites?userId=different-user')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(0);
    });

    it('should return 400 for missing userId', async () => {
      const response = await request(app)
        .get('/api/favorites')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('MISSING_USER_ID');
    });

    it('should filter out favorites with deleted recipes', async () => {
      // Delete one recipe
      await Recipe.findByIdAndDelete(recipeId);

      const response = await request(app)
        .get(`/api/favorites?userId=${userId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
    });
  });

  describe('DELETE /api/favorites/:recipeId', () => {
    beforeEach(async () => {
      // Add recipe to favorites
      await Favorite.create({ userId, recipeId });
    });

    it('should remove a recipe from favorites', async () => {
      const response = await request(app)
        .delete(`/api/favorites/${recipeId}`)
        .send({ userId })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Recipe removed from favorites');

      // Verify favorite is deleted
      const favorite = await Favorite.findOne({ userId, recipeId });
      expect(favorite).toBeNull();
    });

    it('should return success even if favorite does not exist', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .delete(`/api/favorites/${fakeId}`)
        .send({ userId })
        .expect(200);

      expect(response.body.success).toBe(true);
    });

    it('should return 400 for missing userId', async () => {
      const response = await request(app)
        .delete(`/api/favorites/${recipeId}`)
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('MISSING_USER_ID');
    });

    it('should return 400 for invalid recipe ID format', async () => {
      const response = await request(app)
        .delete('/api/favorites/invalid-id')
        .send({ userId })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_ID');
    });
  });

  describe('Duplicate favorite handling', () => {
    it('should not create duplicate favorites', async () => {
      // Add favorite
      await request(app)
        .post(`/api/favorites/${recipeId}`)
        .send({ userId })
        .expect(201);

      // Try to add again
      await request(app)
        .post(`/api/favorites/${recipeId}`)
        .send({ userId })
        .expect(200);

      // Check that only one favorite exists
      const favorites = await Favorite.find({ userId, recipeId });
      expect(favorites).toHaveLength(1);
    });
  });
});
