require('dotenv').config();
const mongoose = require('mongoose');
const Recipe = require('../src/models/Recipe');
const connectDB = require('../src/config/database');

const recipes = [
    {
        name: "Butter Chicken",
        cuisine: "Indian",
        isVegetarian: false,
        prepTimeMinutes: 45,
        ingredients: ["Chicken", "Butter", "Cream", "Tomatoes", "Spices"],
        difficulty: "Medium",
        instructions: "Marinate chicken, cook with spices, add cream.",
        tags: ["Spicy", "Creamy"]
    },
    {
        name: "Margherita Pizza",
        cuisine: "Italian",
        isVegetarian: true,
        prepTimeMinutes: 30,
        ingredients: ["Dough", "Tomato Sauce", "Mozzarella", "Basil"],
        difficulty: "Easy",
        instructions: "Roll dough, add sauce, cheese, bake.",
        tags: ["Cheesy", "Classic"]
    },
    {
        name: "Kung Pao Chicken",
        cuisine: "Chinese",
        isVegetarian: false,
        prepTimeMinutes: 25,
        ingredients: ["Chicken", "Peanuts", "Chili", "Vegetables"],
        difficulty: "Medium",
        instructions: "Stir fry chicken with vegetables and peanuts.",
        tags: ["Spicy", "Nutty"]
    },
    {
        name: "Pad Thai",
        cuisine: "Thai",
        isVegetarian: false,
        prepTimeMinutes: 20,
        ingredients: ["Rice Noodles", "Shrimp", "Tofu", "Peanuts", "Lime"],
        difficulty: "Medium",
        instructions: "Cook noodles, add protein and sauce.",
        tags: ["Sweet", "Sour"]
    },
    {
        name: "Greek Salad",
        cuisine: "Mediterranean",
        isVegetarian: true,
        prepTimeMinutes: 15,
        ingredients: ["Tomatoes", "Cucumber", "Feta", "Olives", "Olive Oil"],
        difficulty: "Easy",
        instructions: "Chop vegetables, mix with feta and dressing.",
        tags: ["Fresh", "Healthy"]
    },
    {
        name: "Beef Tacos",
        cuisine: "Mexican",
        isVegetarian: false,
        prepTimeMinutes: 30,
        ingredients: ["Ground Beef", "Tortillas", "Cheese", "Lettuce", "Tomatoes"],
        difficulty: "Easy",
        instructions: "Cook beef, assemble in tortillas.",
        tags: ["Spicy", "Quick"]
    },
    {
        name: "Vegetable Stir Fry",
        cuisine: "Chinese",
        isVegetarian: true,
        prepTimeMinutes: 20,
        ingredients: ["Broccoli", "Carrots", "Bell Peppers", "Soy Sauce", "Ginger"],
        difficulty: "Easy",
        instructions: "Stir fry vegetables with sauce.",
        tags: ["Healthy", "Quick"]
    },
    {
        name: "Chicken Curry",
        cuisine: "Indian",
        isVegetarian: false,
        prepTimeMinutes: 40,
        ingredients: ["Chicken", "Curry Powder", "Coconut Milk", "Onions", "Garlic"],
        difficulty: "Medium",
        instructions: "Cook onions, add spices and chicken, simmer.",
        tags: ["Spicy", "Aromatic"]
    },
    {
        name: "Pasta Carbonara",
        cuisine: "Italian",
        isVegetarian: false,
        prepTimeMinutes: 25,
        ingredients: ["Pasta", "Eggs", "Pancetta", "Parmesan", "Black Pepper"],
        difficulty: "Medium",
        instructions: "Cook pasta, mix with egg sauce.",
        tags: ["Creamy", "Savory"]
    },
    {
        name: "Falafel Wrap",
        cuisine: "Middle Eastern",
        isVegetarian: true,
        prepTimeMinutes: 35,
        ingredients: ["Chickpeas", "Tahini", "Pita", "Vegetables", "Spices"],
        difficulty: "Medium",
        instructions: "Make falafel, wrap in pita with sauce.",
        tags: ["Healthy", "Middle Eastern"]
    }
];

const seedDB = async () => {
    try {
        await connectDB();
        await Recipe.deleteMany();
        await Recipe.insertMany(recipes);
        console.log('Database seeded successfully');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDB();