const { suggestRecipeByIngredients, explainRecipe, generateMealPlan } = require('../utils/aiService');

const suggestByIngredients = async (req, res) => {
    try {
        const { ingredients } = req.body;
        const suggestions = await suggestRecipeByIngredients(ingredients);
        res.json(suggestions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const explainRecipeController = async (req, res) => {
    try {
        const { instructions } = req.body;
        const explanation = await explainRecipe(instructions);
        res.json(explanation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const generateMealPlanController = async (req, res) => {
    try {
        const { preferences } = req.body;
        const mealPlan = await generateMealPlan(preferences);
        res.json(mealPlan);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    suggestByIngredients,
    explainRecipeController,
    generateMealPlanController
};