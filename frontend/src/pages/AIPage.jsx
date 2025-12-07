import React from 'react';
import { Link } from 'react-router-dom';
import AIAssistant from '../components/AIAssistant';
import './AIPage.css';

const AIPage = () => {
    return (
        <div className="ai-page">
            <nav className="ai-nav">
                <div className="nav-container">
                    <Link to="/" className="nav-logo">
                        🍽️ Recipe Explorer
                    </Link>
                    <div className="nav-links">
                        <Link to="/" className="nav-link">← Back to Recipes</Link>
                    </div>
                </div>
            </nav>
            <div className="ai-hero">
                <div className="ai-hero-content">
                    <h1>🤖 AI-Powered Recipe Assistant</h1>
                    <p>
                        Discover creative recipes from your ingredients and plan personalized meal schedules
                        with the help of advanced AI technology.
                    </p>
                    <div className="ai-features">
                        <div className="feature">
                            <span className="feature-icon">🍳</span>
                            <span>Smart Recipe Suggestions</span>
                        </div>
                        <div className="feature">
                            <span className="feature-icon">📅</span>
                            <span>Personalized Meal Plans</span>
                        </div>
                        <div className="feature">
                            <span className="feature-icon">⚡</span>
                            <span>Instant AI Responses</span>
                        </div>
                    </div>
                </div>
                <div className="ai-hero-image">
                    <img src="/ai-robot.webp" alt="AI Robot Assistant" className="ai-robot-image" />
                </div>
            </div>
            <div className="ai-container">
                <AIAssistant />
            </div>
        </div>
    );
};

export default AIPage;