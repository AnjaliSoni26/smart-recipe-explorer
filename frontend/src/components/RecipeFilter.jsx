import React, { useState } from 'react';
import './RecipeFilter.css';

const RecipeFilter = ({ onFilterChange }) => {
    const [search, setSearch] = useState('');
    const [cuisine, setCuisine] = useState('');
    const [vegetarian, setVegetarian] = useState(false);
    const [difficulty, setDifficulty] = useState('');
    const [maxPrepTime, setMaxPrepTime] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onFilterChange({
            search,
            cuisine,
            vegetarian,
            difficulty,
            maxPrepTime
        });
    };

    const resetFilters = () => {
        setSearch('');
        setCuisine('');
        setVegetarian(false);
        setDifficulty('');
        setMaxPrepTime('');
        onFilterChange({});
    };

    return (
        <div className="recipe-filter">
            <h3>Filters</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Search recipes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="cuisine">Cuisine</label>
                    <select id="cuisine" value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                        <option value="">All Cuisines</option>
                        <option value="Indian">Indian</option>
                        <option value="Italian">Italian</option>
                        <option value="Chinese">Chinese</option>
                        <option value="Thai">Thai</option>
                        <option value="Mediterranean">Mediterranean</option>
                        <option value="Mexican">Mexican</option>
                        <option value="Middle Eastern">Middle Eastern</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="difficulty">Difficulty</label>
                    <select id="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                        <option value="">All Levels</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="maxPrepTime">Max Prep Time (minutes)</label>
                    <input
                        id="maxPrepTime"
                        type="number"
                        min="0"
                        max="300"
                        placeholder="e.g., 30"
                        value={maxPrepTime}
                        onChange={(e) => setMaxPrepTime(e.target.value)}
                    />
                </div>

                <div className="form-group checkbox-group">
                    <input
                        id="vegetarian"
                        type="checkbox"
                        checked={vegetarian}
                        onChange={(e) => setVegetarian(e.target.checked)}
                    />
                    <label htmlFor="vegetarian">Vegetarian Only</label>
                </div>

                <div className="filter-buttons">
                    <button type="submit" className="submit">Search</button>
                    <button type="button" className="reset" onClick={resetFilters}>Reset</button>
                </div>
            </form>
        </div>
    );
};

export default RecipeFilter;