import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import RecipeList from './components/RecipeList';
import RecipeFilter from './components/RecipeFilter';
import RecipeDetail from './components/RecipeDetail';
import AIPage from './pages/AIPage';
import './App.css';

function HomePage() {
  const [filters, setFilters] = useState({});
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5001/api/recipes', { params: filters });
      setRecipes(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch recipes');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchRecipes();
  }, [filters, fetchRecipes]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="nav-container">
          <Link to="/" className="logo">
            <h1>🍽️ Recipe Explorer</h1>
          </Link>
          <nav className="nav-links">
            <Link to="/" className="nav-link active">Home</Link>
            <Link to="/ai" className="nav-link">AI Assistant</Link>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h2>Discover Amazing Recipes</h2>
          <p>Explore thousands of delicious recipes from around the world. Filter by cuisine, dietary preferences, and cooking time.</p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Recipes</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Cuisines</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">AI Help</span>
            </div>
          </div>
          <Link to="/ai" className="cta-button">
            Try AI Assistant →
          </Link>
        </div>
        <div className="hero-image">
          <img
            src="/—Pngtree—chef vector_7420994.png"
            alt="Professional Chef"
            className="chef-image"
          />
        </div>
      </section>

      <div className="main-content">
        <RecipeFilter onFilterChange={handleFilterChange} />
        <RecipeList recipes={recipes} loading={loading} error={error} onRecipeClick={handleRecipeClick} />
      </div>
      {selectedRecipe && <RecipeDetail recipe={selectedRecipe} onClose={closeModal} />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ai" element={<AIPage />} />
      </Routes>
    </Router>
  );
}

export default App;
