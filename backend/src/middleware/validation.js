// Simple validation middleware for recipes
const validateRecipe = (req, res, next) => {
    const { name, cuisine, prepTimeMinutes, ingredients, difficulty, instructions } = req.body;
    const errors = [];

    if (!name || typeof name !== 'string') errors.push('Name is required and must be a string');
    if (!cuisine || typeof cuisine !== 'string') errors.push('Cuisine is required and must be a string');
    if (!prepTimeMinutes || typeof prepTimeMinutes !== 'number' || prepTimeMinutes < 1) errors.push('Prep time must be a positive number');
    if (!Array.isArray(ingredients) || ingredients.length === 0) errors.push('Ingredients must be a non-empty array');
    if (!['Easy', 'Medium', 'Hard'].includes(difficulty)) errors.push('Difficulty must be Easy, Medium, or Hard');
    if (!instructions || typeof instructions !== 'string') errors.push('Instructions are required and must be a string');

    if (errors.length > 0) {
        return res.status(400).json({ message: errors.join(', ') });
    }

    next();
};

module.exports = { validateRecipe };