const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../server');
const Recipe = require('../models/Recipe');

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

describe('Recipe API Endpoints', () => {
  const sampleRecipe = {
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta dish',
    ingredients: [
      { name: 'Spaghetti', quantity: 400, unit: 'g' },
      { name: 'Eggs', quantity: 4, unit: 'pieces' },
      { name: 'Parmesan', quantity: 100, unit: 'g' }
    ],
    instructions: [
      'Boil pasta',
      'Mix eggs and cheese',
      'Combine and serve'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    cuisine: 'Italian',
    category: 'Dinner'
  };

  describe('POST /api/recipes', () => {
    it('should create a new recipe with valid data', async () => {
      const response = await request(app)
        .post('/api/recipes')
        .send(sampleRecipe)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(sampleRecipe.name);
      expect(response.body.data._id).toBeDefined();
    });

    it('should return 400 for missing required fields', async () => {
      const invalidRecipe = {
        name: 'Test Recipe'
        // Missing required fields
      };

      const response = await request(app)
        .post('/api/recipes')
        .send(invalidRecipe)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should return 400 for invalid cuisine type', async () => {
      const invalidRecipe = {
        ...sampleRecipe,
        cuisine: 'InvalidCuisine'
      };

      const response = await request(app)
        .post('/api/recipes')
        .send(invalidRecipe)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/recipes', () => {
    beforeEach(async () => {
      // Create sample recipes
      await Recipe.create([
        sampleRecipe,
        { ...sampleRecipe, name: 'Pizza Margherita', cuisine: 'Italian' },
        { ...sampleRecipe, name: 'Tacos', cuisine: 'Mexican' }
      ]);
    });

    it('should get all recipes with pagination', async () => {
      const response = await request(app)
        .get('/api/recipes?page=1&limit=2')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.recipes).toHaveLength(2);
      expect(response.body.data.pagination.total).toBe(3);
      expect(response.body.data.pagination.pages).toBe(2);
    });

    it('should return empty array when no recipes exist', async () => {
      await Recipe.deleteMany({});
      
      const response = await request(app)
        .get('/api/recipes')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.recipes).toHaveLength(0);
    });
  });

  describe('GET /api/recipes/:id', () => {
    let recipeId;

    beforeEach(async () => {
      const recipe = await Recipe.create(sampleRecipe);
      recipeId = recipe._id.toString();
    });

    it('should get a recipe by valid ID', async () => {
      const response = await request(app)
        .get(`/api/recipes/${recipeId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(sampleRecipe.name);
    });

    it('should return 404 for non-existent recipe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .get(`/api/recipes/${fakeId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('NOT_FOUND');
    });

    it('should return 400 for invalid ID format', async () => {
      const response = await request(app)
        .get('/api/recipes/invalid-id')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_ID');
    });
  });

  describe('PUT /api/recipes/:id', () => {
    let recipeId;

    beforeEach(async () => {
      const recipe = await Recipe.create(sampleRecipe);
      recipeId = recipe._id.toString();
    });

    it('should update a recipe with valid data', async () => {
      const updateData = {
        name: 'Updated Carbonara',
        prepTime: 15
      };

      const response = await request(app)
        .put(`/api/recipes/${recipeId}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(updateData.name);
      expect(response.body.data.prepTime).toBe(updateData.prepTime);
    });

    it('should return 404 for non-existent recipe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .put(`/api/recipes/${fakeId}`)
        .send({ name: 'Updated' })
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('DELETE /api/recipes/:id', () => {
    let recipeId;

    beforeEach(async () => {
      const recipe = await Recipe.create(sampleRecipe);
      recipeId = recipe._id.toString();
    });

    it('should delete a recipe by ID', async () => {
      const response = await request(app)
        .delete(`/api/recipes/${recipeId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Recipe deleted successfully');

      // Verify recipe is deleted
      const deletedRecipe = await Recipe.findById(recipeId);
      expect(deletedRecipe).toBeNull();
    });

    it('should return 404 for non-existent recipe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .delete(`/api/recipes/${fakeId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/recipes/search', () => {
    beforeEach(async () => {
      await Recipe.create([
        sampleRecipe,
        { ...sampleRecipe, name: 'Pizza Margherita', cuisine: 'Italian', category: 'Dinner' },
        { ...sampleRecipe, name: 'Tacos', cuisine: 'Mexican', category: 'Lunch' }
      ]);
    });

    it('should search recipes by text query', async () => {
      const response = await request(app)
        .get('/api/recipes/search?q=Pizza')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should filter recipes by cuisine', async () => {
      const response = await request(app)
        .get('/api/recipes/search?cuisine=Mexican')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].cuisine).toBe('Mexican');
    });

    it('should filter recipes by category', async () => {
      const response = await request(app)
        .get('/api/recipes/search?category=Lunch')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data[0].category).toBe('Lunch');
    });
  });

  describe('POST /api/recipes/by-ingredients', () => {
    beforeEach(async () => {
      await Recipe.create([
        sampleRecipe,
        {
          ...sampleRecipe,
          name: 'Simple Pasta',
          ingredients: [
            { name: 'Spaghetti', quantity: 400, unit: 'g' },
            { name: 'Olive Oil', quantity: 2, unit: 'tbsp' }
          ]
        }
      ]);
    });

    it('should find recipes by ingredients', async () => {
      const response = await request(app)
        .post('/api/recipes/by-ingredients')
        .send({ ingredients: ['Spaghetti', 'Eggs'] })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.recipes.length).toBeGreaterThan(0);
      expect(response.body.data.recipes[0].matchPercentage).toBeDefined();
      expect(response.body.data.recipes[0].matchedIngredients).toBeDefined();
      expect(response.body.data.recipes[0].missingIngredients).toBeDefined();
    });

    it('should sort recipes by match percentage', async () => {
      const response = await request(app)
        .post('/api/recipes/by-ingredients')
        .send({ ingredients: ['Spaghetti', 'Olive Oil'] })
        .expect(200);

      expect(response.body.success).toBe(true);
      const recipes = response.body.data.recipes;
      
      // Verify sorting (highest match percentage first)
      for (let i = 0; i < recipes.length - 1; i++) {
        expect(recipes[i].matchPercentage).toBeGreaterThanOrEqual(recipes[i + 1].matchPercentage);
      }
    });

    it('should return 400 for missing ingredients array', async () => {
      const response = await request(app)
        .post('/api/recipes/by-ingredients')
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_INPUT');
    });

    it('should return empty array when no matches found', async () => {
      const response = await request(app)
        .post('/api/recipes/by-ingredients')
        .send({ ingredients: ['NonExistentIngredient'] })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.recipes).toHaveLength(0);
    });
  });
});
