const express = require('express');
const router = express.Router();
const {
    suggestByIngredients,
    explainRecipeController,
    generateMealPlanController
} = require('../controllers/aiController');

/**
 * @swagger
 * /api/ai/suggest-by-ingredients:
 *   post:
 *     summary: Get AI-powered recipe suggestions based on available ingredients
 *     tags: [AI Features]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ingredients
 *             properties:
 *               ingredients:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: List of available ingredients
 *                 example: ["chicken", "rice", "onions", "garlic", "carrots"]
 *     responses:
 *       200:
 *         description: Recipe suggestions generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 suggestions:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: string
 *                         description: Suggested recipe name
 *                       reason:
 *                         type: string
 *                         description: Why this recipe works with the ingredients
 *                 message:
 *                   type: string
 *                   description: Success message
 *       400:
 *         description: Invalid input - ingredients array required
 *       500:
 *         description: AI service error or server error
 */
router.post('/suggest-by-ingredients', suggestByIngredients);

/**
 * @swagger
 * /api/ai/explain-recipe:
 *   post:
 *     summary: Get AI-powered explanation of recipe instructions
 *     tags: [AI Features]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - instructions
 *             properties:
 *               instructions:
 *                 type: string
 *                 description: Recipe instructions to explain
 *                 example: "1. Preheat oven to 375°F. 2. Mix flour and sugar. 3. Add eggs and stir until combined."
 *     responses:
 *       200:
 *         description: Recipe explanation generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 explanation:
 *                   type: string
 *                   description: Detailed explanation of the recipe steps
 *                 message:
 *                   type: string
 *                   description: Success message
 *       400:
 *         description: Invalid input - instructions required
 *       500:
 *         description: AI service error or server error
 */
router.post('/explain-recipe', explainRecipeController);

/**
 * @swagger
 * /api/ai/meal-plan:
 *   post:
 *     summary: Generate a personalized meal plan
 *     tags: [AI Features]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - preferences
 *             properties:
 *               preferences:
 *                 type: object
 *                 properties:
 *                   dietaryRestrictions:
 *                     type: array
 *                     items:
 *                       type: string
 *                     description: Dietary restrictions (e.g., ["vegetarian", "gluten-free"])
 *                     example: ["vegetarian"]
 *                   cuisinePreferences:
 *                     type: array
 *                     items:
 *                       type: string
 *                     description: Preferred cuisines
 *                     example: ["Italian", "Mexican", "Asian"]
 *                   mealsPerDay:
 *                     type: integer
 *                     description: Number of meals per day
 *                     minimum: 1
 *                     maximum: 5
 *                     default: 3
 *                   days:
 *                     type: integer
 *                     description: Number of days for the meal plan
 *                     minimum: 1
 *                     maximum: 7
 *                     default: 7
 *     responses:
 *       200:
 *         description: Meal plan generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mealPlan:
 *                   type: object
 *                   description: Generated meal plan structure
 *                 message:
 *                   type: string
 *                   description: Success message
 *       400:
 *         description: Invalid input - preferences required
 *       500:
 *         description: AI service error or server error
 */
router.post('/meal-plan', generateMealPlanController);

module.exports = router;