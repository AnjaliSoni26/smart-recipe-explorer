const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    cuisine: {
        type: String,
        required: true,
        trim: true
    },
    isVegetarian: {
        type: Boolean,
        default: false
    },
    prepTimeMinutes: {
        type: Number,
        required: true,
        min: 1
    },
    ingredients: [{
        type: String,
        required: true
    }],
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        required: true
    },
    instructions: {
        type: String,
        required: true
    },
    tags: [{
        type: String,
        trim: true
    }]
}, {
    timestamps: true
});

// Add text indexes for search
recipeSchema.index({ name: 'text', ingredients: 'text', tags: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);