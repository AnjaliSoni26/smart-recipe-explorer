const buildSearchQuery = (filters) => {
    const query = {};

    if (filters.search) {
        query.$text = { $search: filters.search };
    }

    if (filters.cuisine) {
        query.cuisine = filters.cuisine;
    }

    if (filters.vegetarian !== undefined) {
        query.isVegetarian = filters.vegetarian;
    }

    if (filters.difficulty) {
        query.difficulty = filters.difficulty;
    }

    if (filters.maxPrepTime) {
        query.prepTimeMinutes = { $lte: parseInt(filters.maxPrepTime) };
    }

    if (filters.tag) {
        query.tags = { $in: [filters.tag] };
    }

    return query;
};

module.exports = { buildSearchQuery };