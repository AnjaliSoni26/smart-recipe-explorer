const mongoose = require('mongoose');
const Recipe = require('../src/models/Recipe');

describe('Recipe Controller', () => {
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/test');
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    beforeEach(async () => {
        await Recipe.deleteMany();
    });

    it('should create a recipe', async () => {
        const recipe = new Recipe({
            name: 'Test Recipe',
            cuisine: 'Test',
            prepTimeMinutes: 10,
            ingredients: ['ing1'],
            difficulty: 'Easy',
            instructions: 'Test instructions'
        });
        const savedRecipe = await recipe.save();
        expect(savedRecipe.name).toBe('Test Recipe');
    });

    it('should find recipes', async () => {
        await Recipe.insertMany([
            { name: 'Recipe 1', cuisine: 'Italian', prepTimeMinutes: 20, ingredients: ['pasta'], difficulty: 'Easy', instructions: 'Cook' },
            { name: 'Recipe 2', cuisine: 'Chinese', prepTimeMinutes: 15, ingredients: ['rice'], difficulty: 'Medium', instructions: 'Stir' }
        ]);
        const recipes = await Recipe.find();
        expect(recipes.length).toBe(2);
    });

    // Add more tests as needed
});