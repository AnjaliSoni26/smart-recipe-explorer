# 🍽️ Smart Recipe Explorer

A modern, AI-powered recipe discovery and management application built with React and Express.js. Discover creative recipes, plan meals, and explore culinary possibilities with the help of advanced AI technology.

![Smart Recipe Explorer](https://img.shields.io/badge/React-19.2.1-blue) ![Express](https://img.shields.io/badge/Express-4.18.2-green) ![MongoDB](https://img.shields.io/badge/MongoDB-8.0.3-green) ![Google AI](https://img.shields.io/badge/Google%20AI-Gemini-orange)

## ✨ Features

### 🏠 Home Page
- **Recipe Discovery**: Browse through a curated collection of recipes
- **Advanced Filtering**: Filter recipes by cuisine, dietary preferences, difficulty, and preparation time
- **Recipe Details**: View detailed recipe information including ingredients, instructions, and cooking tips
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### 🤖 AI-Powered Assistant
- **Smart Recipe Suggestions**: Get AI-generated recipe ideas based on available ingredients
- **Meal Planning**: Create personalized meal schedules with AI assistance
- **Recipe Explanations**: Get detailed explanations of cooking instructions
- **Fallback System**: Graceful degradation when AI services are unavailable

### 🎨 Modern UI/UX
- **Recipe-Themed Design**: Warm color palette with oranges, reds, and yellows
- **Smooth Animations**: Floating animations and hover effects
- **Professional Imagery**: Chef and AI robot illustrations
- **Intuitive Navigation**: Clean, modern interface with easy navigation

## 🛠️ Tech Stack

### Frontend
- **React 19.2.1** - Modern React with hooks and concurrent features
- **React Router DOM 6.8.0** - Client-side routing
- **Axios 1.6.2** - HTTP client for API calls
- **CSS3** - Custom styling with CSS variables and animations
- **Responsive Design** - Mobile-first approach

### Backend
- **Express.js 4.18.2** - RESTful API server
- **MongoDB 8.0.3** - NoSQL database with Mongoose ODM
- **Google Generative AI** - AI-powered recipe suggestions and explanations
- **CORS** - Cross-origin resource sharing
- **Environment Configuration** - Secure API key management

### Development Tools
- **Nodemon** - Auto-restart during development
- **Jest** - Testing framework
- **Supertest** - API testing utilities
- **ESLint** - Code linting

## 📁 Project Structure

```
smart-recipe-explorer/
├── backend/
│   ├── package.json
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── aiController.js      # AI-related endpoints
│   │   │   └── recipeController.js  # Recipe CRUD operations
│   │   ├── middleware/
│   │   │   ├── errorHandler.js      # Global error handling
│   │   │   └── validation.js        # Input validation
│   │   ├── models/
│   │   │   └── Recipe.js            # Recipe data model
│   │   ├── routes/
│   │   │   ├── aiRoutes.js          # AI API routes
│   │   │   └── recipeRoutes.js      # Recipe API routes
│   │   ├── utils/
│   │   │   ├── aiService.js         # Google AI integration
│   │   │   └── searchHelper.js      # Search utilities
│   │   └── server.js                # Main server file
│   ├── scripts/
│   │   └── seed.js                  # Database seeding
│   └── tests/
│       └── recipeController.test.js # API tests
├── frontend/
│   ├── package.json
│   ├── public/
│   │   ├── index.html
│   │   ├── ai-robot.webp           # AI page illustration
│   │   ├── —Pngtree—chef vector_7420994.png  # Home page illustration
│   │   └── ...
│   └── src/
│       ├── components/
│       │   ├── AIAssistant.jsx      # AI chat interface
│       │   ├── RecipeDetail.jsx     # Recipe modal/details
│       │   ├── RecipeFilter.jsx     # Filter controls
│       │   └── RecipeList.jsx       # Recipe grid display
│       ├── pages/
│       │   ├── AIPage.css          # AI page styling
│       │   └── AIPage.jsx          # Dedicated AI page
│       ├── App.css                 # Global styles
│       ├── App.js                  # Main app component
│       └── index.js                # App entry point
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/smart-recipe-explorer.git
   cd smart-recipe-explorer
   ```

2. **Set up the Backend**

   ```bash
   # Navigate to backend directory
   cd backend

   # Install dependencies
   npm install

   # Create environment file
   cp .env.example .env
   ```

   Edit the `.env` file with your configuration:
   ```env
   PORT=5001
   MONGODB_URI=mongodb://localhost:27017/recipes
   GENAI_API_KEY=your_google_ai_api_key_here
   NODE_ENV=development
   ```

3. **Set up the Frontend**

   ```bash
   # Navigate to frontend directory
   cd ../frontend

   # Install dependencies
   npm install
   ```

4. **Start MongoDB**

   Make sure MongoDB is running on your system:
   ```bash
   # On Windows (if installed as service)
   net start MongoDB

   # Or run manually
   mongod
   ```

### Running the Application

1. **Start the Backend Server**

   ```bash
   cd backend
   npm run dev  # For development with auto-reload
   # or
   npm start    # For production
   ```

   The backend will start on `http://localhost:5001`

2. **Start the Frontend**

   ```bash
   cd frontend
   npm start
   ```

   The frontend will start on `http://localhost:3000` (or next available port)

3. **Seed the Database (Optional)**

   ```bash
   cd backend
   npm run seed
   ```

   This will populate your database with sample recipes.

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/recipes

# Google AI (Gemini)
GENAI_API_KEY=your_google_generative_ai_api_key

# Optional: Database Authentication
# MONGODB_USER=your_db_username
# MONGODB_PASS=your_db_password
```

### Google AI Setup

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add the key to your `.env` file as `GENAI_API_KEY`

## 📡 API Endpoints

### Interactive API Documentation
Visit `http://localhost:5001/api-docs` when the backend is running to access the interactive Swagger UI documentation. You can test all endpoints directly from your browser!

### Recipes
- `GET /api/recipes` - Get all recipes (with optional filters)
- `GET /api/recipes/search?q=searchTerm` - Search recipes by text
- `GET /api/recipes/:id` - Get recipe by ID
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe

### AI Features
- `POST /api/ai/suggest-by-ingredients` - Get recipe suggestions from ingredients
- `POST /api/ai/explain-recipe` - Get explanation of recipe instructions
- `POST /api/ai/meal-plan` - Generate personalized meal plan

### Health Check
- `GET /api/health` - Server health status

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🎨 Customization

### Color Theme
The app uses CSS custom properties for theming. Edit `frontend/src/App.css`:

```css
:root {
  --primary-orange: #ff6b35;
  --primary-red: #f7931e;
  --accent-yellow: #ffd23f;
  /* ... other colors */
}
```

### Adding New Recipes
Use the seed script or API to add recipes:

```javascript
// Example recipe object
{
  name: "Classic Spaghetti Carbonara",
  cuisine: "Italian",
  isVegetarian: false,
  prepTimeMinutes: 30,
  difficulty: "Medium",
  ingredients: ["200g spaghetti", "100g pancetta", "2 eggs", "50g parmesan"],
  instructions: "1. Cook pasta... 2. Fry pancetta... 3. Mix eggs and cheese...",
  tags: ["pasta", "italian", "quick"]
}
```

## 🚀 Deployment

### Backend Deployment
```bash
cd backend
npm run build
npm start
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Serve the build folder with any static server
```

### Docker (Optional)
```dockerfile
# Example Dockerfile for backend
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5001
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Generative AI** for powering the AI features
- **MongoDB** for the robust database solution
- **React Community** for the excellent frontend framework
- **Express.js** for the reliable backend framework

## 📞 Support

If you have any questions or issues:

1. Check the [Issues](https://github.com/your-username/smart-recipe-explorer/issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

---

**Happy Cooking! 🍳✨**

Built with ❤️ using React, Express.js, and AI technology.