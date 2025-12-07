import React, { useState } from 'react';
import axios from 'axios';
import './AIAssistant.css';

const AIAssistant = () => {
    const [ingredients, setIngredients] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [mealPlan, setMealPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('recipes');

    // Meal plan preferences
    const [dietaryPreferences, setDietaryPreferences] = useState({
        diet: '',
        restrictions: [],
        cuisine: '',
        calories: '',
        mealsPerDay: 3
    });

    const suggestRecipes = async () => {
        if (!ingredients.trim()) {
            alert('Please enter some ingredients');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5001/api/ai/suggest-by-ingredients', {
                ingredients: ingredients.split(',').map(i => i.trim()).filter(i => i)
            });
            setSuggestions(response.data.suggestions || []);
        } catch (error) {
            alert('Failed to get suggestions');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const generateMealPlan = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5001/api/ai/meal-plan', {
                preferences: dietaryPreferences
            });
            setMealPlan(response.data.plan || []);
        } catch (error) {
            alert('Failed to generate meal plan');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleRestrictionChange = (restriction) => {
        setDietaryPreferences(prev => ({
            ...prev,
            restrictions: prev.restrictions.includes(restriction)
                ? prev.restrictions.filter(r => r !== restriction)
                : [...prev.restrictions, restriction]
        }));
    };

    return (
        <div className="ai-assistant">
            <div className="ai-tabs">
                <button
                    className={`tab-button ${activeTab === 'recipes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('recipes')}
                >
                    🍳 Recipe Assistant
                </button>
                <button
                    className={`tab-button ${activeTab === 'mealplan' ? 'active' : ''}`}
                    onClick={() => setActiveTab('mealplan')}
                >
                    📅 Meal Planner
                </button>
            </div>

            {activeTab === 'recipes' && (
                <div className="tab-content">
                    <h3>🤖 AI Recipe Assistant</h3>
                    <p className="tab-description">
                        Enter ingredients you have and get creative recipe suggestions powered by AI.
                    </p>
                    <textarea
                        placeholder="Enter ingredients separated by commas (e.g., chicken, garlic, onion, tomatoes)"
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                    />
                    <button onClick={suggestRecipes} disabled={loading} className="primary-button">
                        {loading ? '🔍 Analyzing...' : '🔍 Get Recipe Ideas'}
                    </button>

                    {suggestions.length > 0 && (
                        <div className="results-section">
                            <h4>💡 AI Recipe Suggestions</h4>
                            <div className="suggestions-grid">
                                {suggestions.map((sug, index) => (
                                    <div key={index} className="suggestion-card">
                                        <h5>{sug.name}</h5>
                                        <p>{sug.reason}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'mealplan' && (
                <div className="tab-content">
                    <h3>🍽️ Personalized Meal Planner</h3>
                    <p className="tab-description">
                        Create a customized weekly meal plan based on your dietary preferences.
                    </p>

                    <div className="preferences-section">
                        <h4>⚙️ Your Preferences</h4>

                        <div className="preference-group">
                            <label>Diet Type:</label>
                            <select
                                value={dietaryPreferences.diet}
                                onChange={(e) => setDietaryPreferences(prev => ({ ...prev, diet: e.target.value }))}
                            >
                                <option value="">Any</option>
                                <option value="vegetarian">Vegetarian</option>
                                <option value="vegan">Vegan</option>
                                <option value="keto">Keto</option>
                                <option value="paleo">Paleo</option>
                                <option value="mediterranean">Mediterranean</option>
                                <option value="low-carb">Low Carb</option>
                            </select>
                        </div>

                        <div className="preference-group">
                            <label>Allergies/Restrictions:</label>
                            <div className="checkbox-group">
                                {['nuts', 'dairy', 'gluten', 'eggs', 'soy', 'shellfish'].map(restriction => (
                                    <label key={restriction} className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={dietaryPreferences.restrictions.includes(restriction)}
                                            onChange={() => handleRestrictionChange(restriction)}
                                        />
                                        {restriction.charAt(0).toUpperCase() + restriction.slice(1)}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="preference-group">
                            <label>Preferred Cuisine:</label>
                            <select
                                value={dietaryPreferences.cuisine}
                                onChange={(e) => setDietaryPreferences(prev => ({ ...prev, cuisine: e.target.value }))}
                            >
                                <option value="">Any</option>
                                <option value="italian">Italian</option>
                                <option value="mexican">Mexican</option>
                                <option value="asian">Asian</option>
                                <option value="indian">Indian</option>
                                <option value="mediterranean">Mediterranean</option>
                                <option value="american">American</option>
                            </select>
                        </div>

                        <div className="preference-group">
                            <label>Daily Calorie Goal:</label>
                            <select
                                value={dietaryPreferences.calories}
                                onChange={(e) => setDietaryPreferences(prev => ({ ...prev, calories: e.target.value }))}
                            >
                                <option value="">No preference</option>
                                <option value="1200-1500">1200-1500 (Weight Loss)</option>
                                <option value="1500-1800">1500-1800 (Light)</option>
                                <option value="1800-2200">1800-2200 (Moderate)</option>
                                <option value="2200-2800">2200-2800 (Active)</option>
                                <option value="2800+">2800+ (Very Active)</option>
                            </select>
                        </div>
                    </div>

                    <button onClick={generateMealPlan} disabled={loading} className="primary-button">
                        {loading ? '🍽️ Creating Plan...' : '📅 Generate My Meal Plan'}
                    </button>

                    {mealPlan && mealPlan.length > 0 && (
                        <div className="results-section">
                            <h4>📋 Your Personalized Weekly Meal Plan</h4>
                            <div className="meal-plan-grid">
                                {mealPlan.map((day, index) => (
                                    <div key={index} className="meal-plan-day">
                                        <h5>{day.day || `Day ${index + 1}`}</h5>
                                        <ul>
                                            {day.meals && day.meals.map((meal, i) => (
                                                <li key={i}>
                                                    <span className="meal-type">
                                                        {i === 0 ? '🍳 Breakfast' : i === 1 ? '🥗 Lunch' : '🍽️ Dinner'}
                                                    </span>
                                                    <span className="meal-name">{meal}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AIAssistant;