import React from 'react';
import './RecipeList.css';

const RecipeList = ({ recipes, loading, error, onRecipeClick }) => {
    if (loading) return (
        <div className="loading">
            <p>Loading delicious recipes...</p>
        </div>
    );

    if (error) return (
        <div className="error">
            <strong>Oops!</strong> {error}
        </div>
    );

    if (!recipes || recipes.length === 0) return (
        <div className="empty-state">
            <h3>No recipes found</h3>
            <p>Try adjusting your filters to find more recipes</p>
        </div>
    );

    return (
        <div className="recipe-list">
            {recipes.map(recipe => (
                <div key={recipe._id} className="recipe-card" onClick={() => onRecipeClick(recipe)}>
                    <div className="recipe-card-content">
                        <h3>{recipe.name}</h3>
                        <div className="recipe-meta">
                            <span className="recipe-meta-item">{recipe.cuisine}</span>
                            <span className="recipe-meta-item">{recipe.difficulty}</span>
                            <span className="recipe-meta-item">{recipe.prepTimeMinutes}m</span>
                        </div>
                        <div className="recipe-tags">
                            {recipe.tags.map((tag, idx) => (
                                <span key={idx} className="recipe-tag">{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default RecipeList;