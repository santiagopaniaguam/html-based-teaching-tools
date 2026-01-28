// Global state
let currentWeekPlan = null;
let currentDietType = null;
let userPreferences = {
    allergies: [],
    dislikes: []
};

// DOM Elements
const dietSelector = document.getElementById('dietType');
const generateBtn = document.getElementById('generateBtn');
const weeklyPlanContainer = document.getElementById('weeklyPlan');
const groceryListContainer = document.getElementById('groceryList');
const miseEnPlaceContainer = document.getElementById('miseEnPlaceList');
const downloadGroceryBtn = document.getElementById('downloadGroceryPDF');
const downloadMiseBtn = document.getElementById('downloadMisePDF');
const darkModeToggle = document.getElementById('darkModeToggle');
const preferencesBtn = document.getElementById('preferencesBtn');
const preferencesModal = document.getElementById('preferencesModal');
const closeModalBtn = document.getElementById('closeModal');
const savePreferencesBtn = document.getElementById('savePreferences');
const clearPreferencesBtn = document.getElementById('clearPreferences');
const allergiesInput = document.getElementById('allergies');
const dislikesInput = document.getElementById('dislikes');

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');

        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    });
});

// Modal functionality
preferencesBtn.addEventListener('click', () => {
    preferencesModal.classList.add('active');
    // Load current preferences into inputs
    allergiesInput.value = userPreferences.allergies.join(', ');
    dislikesInput.value = userPreferences.dislikes.join(', ');
});

closeModalBtn.addEventListener('click', () => {
    preferencesModal.classList.remove('active');
});

// Close modal when clicking outside
preferencesModal.addEventListener('click', (e) => {
    if (e.target === preferencesModal) {
        preferencesModal.classList.remove('active');
    }
});

savePreferencesBtn.addEventListener('click', () => {
    // Parse comma-separated inputs
    const allergiesText = allergiesInput.value.trim();
    const dislikesText = dislikesInput.value.trim();

    userPreferences.allergies = allergiesText
        ? allergiesText.split(',').map(item => item.trim().toLowerCase()).filter(item => item)
        : [];

    userPreferences.dislikes = dislikesText
        ? dislikesText.split(',').map(item => item.trim().toLowerCase()).filter(item => item)
        : [];

    // Save to localStorage
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));

    preferencesModal.classList.remove('active');

    alert('Preferences saved! Generate a new plan to apply them.');
});

clearPreferencesBtn.addEventListener('click', () => {
    allergiesInput.value = '';
    dislikesInput.value = '';
    userPreferences.allergies = [];
    userPreferences.dislikes = [];
    localStorage.removeItem('userPreferences');
    alert('Preferences cleared!');
});

// Generate weekly plan
generateBtn.addEventListener('click', () => {
    const dietType = dietSelector.value;

    if (!dietType) {
        alert('Please select a diet type first!');
        return;
    }

    currentDietType = dietType;
    currentWeekPlan = generateWeeklyPlan(dietType, userPreferences);

    if (!currentWeekPlan) {
        alert('Error generating meal plan. Please try again.');
        return;
    }

    // Save to localStorage
    localStorage.setItem('weeklyPlan', JSON.stringify(currentWeekPlan));
    localStorage.setItem('dietType', dietType);

    // Render all views
    renderWeeklyPlan();
    renderGroceryList();
    renderMiseEnPlace();
});

// Render weekly planner
function renderWeeklyPlan() {
    if (!currentWeekPlan) return;

    weeklyPlanContainer.innerHTML = '';

    Object.entries(currentWeekPlan).forEach(([day, meals]) => {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';

        dayCard.innerHTML = `
            <div class="day-header">${day}</div>

            <div class="meal">
                <div class="meal-type">Breakfast</div>
                <div class="meal-name">${meals.breakfast.name}</div>
                <div class="meal-ingredients">${meals.breakfast.ingredients.join(', ')}</div>
            </div>

            <div class="meal">
                <div class="meal-type">Lunch</div>
                <div class="meal-name">${meals.lunch.name}</div>
                <div class="meal-ingredients">${meals.lunch.ingredients.join(', ')}</div>
            </div>

            <div class="meal">
                <div class="meal-type">Dinner</div>
                <div class="meal-name">${meals.dinner.name}</div>
                <div class="meal-ingredients">${meals.dinner.ingredients.join(', ')}</div>
            </div>
        `;

        weeklyPlanContainer.appendChild(dayCard);
    });
}

// Render grocery list
function renderGroceryList() {
    if (!currentWeekPlan) return;

    const groceryList = generateGroceryList(currentWeekPlan);
    groceryListContainer.innerHTML = '';

    Object.entries(groceryList).forEach(([category, items]) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'grocery-category';

        const title = document.createElement('h3');
        title.className = 'category-title';
        title.textContent = category;
        categoryDiv.appendChild(title);

        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'grocery-items';

        Object.entries(items).forEach(([ingredient, quantities]) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'grocery-item';

            // Aggregate quantities by unit
            const aggregated = aggregateQuantities(quantities);

            // Build display string
            let displayParts = [];
            Object.entries(aggregated).forEach(([unit, data]) => {
                if (data.total > 0) {
                    const totalStr = Number.isInteger(data.total) ? data.total : data.total.toFixed(1);
                    displayParts.push(`${totalStr}${unit}`);
                }
            });

            // Create the ingredient display with total and individual servings
            const ingredientName = document.createElement('span');
            ingredientName.className = 'grocery-item-name';
            ingredientName.textContent = ingredient;

            const totalQuantity = document.createElement('span');
            totalQuantity.className = 'grocery-item-total';
            totalQuantity.textContent = displayParts.length > 0 ? displayParts.join(' + ') : '';

            const servings = document.createElement('span');
            servings.className = 'grocery-item-servings';
            servings.textContent = quantities.length > 0 ? `(${quantities.join(', ')})` : '';

            itemDiv.appendChild(ingredientName);
            if (displayParts.length > 0) {
                itemDiv.appendChild(totalQuantity);
            }
            if (quantities.length > 0) {
                itemDiv.appendChild(servings);
            }

            itemsContainer.appendChild(itemDiv);
        });

        categoryDiv.appendChild(itemsContainer);
        groceryListContainer.appendChild(categoryDiv);
    });
}

// Render mise en place
function renderMiseEnPlace() {
    if (!currentWeekPlan) return;

    const miseEnPlace = generateMiseEnPlace(currentWeekPlan);
    miseEnPlaceContainer.innerHTML = '';

    if (Object.keys(miseEnPlace).length === 0) {
        miseEnPlaceContainer.innerHTML = '<p class="empty-state">No bulk prep suggestions for this plan.</p>';
        return;
    }

    Object.entries(miseEnPlace).forEach(([category, tasks]) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'prep-category';

        const title = document.createElement('h3');
        title.className = 'prep-title';
        title.textContent = category;
        categoryDiv.appendChild(title);

        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'prep-items';

        tasks.forEach(task => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'prep-item';

            itemDiv.innerHTML = `
                <div class="prep-item-title">${task.task}</div>
                <div class="prep-item-desc">${task.description}</div>
                <div class="prep-item-meals">${task.frequency}</div>
            `;

            itemsContainer.appendChild(itemDiv);
        });

        categoryDiv.appendChild(itemsContainer);
        miseEnPlaceContainer.appendChild(categoryDiv);
    });
}

// PDF Download - Grocery List
downloadGroceryBtn.addEventListener('click', () => {
    if (!currentWeekPlan) {
        alert('Please generate a weekly plan first!');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Title
    doc.setFontSize(20);
    doc.text('Grocery List', 20, 20);

    doc.setFontSize(12);
    doc.text(`Diet: ${currentDietType.charAt(0).toUpperCase() + currentDietType.slice(1)}`, 20, 30);

    let yPosition = 45;
    const groceryList = generateGroceryList(currentWeekPlan);

    Object.entries(groceryList).forEach(([category, items]) => {
        // Check if we need a new page
        if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
        }

        // Category header
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(category, 20, yPosition);
        yPosition += 8;

        // Items
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');

        Object.entries(items).forEach(([ingredient, quantities]) => {
            if (yPosition > 275) {
                doc.addPage();
                yPosition = 20;
            }

            // Aggregate quantities
            const aggregated = aggregateQuantities(quantities);
            let displayParts = [];
            Object.entries(aggregated).forEach(([unit, data]) => {
                if (data.total > 0) {
                    const totalStr = Number.isInteger(data.total) ? data.total : data.total.toFixed(1);
                    displayParts.push(`${totalStr}${unit}`);
                }
            });

            const totalText = displayParts.length > 0 ? ` - ${displayParts.join(' + ')}` : '';
            const servingsText = quantities.length > 0 ? ` (${quantities.join(', ')})` : '';

            // Ingredient name with checkbox
            doc.setFont(undefined, 'bold');
            doc.text(`☐ ${ingredient}`, 25, yPosition);
            yPosition += 5;

            // Total and servings on next line, indented
            if (totalText || servingsText) {
                doc.setFont(undefined, 'normal');
                doc.text(`   ${totalText}${servingsText}`, 25, yPosition);
                yPosition += 6;
            } else {
                yPosition += 2;
            }
        });

        yPosition += 5;
    });

    doc.save('grocery-list.pdf');
});

// PDF Download - Mise en Place
downloadMiseBtn.addEventListener('click', () => {
    if (!currentWeekPlan) {
        alert('Please generate a weekly plan first!');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Title
    doc.setFontSize(20);
    doc.text('Mise en Place - Bulk Prep Guide', 20, 20);

    doc.setFontSize(12);
    doc.text(`Diet: ${currentDietType.charAt(0).toUpperCase() + currentDietType.slice(1)}`, 20, 30);

    let yPosition = 45;
    const miseEnPlace = generateMiseEnPlace(currentWeekPlan);

    Object.entries(miseEnPlace).forEach(([category, tasks]) => {
        // Check if we need a new page
        if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
        }

        // Category header
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(category, 20, yPosition);
        yPosition += 8;

        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');

        tasks.forEach(task => {
            if (yPosition > 260) {
                doc.addPage();
                yPosition = 20;
            }

            // Task title
            doc.setFont(undefined, 'bold');
            doc.text(task.task, 25, yPosition);
            yPosition += 6;

            // Description
            doc.setFont(undefined, 'normal');
            const descLines = doc.splitTextToSize(task.description, 160);
            descLines.forEach(line => {
                if (yPosition > 280) {
                    doc.addPage();
                    yPosition = 20;
                }
                doc.text(line, 25, yPosition);
                yPosition += 5;
            });

            // Frequency
            doc.setFont(undefined, 'italic');
            doc.text(task.frequency, 25, yPosition);
            yPosition += 8;
        });

        yPosition += 5;
    });

    doc.save('mise-en-place.pdf');
});

// Dark Mode Toggle
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
});

// Load saved plan and preferences on page load
window.addEventListener('DOMContentLoaded', () => {
    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        document.body.classList.add('dark-mode');
    }

    // Load user preferences
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
        userPreferences = JSON.parse(savedPreferences);
    }

    // Load saved plan
    const savedPlan = localStorage.getItem('weeklyPlan');
    const savedDiet = localStorage.getItem('dietType');

    if (savedPlan && savedDiet) {
        currentWeekPlan = JSON.parse(savedPlan);
        currentDietType = savedDiet;
        dietSelector.value = savedDiet;

        renderWeeklyPlan();
        renderGroceryList();
        renderMiseEnPlace();
    }
});
