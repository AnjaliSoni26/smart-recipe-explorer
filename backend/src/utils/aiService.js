require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GENAI_API_KEY);

const suggestRecipeByIngredients = async (ingredients) => {
    try {
        if (!process.env.GENAI_API_KEY) {
            throw new Error('GENAI_API_KEY not configured');
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
        const prompt = `You are a helpful recipe assistant. Based on these ingredients: ${ingredients.join(', ')}, suggest 3-4 recipes with a brief reason why they would work well. 

Return ONLY a JSON array like this: [{"name": "recipe name", "reason": "why it works"}]

No other text, just the JSON.`;

        const result = await model.generateContent(prompt);
        const text = result.response.text().trim();

        // Parse JSON from response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            const suggestions = JSON.parse(jsonMatch[0]);
            return { suggestions };
        }

        console.log('Could not parse AI response:', text);
        return { suggestions: [] };
    } catch (error) {
        console.error('AI Service Error (suggestRecipeByIngredients):', error.message);
        // Fallback to mock data if API fails
        return {
            suggestions: [
                { name: 'Stir Fry', reason: 'Great way to use multiple ingredients' },
                { name: 'Curry', reason: 'Combines ingredients beautifully' },
                { name: 'Soup', reason: 'Versatile and easy' }
            ]
        };
    }
};

const explainRecipe = async (instructions) => {
    try {
        if (!process.env.GENAI_API_KEY) {
            throw new Error('GENAI_API_KEY not configured');
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
        const prompt = `Simplify these recipe instructions in a clear, easy-to-follow way for a beginner. Keep it concise and practical:

${instructions}

Provide ONLY the simplified instructions, no other text.`;

        const result = await model.generateContent(prompt);
        const simplified = result.response.text();

        return { simplified };
    } catch (error) {
        console.error('AI Service Error (explainRecipe):', error.message);
        // Fallback to simple simplification
        return {
            simplified: 'Simplified: ' + instructions.substring(0, 200) + (instructions.length > 200 ? '...' : '')
        };
    }
};

const generateMealPlan = async (preferences) => {
    try {
        if (!process.env.GENAI_API_KEY) {
            throw new Error('GENAI_API_KEY not configured');
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
        const prompt = `Create a healthy 7-day meal plan with breakfast, lunch, and dinner for each day based on these preferences: ${JSON.stringify(preferences)}

Return ONLY a JSON array like this: [{"day": "Monday", "meals": ["breakfast item", "lunch item", "dinner item"]}, ...]

No other text, just the JSON for 7 days.`;

        const result = await model.generateContent(prompt);
        const text = result.response.text().trim();

        // Parse JSON from response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            const plan = JSON.parse(jsonMatch[0]);
            return { plan };
        }

        console.log('Could not parse meal plan response:', text);
        return { plan: [] };
    } catch (error) {
        console.error('AI Service Error (generateMealPlan):', error.message);
        // Fallback to mock plan
        return {
            plan: [
                { day: 'Monday', meals: ['Oatmeal', 'Salad', 'Pasta'] },
                { day: 'Tuesday', meals: ['Eggs', 'Sandwich', 'Stir Fry'] },
                { day: 'Wednesday', meals: ['Smoothie', 'Rice Bowl', 'Chicken'] },
                { day: 'Thursday', meals: ['Cereal', 'Soup', 'Pizza'] },
                { day: 'Friday', meals: ['Toast', 'Tacos', 'Curry'] },
                { day: 'Saturday', meals: ['Pancakes', 'Burger', 'Fish'] },
                { day: 'Sunday', meals: ['Waffles', 'BBQ', 'Roast'] }
            ]
        };
    }
};

module.exports = {
    suggestRecipeByIngredients,
    explainRecipe,
    generateMealPlan
};