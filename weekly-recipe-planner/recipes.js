// Recipe database for different diet types
const RECIPES = {
    mediterranean: [
        {
            name: 'Greek Yogurt with Honey & Walnuts',
            ingredients: ['greek yogurt 200g', 'honey 2tbsp', 'walnuts 30g', 'fresh berries 100g'],
            type: 'breakfast'
        },
        {
            name: 'Chickpea Shakshuka',
            ingredients: ['eggs 3', 'chickpeas 200g', 'tomatoes 400g', 'onion 1', 'garlic 3 cloves', 'paprika 1tsp', 'olive oil 2tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Mediterranean Veggie Omelette',
            ingredients: ['eggs 3', 'feta cheese 50g', 'spinach 100g', 'cherry tomatoes 100g', 'olive oil 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Grilled Sea Bass with Lemon',
            ingredients: ['sea bass 200g', 'lemon 1', 'olive oil 2tbsp', 'garlic 2 cloves', 'fresh herbs 20g', 'green beans 150g'],
            type: 'lunch'
        },
        {
            name: 'Greek Salad with Grilled Chicken',
            ingredients: ['chicken breast 150g', 'cucumber 1', 'tomatoes 200g', 'red onion 1', 'feta cheese 80g', 'kalamata olives 50g', 'olive oil 3tbsp', 'lemon 1'],
            type: 'lunch'
        },
        {
            name: 'Tabbouleh with Hummus',
            ingredients: ['bulgur wheat 100g', 'parsley 100g', 'mint 20g', 'tomatoes 200g', 'lemon 2', 'chickpeas 300g', 'tahini 3tbsp', 'olive oil 4tbsp'],
            type: 'lunch'
        },
        {
            name: 'Baked Salmon with Roasted Vegetables',
            ingredients: ['salmon fillet 200g', 'zucchini 1', 'bell peppers 2', 'cherry tomatoes 200g', 'olive oil 3tbsp', 'lemon 1', 'fresh dill 10g'],
            type: 'dinner'
        },
        {
            name: 'Stuffed Bell Peppers',
            ingredients: ['bell peppers 4', 'ground turkey 300g', 'brown rice 150g', 'tomatoes 400g', 'onion 1', 'garlic 3 cloves', 'feta cheese 100g', 'olive oil 2tbsp'],
            type: 'dinner'
        },
        {
            name: 'Lemon Herb Chicken with Quinoa',
            ingredients: ['chicken breast 200g', 'quinoa 150g', 'lemon 2', 'fresh herbs 30g', 'garlic 3 cloves', 'olive oil 3tbsp', 'arugula 100g'],
            type: 'dinner'
        }
    ],
    dash: [
        {
            name: 'Oatmeal with Banana & Almonds',
            ingredients: ['oats 80g', 'banana 1', 'almonds 30g', 'cinnamon 1tsp', 'low-fat milk 200ml'],
            type: 'breakfast'
        },
        {
            name: 'Whole Grain Toast with Avocado',
            ingredients: ['whole grain bread 2 slices', 'avocado 1', 'tomato 1', 'eggs 2', 'black pepper 1tsp'],
            type: 'breakfast'
        },
        {
            name: 'Berry Smoothie Bowl',
            ingredients: ['mixed berries 200g', 'banana 1', 'low-fat yogurt 150g', 'granola 30g', 'chia seeds 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Grilled Chicken Salad',
            ingredients: ['chicken breast 150g', 'mixed greens 150g', 'carrots 1', 'cucumber 1', 'cherry tomatoes 100g', 'balsamic vinegar 2tbsp', 'olive oil 1tbsp'],
            type: 'lunch'
        },
        {
            name: 'Lentil Soup with Vegetables',
            ingredients: ['red lentils 200g', 'carrots 2', 'celery 2 stalks', 'onion 1', 'garlic 3 cloves', 'vegetable broth 1L', 'spinach 100g', 'cumin 1tsp'],
            type: 'lunch'
        },
        {
            name: 'Turkey Wrap with Veggies',
            ingredients: ['whole wheat tortilla 1', 'turkey breast 100g', 'lettuce 50g', 'tomato 1', 'cucumber 1/2', 'hummus 3tbsp', 'bell pepper 1'],
            type: 'lunch'
        },
        {
            name: 'Baked Cod with Sweet Potato',
            ingredients: ['cod fillet 200g', 'sweet potato 1 large', 'broccoli 200g', 'lemon 1', 'garlic 2 cloves', 'olive oil 2tbsp', 'herbs 10g'],
            type: 'dinner'
        },
        {
            name: 'Quinoa Buddha Bowl',
            ingredients: ['quinoa 150g', 'chickpeas 200g', 'kale 100g', 'sweet potato 1', 'avocado 1', 'tahini 2tbsp', 'lemon 1'],
            type: 'dinner'
        },
        {
            name: 'Herb-Roasted Chicken & Vegetables',
            ingredients: ['chicken breast 200g', 'brussels sprouts 200g', 'carrots 2', 'red onion 1', 'garlic 4 cloves', 'fresh herbs 20g', 'olive oil 2tbsp'],
            type: 'dinner'
        }
    ],
    nordic: [
        {
            name: 'Rye Bread with Smoked Salmon',
            ingredients: ['rye bread 2 slices', 'smoked salmon 80g', 'cream cheese 40g', 'dill 10g', 'cucumber 1/2', 'lemon 1/2'],
            type: 'breakfast'
        },
        {
            name: 'Berry Porridge',
            ingredients: ['rolled oats 80g', 'lingonberries 100g', 'blueberries 100g', 'milk 200ml', 'honey 1tbsp', 'almonds 20g'],
            type: 'breakfast'
        },
        {
            name: 'Skyr with Berries & Seeds',
            ingredients: ['skyr 200g', 'mixed berries 150g', 'pumpkin seeds 20g', 'flax seeds 1tbsp', 'honey 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Herring Salad',
            ingredients: ['pickled herring 150g', 'beets 2', 'potatoes 2', 'red onion 1', 'sour cream 50g', 'dill 15g', 'apple 1'],
            type: 'lunch'
        },
        {
            name: 'Swedish Meatballs with Lingonberries',
            ingredients: ['ground beef 200g', 'ground pork 100g', 'breadcrumbs 50g', 'onion 1', 'egg 1', 'cream 100ml', 'lingonberries 50g', 'potatoes 3'],
            type: 'lunch'
        },
        {
            name: 'Smoked Mackerel with Root Vegetables',
            ingredients: ['smoked mackerel 200g', 'carrots 2', 'parsnips 2', 'turnips 2', 'horseradish cream 3tbsp', 'dill 10g'],
            type: 'lunch'
        },
        {
            name: 'Pan-Seared Salmon with Dill Sauce',
            ingredients: ['salmon fillet 200g', 'new potatoes 250g', 'green peas 150g', 'dill 20g', 'sour cream 100ml', 'lemon 1', 'butter 2tbsp'],
            type: 'dinner'
        },
        {
            name: 'Roasted Root Vegetable Bowl',
            ingredients: ['carrots 2', 'beets 2', 'parsnips 2', 'red cabbage 200g', 'barley 150g', 'walnuts 30g', 'goat cheese 50g', 'apple cider vinegar 2tbsp'],
            type: 'dinner'
        },
        {
            name: 'Cod with Mustard Sauce',
            ingredients: ['cod fillet 200g', 'potatoes 3', 'kale 150g', 'whole grain mustard 2tbsp', 'cream 100ml', 'dill 10g', 'lemon 1'],
            type: 'dinner'
        }
    ],
    atlantic: [
        {
            name: 'Seafood Omelette',
            ingredients: ['eggs 3', 'shrimp 100g', 'crab meat 50g', 'chives 10g', 'butter 1tbsp', 'cream 2tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Smoked Fish Toast',
            ingredients: ['whole grain bread 2 slices', 'smoked trout 100g', 'cream cheese 40g', 'capers 1tbsp', 'red onion 1/4', 'lemon 1/2'],
            type: 'breakfast'
        },
        {
            name: 'Portuguese-Style Eggs',
            ingredients: ['eggs 3', 'chorizo 50g', 'tomatoes 200g', 'bell peppers 1', 'onion 1', 'garlic 2 cloves', 'paprika 1tsp'],
            type: 'breakfast'
        },
        {
            name: 'Grilled Sardines with Salad',
            ingredients: ['sardines 300g', 'mixed greens 150g', 'cherry tomatoes 150g', 'red onion 1', 'lemon 2', 'olive oil 3tbsp', 'garlic 2 cloves'],
            type: 'lunch'
        },
        {
            name: 'Octopus with Potatoes',
            ingredients: ['octopus 300g', 'potatoes 3', 'paprika 2tsp', 'olive oil 4tbsp', 'garlic 3 cloves', 'bay leaves 2', 'parsley 15g'],
            type: 'lunch'
        },
        {
            name: 'Bacalhau Salad',
            ingredients: ['salt cod 200g', 'chickpeas 200g', 'red onion 1', 'bell peppers 2', 'boiled eggs 2', 'olive oil 4tbsp', 'parsley 20g'],
            type: 'lunch'
        },
        {
            name: 'Seafood Cataplana',
            ingredients: ['mussels 300g', 'clams 300g', 'shrimp 200g', 'tomatoes 400g', 'onion 1', 'bell peppers 2', 'white wine 100ml', 'garlic 4 cloves', 'cilantro 20g'],
            type: 'dinner'
        },
        {
            name: 'Grilled Mackerel with Vegetables',
            ingredients: ['mackerel 2 whole', 'potatoes 3', 'green beans 200g', 'cherry tomatoes 200g', 'lemon 2', 'olive oil 3tbsp', 'garlic 3 cloves'],
            type: 'dinner'
        },
        {
            name: 'Portuguese Fish Stew',
            ingredients: ['white fish 300g', 'shrimp 200g', 'tomatoes 400g', 'onion 2', 'bell peppers 2', 'potatoes 2', 'fish stock 500ml', 'cilantro 30g', 'olive oil 3tbsp'],
            type: 'dinner'
        }
    ],
    vegetarian: [
        {
            name: 'Avocado Toast with Poached Eggs',
            ingredients: ['whole grain bread 2 slices', 'avocado 1', 'eggs 2', 'cherry tomatoes 100g', 'feta cheese 30g', 'olive oil 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Greek Yogurt Parfait',
            ingredients: ['greek yogurt 200g', 'granola 50g', 'mixed berries 150g', 'honey 2tbsp', 'chia seeds 1tbsp', 'almonds 20g'],
            type: 'breakfast'
        },
        {
            name: 'Veggie Scramble',
            ingredients: ['eggs 3', 'bell peppers 1', 'mushrooms 100g', 'spinach 100g', 'cheese 50g', 'onion 1', 'butter 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Caprese Panini',
            ingredients: ['ciabatta bread 1', 'mozzarella 150g', 'tomatoes 2', 'basil 20g', 'balsamic glaze 2tbsp', 'olive oil 2tbsp'],
            type: 'lunch'
        },
        {
            name: 'Quinoa Buddha Bowl',
            ingredients: ['quinoa 150g', 'chickpeas 200g', 'roasted sweet potato 1', 'kale 100g', 'avocado 1', 'tahini 3tbsp', 'lemon 1'],
            type: 'lunch'
        },
        {
            name: 'Minestrone Soup',
            ingredients: ['white beans 200g', 'pasta 100g', 'carrots 2', 'celery 2 stalks', 'zucchini 1', 'tomatoes 400g', 'vegetable broth 1L', 'parmesan 50g'],
            type: 'lunch'
        },
        {
            name: 'Eggplant Parmesan',
            ingredients: ['eggplant 2', 'mozzarella 200g', 'parmesan 100g', 'tomato sauce 500ml', 'breadcrumbs 100g', 'eggs 2', 'basil 20g', 'olive oil 4tbsp'],
            type: 'dinner'
        },
        {
            name: 'Mushroom Risotto',
            ingredients: ['arborio rice 200g', 'mushrooms 300g', 'parmesan 100g', 'white wine 100ml', 'vegetable broth 1L', 'onion 1', 'garlic 3 cloves', 'butter 3tbsp'],
            type: 'dinner'
        },
        {
            name: 'Stuffed Portobello Mushrooms',
            ingredients: ['portobello mushrooms 4', 'quinoa 150g', 'spinach 150g', 'feta cheese 100g', 'sun-dried tomatoes 50g', 'pine nuts 30g', 'garlic 3 cloves'],
            type: 'dinner'
        }
    ],
    vegan: [
        {
            name: 'Chia Pudding with Fruit',
            ingredients: ['chia seeds 50g', 'almond milk 300ml', 'maple syrup 2tbsp', 'mixed berries 150g', 'coconut flakes 20g', 'banana 1'],
            type: 'breakfast'
        },
        {
            name: 'Tofu Scramble',
            ingredients: ['firm tofu 200g', 'bell peppers 1', 'mushrooms 100g', 'spinach 100g', 'turmeric 1tsp', 'nutritional yeast 2tbsp', 'onion 1'],
            type: 'breakfast'
        },
        {
            name: 'Smoothie Bowl',
            ingredients: ['frozen banana 2', 'frozen berries 200g', 'plant milk 200ml', 'granola 40g', 'peanut butter 2tbsp', 'hemp seeds 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Chickpea Buddha Bowl',
            ingredients: ['chickpeas 300g', 'quinoa 150g', 'sweet potato 1', 'kale 100g', 'tahini 3tbsp', 'lemon 1', 'avocado 1', 'sesame seeds 1tbsp'],
            type: 'lunch'
        },
        {
            name: 'Lentil Dal',
            ingredients: ['red lentils 200g', 'coconut milk 400ml', 'tomatoes 200g', 'onion 1', 'garlic 4 cloves', 'ginger 20g', 'curry powder 2tbsp', 'spinach 100g'],
            type: 'lunch'
        },
        {
            name: 'Mediterranean Wrap',
            ingredients: ['whole wheat tortilla 1', 'hummus 100g', 'falafel 4 pieces', 'cucumber 1', 'tomatoes 2', 'lettuce 50g', 'tahini sauce 3tbsp'],
            type: 'lunch'
        },
        {
            name: 'Vegan Pasta Primavera',
            ingredients: ['pasta 200g', 'zucchini 1', 'bell peppers 2', 'cherry tomatoes 200g', 'garlic 4 cloves', 'basil 20g', 'nutritional yeast 3tbsp', 'olive oil 3tbsp'],
            type: 'dinner'
        },
        {
            name: 'Thai Red Curry with Tofu',
            ingredients: ['firm tofu 300g', 'coconut milk 400ml', 'red curry paste 3tbsp', 'bell peppers 2', 'bamboo shoots 150g', 'thai basil 20g', 'brown rice 200g'],
            type: 'dinner'
        },
        {
            name: 'Stuffed Sweet Potatoes',
            ingredients: ['sweet potatoes 2 large', 'black beans 300g', 'corn 150g', 'avocado 1', 'salsa 100g', 'lime 1', 'cilantro 20g', 'cumin 1tsp'],
            type: 'dinner'
        }
    ],
    atkins: [
        {
            name: 'Bacon & Eggs',
            ingredients: ['bacon 4 slices', 'eggs 3', 'butter 1tbsp', 'avocado 1/2', 'spinach 50g'],
            type: 'breakfast'
        },
        {
            name: 'Cheese & Vegetable Omelette',
            ingredients: ['eggs 3', 'cheddar cheese 80g', 'mushrooms 100g', 'bell peppers 1/2', 'onion 1/4', 'heavy cream 2tbsp', 'butter 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Smoked Salmon with Cream Cheese',
            ingredients: ['smoked salmon 120g', 'cream cheese 100g', 'cucumber 1', 'capers 1tbsp', 'dill 10g', 'lemon 1/2'],
            type: 'breakfast'
        },
        {
            name: 'Grilled Steak Salad',
            ingredients: ['ribeye steak 200g', 'mixed greens 150g', 'blue cheese 50g', 'cherry tomatoes 100g', 'avocado 1', 'olive oil 3tbsp', 'balsamic vinegar 1tbsp'],
            type: 'lunch'
        },
        {
            name: 'Chicken Caesar Salad (no croutons)',
            ingredients: ['chicken breast 200g', 'romaine lettuce 200g', 'parmesan cheese 60g', 'caesar dressing 4tbsp', 'bacon 2 slices', 'lemon 1'],
            type: 'lunch'
        },
        {
            name: 'Tuna Avocado Boats',
            ingredients: ['tuna canned 200g', 'avocado 2', 'mayonnaise 3tbsp', 'celery 1 stalk', 'red onion 1/4', 'lemon 1', 'lettuce 50g'],
            type: 'lunch'
        },
        {
            name: 'Garlic Butter Salmon',
            ingredients: ['salmon fillet 250g', 'butter 4tbsp', 'garlic 5 cloves', 'lemon 1', 'asparagus 200g', 'parsley 15g'],
            type: 'dinner'
        },
        {
            name: 'Ribeye with Cauliflower Mash',
            ingredients: ['ribeye steak 250g', 'cauliflower 1 head', 'butter 4tbsp', 'heavy cream 100ml', 'parmesan 50g', 'garlic 3 cloves', 'green beans 150g'],
            type: 'dinner'
        },
        {
            name: 'Pork Chops with Brussels Sprouts',
            ingredients: ['pork chops 2', 'brussels sprouts 300g', 'bacon 4 slices', 'garlic 4 cloves', 'butter 3tbsp', 'parmesan 40g', 'lemon 1'],
            type: 'dinner'
        }
    ],
    paleo: [
        {
            name: 'Sweet Potato Hash with Eggs',
            ingredients: ['sweet potato 1 large', 'eggs 3', 'bell peppers 1', 'onion 1', 'bacon 3 slices', 'avocado 1', 'coconut oil 2tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Banana Almond Pancakes',
            ingredients: ['banana 2', 'eggs 4', 'almond butter 3tbsp', 'cinnamon 1tsp', 'berries 100g', 'coconut oil 2tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Prosciutto & Melon',
            ingredients: ['prosciutto 100g', 'cantaloupe 1/2', 'arugula 100g', 'olive oil 2tbsp', 'balsamic glaze 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Grilled Chicken with Roasted Vegetables',
            ingredients: ['chicken breast 200g', 'bell peppers 2', 'zucchini 2', 'red onion 1', 'cherry tomatoes 200g', 'olive oil 3tbsp', 'herbs 15g'],
            type: 'lunch'
        },
        {
            name: 'Beef & Vegetable Stir-Fry',
            ingredients: ['beef sirloin 200g', 'broccoli 200g', 'carrots 2', 'bell peppers 1', 'snap peas 100g', 'ginger 20g', 'garlic 4 cloves', 'coconut aminos 3tbsp'],
            type: 'lunch'
        },
        {
            name: 'Salmon Salad Bowl',
            ingredients: ['salmon fillet 180g', 'mixed greens 150g', 'avocado 1', 'cucumber 1', 'cherry tomatoes 150g', 'lemon 1', 'olive oil 3tbsp', 'pumpkin seeds 20g'],
            type: 'lunch'
        },
        {
            name: 'Herb-Crusted Lamb Chops',
            ingredients: ['lamb chops 4', 'fresh rosemary 15g', 'fresh thyme 10g', 'garlic 4 cloves', 'roasted root vegetables 400g', 'olive oil 3tbsp'],
            type: 'dinner'
        },
        {
            name: 'Coconut Curry Chicken',
            ingredients: ['chicken thighs 300g', 'coconut milk 400ml', 'curry powder 2tbsp', 'sweet potato 1', 'spinach 100g', 'onion 1', 'garlic 4 cloves', 'ginger 20g'],
            type: 'dinner'
        },
        {
            name: 'Grilled Shrimp Skewers',
            ingredients: ['shrimp 400g', 'zucchini 2', 'bell peppers 2', 'red onion 1', 'cherry tomatoes 200g', 'lemon 2', 'garlic 4 cloves', 'olive oil 4tbsp'],
            type: 'dinner'
        }
    ],
    southbeach: [
        {
            name: 'Vegetable Frittata',
            ingredients: ['eggs 4', 'egg whites 4', 'bell peppers 1', 'mushrooms 100g', 'spinach 100g', 'feta cheese 50g', 'onion 1', 'olive oil 1tbsp'],
            type: 'breakfast'
        },
        {
            name: 'Cottage Cheese with Vegetables',
            ingredients: ['cottage cheese 200g', 'cherry tomatoes 100g', 'cucumber 1', 'bell peppers 1', 'chives 10g', 'black pepper 1tsp'],
            type: 'breakfast'
        },
        {
            name: 'Smoked Salmon Roll-Ups',
            ingredients: ['smoked salmon 100g', 'cream cheese low-fat 80g', 'cucumber 1', 'dill 10g', 'capers 1tbsp', 'lemon 1'],
            type: 'breakfast'
        },
        {
            name: 'Grilled Chicken with Green Salad',
            ingredients: ['chicken breast 180g', 'mixed greens 200g', 'cucumber 1', 'cherry tomatoes 150g', 'red onion 1/2', 'olive oil 2tbsp', 'lemon 1'],
            type: 'lunch'
        },
        {
            name: 'Turkey Lettuce Wraps',
            ingredients: ['ground turkey 200g', 'lettuce leaves 8', 'bell peppers 1', 'water chestnuts 100g', 'green onions 3', 'ginger 15g', 'garlic 3 cloves', 'low-sodium soy sauce 2tbsp'],
            type: 'lunch'
        },
        {
            name: 'Mediterranean Tuna Salad',
            ingredients: ['tuna canned 200g', 'mixed greens 150g', 'cherry tomatoes 150g', 'cucumber 1', 'kalamata olives 50g', 'red onion 1/2', 'feta cheese 40g', 'olive oil 2tbsp'],
            type: 'lunch'
        },
        {
            name: 'Baked Tilapia with Vegetables',
            ingredients: ['tilapia 200g', 'broccoli 200g', 'cauliflower 200g', 'lemon 1', 'garlic 3 cloves', 'olive oil 2tbsp', 'herbs 15g'],
            type: 'dinner'
        },
        {
            name: 'Beef & Vegetable Stir-Fry',
            ingredients: ['lean beef 200g', 'broccoli 200g', 'snap peas 100g', 'mushrooms 150g', 'bell peppers 1', 'garlic 4 cloves', 'ginger 15g', 'low-sodium soy sauce 2tbsp'],
            type: 'dinner'
        },
        {
            name: 'Lemon Herb Chicken with Asparagus',
            ingredients: ['chicken breast 200g', 'asparagus 300g', 'lemon 2', 'garlic 4 cloves', 'fresh herbs 20g', 'olive oil 2tbsp', 'cherry tomatoes 150g'],
            type: 'dinner'
        }
    ]
};

// Helper function to check if recipe contains any forbidden ingredients
function recipeContainsIngredients(recipe, ingredientList) {
    if (!ingredientList || ingredientList.length === 0) return false;

    const recipeIngredientsText = recipe.ingredients.join(' ').toLowerCase();

    return ingredientList.some(forbiddenItem => {
        return recipeIngredientsText.includes(forbiddenItem.toLowerCase());
    });
}

// Helper function to filter recipes based on user preferences
function filterRecipesByPreferences(recipes, preferences) {
    if (!preferences) return recipes;

    // First, filter out any recipes with allergies (hard exclusion)
    let filtered = recipes;
    if (preferences.allergies && preferences.allergies.length > 0) {
        filtered = filtered.filter(recipe => !recipeContainsIngredients(recipe, preferences.allergies));
    }

    // Then, try to avoid dislikes but keep them as fallback
    let preferred = filtered;
    if (preferences.dislikes && preferences.dislikes.length > 0) {
        const withoutDislikes = filtered.filter(recipe => !recipeContainsIngredients(recipe, preferences.dislikes));

        // Only use the filtered list if we have enough recipes
        if (withoutDislikes.length > 0) {
            preferred = withoutDislikes;
        }
    }

    return preferred;
}

// Helper function to get random recipes for a week
function generateWeeklyPlan(dietType, preferences = null) {
    const recipes = RECIPES[dietType];
    if (!recipes) return null;

    // Filter recipes by type
    let breakfasts = recipes.filter(r => r.type === 'breakfast');
    let lunches = recipes.filter(r => r.type === 'lunch');
    let dinners = recipes.filter(r => r.type === 'dinner');

    // Apply preference filters
    if (preferences) {
        breakfasts = filterRecipesByPreferences(breakfasts, preferences);
        lunches = filterRecipesByPreferences(lunches, preferences);
        dinners = filterRecipesByPreferences(dinners, preferences);
    }

    // Check if we have enough recipes after filtering
    if (breakfasts.length === 0 || lunches.length === 0 || dinners.length === 0) {
        alert('Not enough recipes available with your current preferences. Try adjusting your restrictions.');
        return null;
    }

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const weekPlan = {};

    days.forEach(day => {
        weekPlan[day] = {
            breakfast: breakfasts[Math.floor(Math.random() * breakfasts.length)],
            lunch: lunches[Math.floor(Math.random() * lunches.length)],
            dinner: dinners[Math.floor(Math.random() * dinners.length)]
        };
    });

    return weekPlan;
}

// Helper function to parse quantity and unit from ingredient string
function parseQuantity(quantityStr) {
    // Match patterns like: "200g", "2", "3tbsp", "1/2", "2 slices"
    const match = quantityStr.match(/^([\d./]+)\s*([a-zA-Z]*)$/);
    if (!match) return { value: 0, unit: '', original: quantityStr };

    let value = match[1];
    // Handle fractions like "1/2"
    if (value.includes('/')) {
        const parts = value.split('/');
        value = parseFloat(parts[0]) / parseFloat(parts[1]);
    } else {
        value = parseFloat(value);
    }

    const unit = match[2].toLowerCase();
    return { value, unit, original: quantityStr };
}

// Helper function to aggregate quantities with same unit
function aggregateQuantities(quantities) {
    const byUnit = {};

    quantities.forEach(qtyStr => {
        const parsed = parseQuantity(qtyStr);

        if (!byUnit[parsed.unit]) {
            byUnit[parsed.unit] = { total: 0, items: [] };
        }

        byUnit[parsed.unit].total += parsed.value;
        byUnit[parsed.unit].items.push(parsed.original);
    });

    return byUnit;
}

// Helper function to aggregate ingredients
function generateGroceryList(weekPlan) {
    const ingredients = {};

    Object.values(weekPlan).forEach(day => {
        ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
            day[mealType].ingredients.forEach(ingredient => {
                // Parse ingredient (e.g., "tomatoes 200g" -> {name: "tomatoes", quantity: "200g"})
                const parts = ingredient.match(/^(.+?)\s+(\d+.*?)$/);
                const name = parts ? parts[1].trim() : ingredient;
                const quantity = parts ? parts[2].trim() : '';

                if (!ingredients[name]) {
                    ingredients[name] = [];
                }
                if (quantity) {
                    ingredients[name].push(quantity);
                }
            });
        });
    });

    // Categorize ingredients
    const categories = {
        'Proteins': ['chicken', 'beef', 'pork', 'lamb', 'turkey', 'salmon', 'cod', 'tuna', 'shrimp', 'eggs', 'tofu', 'fish', 'mackerel', 'sardines', 'sea bass', 'octopus', 'mussels', 'clams', 'tilapia', 'herring', 'bacon', 'prosciutto', 'chorizo'],
        'Dairy & Alternatives': ['milk', 'yogurt', 'cheese', 'cream', 'butter', 'feta', 'parmesan', 'mozzarella', 'cottage cheese', 'skyr', 'plant milk', 'almond milk'],
        'Vegetables': ['tomatoes', 'onion', 'garlic', 'spinach', 'kale', 'lettuce', 'cucumber', 'bell peppers', 'broccoli', 'cauliflower', 'carrots', 'zucchini', 'mushrooms', 'asparagus', 'green beans', 'celery', 'avocado', 'sweet potato', 'potatoes', 'arugula', 'brussels sprouts', 'beets', 'parsnips', 'turnips', 'cabbage', 'snap peas'],
        'Fruits': ['lemon', 'berries', 'banana', 'apple', 'melon', 'cantaloupe'],
        'Grains & Legumes': ['rice', 'quinoa', 'pasta', 'bread', 'oats', 'bulgur', 'chickpeas', 'lentils', 'beans', 'barley', 'tortilla'],
        'Nuts & Seeds': ['almonds', 'walnuts', 'pine nuts', 'chia seeds', 'sesame seeds', 'pumpkin seeds', 'flax seeds', 'hemp seeds', 'peanut butter', 'almond butter', 'tahini'],
        'Pantry': ['olive oil', 'honey', 'salt', 'pepper', 'paprika', 'cumin', 'curry', 'cinnamon', 'turmeric', 'vinegar', 'soy sauce', 'coconut oil', 'coconut milk', 'stock', 'broth', 'wine', 'mustard', 'mayo', 'mayonnaise', 'hummus', 'salsa', 'capers', 'olives'],
        'Herbs & Spices': ['basil', 'parsley', 'dill', 'cilantro', 'mint', 'rosemary', 'thyme', 'chives', 'ginger', 'herbs']
    };

    const categorized = {};
    Object.keys(categories).forEach(category => {
        categorized[category] = {};
    });
    categorized['Other'] = {};

    Object.entries(ingredients).forEach(([ingredient, quantities]) => {
        let assigned = false;
        for (const [category, keywords] of Object.entries(categories)) {
            if (keywords.some(keyword => ingredient.toLowerCase().includes(keyword))) {
                categorized[category][ingredient] = quantities;
                assigned = true;
                break;
            }
        }
        if (!assigned) {
            categorized['Other'][ingredient] = quantities;
        }
    });

    // Remove empty categories
    Object.keys(categorized).forEach(category => {
        if (Object.keys(categorized[category]).length === 0) {
            delete categorized[category];
        }
    });

    return categorized;
}

// Helper function to generate mise en place prep guide
function generateMiseEnPlace(weekPlan) {
    const prepTasks = {
        'Vegetable Prep': [],
        'Protein Prep': [],
        'Grain & Legume Prep': [],
        'Sauce & Dressing Prep': []
    };

    const proteinKeywords = ['chicken', 'beef', 'pork', 'fish', 'salmon', 'turkey', 'shrimp', 'tofu'];
    const vegetableKeywords = ['chop', 'dice', 'slice', 'onion', 'garlic', 'peppers', 'tomatoes', 'vegetables'];
    const grainKeywords = ['rice', 'quinoa', 'lentils', 'beans', 'chickpeas'];

    // Collect common ingredients that appear multiple times
    const ingredientCount = {};
    Object.entries(weekPlan).forEach(([day, meals]) => {
        ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
            meals[mealType].ingredients.forEach(ingredient => {
                const name = ingredient.split(' ')[0];
                ingredientCount[name] = (ingredientCount[name] || 0) + 1;
            });
        });
    });

    // Generate prep tasks for frequently used ingredients
    Object.entries(ingredientCount).forEach(([ingredient, count]) => {
        if (count >= 3) {
            const lower = ingredient.toLowerCase();

            if (proteinKeywords.some(k => lower.includes(k))) {
                prepTasks['Protein Prep'].push({
                    task: `Prep ${ingredient}`,
                    description: `Wash, trim, and portion ${ingredient} for the week. Store in airtight containers.`,
                    frequency: `Used ${count} times this week`
                });
            } else if (lower.includes('onion') || lower.includes('garlic')) {
                prepTasks['Vegetable Prep'].push({
                    task: `Prep ${ingredient}`,
                    description: `Peel and chop ${ingredient}. Store in airtight containers in the fridge.`,
                    frequency: `Used ${count} times this week`
                });
            } else if (vegetableKeywords.some(k => lower.includes(k))) {
                prepTasks['Vegetable Prep'].push({
                    task: `Prep ${ingredient}`,
                    description: `Wash, chop, and store ${ingredient} in containers. Keeps for 3-4 days.`,
                    frequency: `Used ${count} times this week`
                });
            } else if (grainKeywords.some(k => lower.includes(k))) {
                prepTasks['Grain & Legume Prep'].push({
                    task: `Pre-cook ${ingredient}`,
                    description: `Cook ${ingredient} in bulk. Cool and portion into containers. Refrigerate or freeze.`,
                    frequency: `Used ${count} times this week`
                });
            }
        }
    });

    // Add general prep suggestions
    prepTasks['Sauce & Dressing Prep'].push({
        task: 'Make Basic Vinaigrette',
        description: 'Combine 3 parts olive oil, 1 part vinegar/lemon juice, salt, pepper, and herbs. Shake well.',
        frequency: 'Versatile for multiple salads'
    });

    // Remove empty categories
    Object.keys(prepTasks).forEach(category => {
        if (prepTasks[category].length === 0) {
            delete prepTasks[category];
        }
    });

    return prepTasks;
}
