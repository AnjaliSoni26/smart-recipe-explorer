import React, { useState } from 'react';
import axios from 'axios';
import './RecipeDetail.css';

const RecipeDetail = ({ recipe, onClose }) => {
    const [instructions, setInstructions] = useState(recipe.instructions);
    const [activeTab, setActiveTab] = useState('original');
    const [loading, setLoading] = useState(false);

    const simplifyInstructions = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5001/api/ai/explain-recipe', {
                instructions: recipe.instructions
            });
            setInstructions(response.data.simplified);
            setActiveTab('simplified');
        } catch (error) {
            alert('Failed to simplify instructions');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>×</button>
                <h2>{recipe.name}</h2>

                <div className="recipe-info">
                    <div className="info-item">
                        <strong>Cuisine</strong>
                        <p>{recipe.cuisine}</p>
                    </div>
                    <div className="info-item">
                        <strong>Difficulty</strong>
                        <p>{recipe.difficulty}</p>
                    </div>
                    <div className="info-item">
                        <strong>Prep Time</strong>
                        <p>{recipe.prepTimeMinutes} minutes</p>
                    </div>
                    <div className="info-item">
                        <strong>Vegetarian</strong>
                        <p>{recipe.isVegetarian ? '✓ Yes' : '✗ No'}</p>
                    </div>
                </div>

                <h3>Ingredients</h3>
                <ul>
                    {recipe.ingredients.map((ing, index) => (
                        <li key={index}>{ing}</li>
                    ))}
                </ul>

                <h3>Instructions</h3>
                <div className="tabs">
                    <button
                        className={activeTab === 'original' ? 'active' : ''}
                        onClick={() => {
                            setInstructions(recipe.instructions);
                            setActiveTab('original');
                        }}
                    >
                        Original
                    </button>
                    <button
                        className={activeTab === 'simplified' ? 'active' : ''}
                        onClick={simplifyInstructions}
                        disabled={loading}
                    >
                        {loading ? 'Simplifying...' : 'AI Simplified'}
                    </button>
                </div>
                <p>{instructions}</p>

                {recipe.tags && recipe.tags.length > 0 && (
                    <>
                        <h3>Tags</h3>
                        <div className="tags-section">
                            {recipe.tags.map((tag, idx) => (
                                <span key={idx} className="recipe-tag">{tag}</span>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default RecipeDetail;