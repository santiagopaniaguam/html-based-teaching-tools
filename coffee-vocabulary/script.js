// Current language (default: English)
let currentLanguage = localStorage.getItem('coffeeGuideLanguage') || 'en';

// Dark mode state
let darkMode = localStorage.getItem('coffeeGuideDarkMode') === 'true';

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    // Initialize dark mode
    initializeDarkMode();

    // Initialize language
    initializeLanguage();

    // Handle navigation clicks
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');

            // Remove active class from all buttons and sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            document.getElementById(targetSection).classList.add('active');

            // Scroll to top smoothly
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // Add search functionality
    addSearchFeature();

    // Add interactive features
    addCardInteractions();

    // Add print functionality
    addPrintButton();

    // Add dark mode toggle
    addDarkModeToggle();

    // Add language toggle
    addLanguageToggle();
});

// Dark Mode Functions
function initializeDarkMode() {
    if (darkMode) {
        document.body.classList.add('dark-mode');
        const toggle = document.getElementById('dark-mode-toggle');
        if (toggle) toggle.textContent = '☀️';
    }
}

function addDarkModeToggle() {
    const toggle = document.getElementById('dark-mode-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', function() {
        darkMode = !darkMode;
        document.body.classList.toggle('dark-mode');
        this.textContent = darkMode ? '☀️' : '🌙';
        localStorage.setItem('coffeeGuideDarkMode', darkMode);
    });
}

// Language Functions
function initializeLanguage() {
    if (currentLanguage === 'es') {
        updateLanguage('es');
        const toggle = document.getElementById('language-toggle');
        if (toggle) toggle.textContent = '🌐 EN';
    }
}

function addLanguageToggle() {
    const toggle = document.getElementById('language-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', function() {
        currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
        updateLanguage(currentLanguage);
        this.textContent = currentLanguage === 'en' ? '🌐 ES' : '🌐 EN';
        localStorage.setItem('coffeeGuideLanguage', currentLanguage);
    });
}

function updateLanguage(lang) {
    // Update all elements with data-en and data-es attributes
    document.querySelectorAll('[data-en]').forEach(element => {
        if (element.hasAttribute('data-' + lang)) {
            element.textContent = element.getAttribute('data-' + lang);
        }
    });

    // Apply content translations if available
    if (typeof applyContentTranslations === 'function') {
        applyContentTranslations(lang);
    }

    // Update document language
    document.documentElement.lang = lang;

    // Update title
    if (lang === 'es') {
        document.title = 'Guía Completa del Café - Todo Sobre el Café';
    } else {
        document.title = 'Complete Coffee Guide - Everything About Coffee';
    }

    // Update search placeholder
    const searchInput = document.querySelector('input[type="text"]');
    if (searchInput) {
        searchInput.placeholder = lang === 'es' ? 'Buscar contenido sobre café...' : 'Search coffee content...';
    }

    // Update dynamically created elements
    updateDynamicTranslations(lang);
}

function updateDynamicTranslations(lang) {
    // Update print button
    const printBtn = document.querySelector('button');
    if (printBtn && printBtn.textContent.includes('Print')) {
        printBtn.textContent = lang === 'es' ? 'Imprimir Guía' : 'Print Guide';
    }

    // Update timer button
    const timerBtn = document.querySelector('button[innerHTML*="Brew Timer"]');
    if (timerBtn) {
        timerBtn.innerHTML = lang === 'es' ? '⏱️ Temporizador' : '⏱️ Brew Timer';
    }

    // Update calculator title
    const calcTitle = document.querySelector('h3');
    if (calcTitle && calcTitle.textContent.includes('Calculator')) {
        calcTitle.textContent = lang === 'es' ? 'Calculadora de Proporción de Café' : 'Coffee Ratio Calculator';
    }
}

// Search functionality
function addSearchFeature() {
    // Create search container
    const mainNav = document.querySelector('.main-nav .container');
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = 'width: 100%; margin-top: 10px;';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search coffee content...';
    searchInput.style.cssText = `
        width: 100%;
        padding: 12px 20px;
        border: 2px solid var(--border-color);
        border-radius: 25px;
        font-size: 0.95em;
        outline: none;
        transition: all 0.3s ease;
    `;

    searchInput.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary-color)';
        this.style.boxShadow = '0 2px 8px rgba(111, 78, 55, 0.1)';
    });

    searchInput.addEventListener('blur', function() {
        this.style.borderColor = 'var(--border-color)';
        this.style.boxShadow = 'none';
    });

    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const activeSection = document.querySelector('.content-section.active');
        const cards = activeSection.querySelectorAll('.card');

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // Clear search when changing sections
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            searchInput.value = '';
            document.querySelectorAll('.card').forEach(card => {
                card.style.display = 'block';
            });
        });
    });

    searchContainer.appendChild(searchInput);
    mainNav.appendChild(searchContainer);
}

// Add interactive card features
function addCardInteractions() {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        // Add expand/collapse for longer content
        const instructions = card.querySelector('.instructions');
        if (instructions) {
            const olList = instructions.querySelector('ol');
            if (olList && olList.children.length > 5) {
                // Add toggle button for long instruction lists
                const toggleBtn = document.createElement('button');
                toggleBtn.textContent = 'Show all steps';
                toggleBtn.style.cssText = `
                    background: var(--secondary-color);
                    border: none;
                    padding: 8px 16px;
                    border-radius: 20px;
                    cursor: pointer;
                    font-size: 0.9em;
                    margin-top: 10px;
                    color: var(--text-dark);
                    transition: all 0.3s ease;
                `;

                toggleBtn.addEventListener('mouseenter', function() {
                    this.style.background = 'var(--primary-color)';
                    this.style.color = 'white';
                });

                toggleBtn.addEventListener('mouseleave', function() {
                    this.style.background = 'var(--secondary-color)';
                    this.style.color = 'var(--text-dark)';
                });

                // Hide items beyond the 5th
                Array.from(olList.children).forEach((li, index) => {
                    if (index >= 5) {
                        li.style.display = 'none';
                    }
                });

                let expanded = false;
                toggleBtn.addEventListener('click', function() {
                    expanded = !expanded;
                    Array.from(olList.children).forEach((li, index) => {
                        if (index >= 5) {
                            li.style.display = expanded ? 'list-item' : 'none';
                        }
                    });
                    this.textContent = expanded ? 'Show less' : 'Show all steps';
                });

                instructions.appendChild(toggleBtn);
            }
        }
    });
}

// Add print button
function addPrintButton() {
    const header = document.querySelector('header .container');
    const printBtn = document.createElement('button');
    printBtn.textContent = 'Print Guide';
    printBtn.style.cssText = `
        background: white;
        color: var(--primary-color);
        border: 2px solid white;
        padding: 10px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 0.95em;
        font-weight: 600;
        margin-top: 15px;
        transition: all 0.3s ease;
    `;

    printBtn.addEventListener('mouseenter', function() {
        this.style.background = 'var(--secondary-color)';
        this.style.borderColor = 'var(--secondary-color)';
    });

    printBtn.addEventListener('mouseleave', function() {
        this.style.background = 'white';
        this.style.borderColor = 'white';
    });

    printBtn.addEventListener('click', function() {
        window.print();
    });

    header.appendChild(printBtn);
}

// Add conversion calculator for coffee measurements
function createConversionCalculator() {
    const calculator = document.createElement('div');
    calculator.style.cssText = `
        background: var(--card-background);
        padding: 20px;
        border-radius: 12px;
        box-shadow: var(--shadow);
        margin: 20px 0;
        border: 1px solid var(--border-color);
    `;

    calculator.innerHTML = `
        <h3 style="color: var(--primary-color); margin-bottom: 15px;">Coffee Ratio Calculator</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
            <div>
                <label style="display: block; margin-bottom: 5px; color: var(--text-dark); font-weight: 600;">Coffee (g):</label>
                <input type="number" id="coffee-input" value="20" style="width: 100%; padding: 8px; border: 2px solid var(--border-color); border-radius: 6px;">
            </div>
            <div>
                <label style="display: block; margin-bottom: 5px; color: var(--text-dark); font-weight: 600;">Ratio:</label>
                <select id="ratio-select" style="width: 100%; padding: 8px; border: 2px solid var(--border-color); border-radius: 6px;">
                    <option value="15">1:15 (Pour Over)</option>
                    <option value="16">1:16 (Pour Over)</option>
                    <option value="17">1:17 (French Press)</option>
                    <option value="2">1:2 (Espresso)</option>
                    <option value="10">1:10 (Cold Brew)</option>
                </select>
            </div>
        </div>
        <div style="background: var(--background); padding: 15px; border-radius: 8px; text-align: center;">
            <div style="font-size: 1.2em; color: var(--primary-color); font-weight: 700;">
                Water needed: <span id="water-output">300</span>ml
            </div>
        </div>
    `;

    return calculator;
}

// Add calculator to metrics section
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const metricsSection = document.getElementById('metrics');
        if (metricsSection) {
            const calculator = createConversionCalculator();
            metricsSection.insertBefore(calculator, metricsSection.querySelector('.cards-grid'));

            // Add event listeners for calculator
            const coffeeInput = document.getElementById('coffee-input');
            const ratioSelect = document.getElementById('ratio-select');
            const waterOutput = document.getElementById('water-output');

            function calculateWater() {
                const coffee = parseFloat(coffeeInput.value) || 0;
                const ratio = parseFloat(ratioSelect.value) || 15;
                const water = coffee * ratio;
                waterOutput.textContent = water.toFixed(1);
            }

            coffeeInput.addEventListener('input', calculateWater);
            ratioSelect.addEventListener('change', calculateWater);
        }
    }, 100);
});

// Add temperature converter
function addTemperatureConverter() {
    const converter = document.createElement('div');
    converter.style.cssText = `
        background: var(--card-background);
        padding: 20px;
        border-radius: 12px;
        box-shadow: var(--shadow);
        margin: 20px 0;
        border: 1px solid var(--border-color);
    `;

    converter.innerHTML = `
        <h3 style="color: var(--primary-color); margin-bottom: 15px;">Temperature Converter</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
                <label style="display: block; margin-bottom: 5px; color: var(--text-dark); font-weight: 600;">Celsius (°C):</label>
                <input type="number" id="celsius-input" placeholder="e.g., 93" style="width: 100%; padding: 8px; border: 2px solid var(--border-color); border-radius: 6px;">
            </div>
            <div>
                <label style="display: block; margin-bottom: 5px; color: var(--text-dark); font-weight: 600;">Fahrenheit (°F):</label>
                <input type="number" id="fahrenheit-input" placeholder="e.g., 200" style="width: 100%; padding: 8px; border: 2px solid var(--border-color); border-radius: 6px;">
            </div>
        </div>
    `;

    return converter;
}

// Add temperature converter to metrics section
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const metricsSection = document.getElementById('metrics');
        if (metricsSection) {
            const converter = addTemperatureConverter();
            metricsSection.insertBefore(converter, metricsSection.querySelector('.cards-grid'));

            const celsiusInput = document.getElementById('celsius-input');
            const fahrenheitInput = document.getElementById('fahrenheit-input');

            celsiusInput.addEventListener('input', function() {
                const celsius = parseFloat(this.value);
                if (!isNaN(celsius)) {
                    const fahrenheit = (celsius * 9/5) + 32;
                    fahrenheitInput.value = fahrenheit.toFixed(1);
                }
            });

            fahrenheitInput.addEventListener('input', function() {
                const fahrenheit = parseFloat(this.value);
                if (!isNaN(fahrenheit)) {
                    const celsius = (fahrenheit - 32) * 5/9;
                    celsiusInput.value = celsius.toFixed(1);
                }
            });
        }
    }, 100);
});

// Add favorites functionality
let favorites = JSON.parse(localStorage.getItem('coffeeFavorites')) || [];

function addFavoriteButtons() {
    const cards = document.querySelectorAll('.card');

    cards.forEach((card, index) => {
        const title = card.querySelector('h3').textContent;
        const isFavorite = favorites.includes(index);

        const favoriteBtn = document.createElement('button');
        favoriteBtn.innerHTML = isFavorite ? '★' : '☆';
        favoriteBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: ${isFavorite ? 'var(--secondary-color)' : 'transparent'};
            border: 2px solid var(--secondary-color);
            width: 35px;
            height: 35px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2em;
            transition: all 0.3s ease;
        `;

        favoriteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(index, this);
        });

        card.style.position = 'relative';
        card.appendChild(favoriteBtn);
    });
}

function toggleFavorite(index, button) {
    const favIndex = favorites.indexOf(index);

    if (favIndex > -1) {
        favorites.splice(favIndex, 1);
        button.innerHTML = '☆';
        button.style.background = 'transparent';
    } else {
        favorites.push(index);
        button.innerHTML = '★';
        button.style.background = 'var(--secondary-color)';
    }

    localStorage.setItem('coffeeFavorites', JSON.stringify(favorites));
}

// Initialize favorites after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addFavoriteButtons, 200);
});

// Add timer functionality for brewing
function addBrewTimer() {
    const timerDiv = document.createElement('div');
    timerDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: var(--shadow-hover);
        z-index: 1000;
        display: none;
        min-width: 200px;
    `;

    timerDiv.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 2em; font-weight: 700; margin-bottom: 10px;" id="timer-display">00:00</div>
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button id="timer-start" style="background: white; color: var(--primary-color); border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; font-weight: 600;">Start</button>
                <button id="timer-stop" style="background: var(--secondary-color); color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; font-weight: 600;">Stop</button>
                <button id="timer-reset" style="background: var(--primary-dark); color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; font-weight: 600;">Reset</button>
            </div>
        </div>
    `;

    document.body.appendChild(timerDiv);

    // Add timer toggle button
    const timerToggle = document.createElement('button');
    timerToggle.innerHTML = '⏱️ Brew Timer';
    timerToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 600;
        box-shadow: var(--shadow-hover);
        z-index: 999;
    `;

    timerToggle.addEventListener('click', function() {
        if (timerDiv.style.display === 'none') {
            timerDiv.style.display = 'block';
            this.style.display = 'none';
        }
    });

    document.body.appendChild(timerToggle);

    // Timer logic
    let timerInterval;
    let seconds = 0;

    document.getElementById('timer-start').addEventListener('click', function() {
        if (!timerInterval) {
            timerInterval = setInterval(() => {
                seconds++;
                const mins = Math.floor(seconds / 60);
                const secs = seconds % 60;
                document.getElementById('timer-display').textContent =
                    `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
            }, 1000);
        }
    });

    document.getElementById('timer-stop').addEventListener('click', function() {
        clearInterval(timerInterval);
        timerInterval = null;
    });

    document.getElementById('timer-reset').addEventListener('click', function() {
        clearInterval(timerInterval);
        timerInterval = null;
        seconds = 0;
        document.getElementById('timer-display').textContent = '00:00';
    });

    // Hide timer button
    const hideBtn = document.createElement('button');
    hideBtn.innerHTML = '×';
    hideBtn.style.cssText = `
        position: absolute;
        top: 5px;
        right: 5px;
        background: transparent;
        color: white;
        border: none;
        font-size: 1.5em;
        cursor: pointer;
        width: 25px;
        height: 25px;
    `;

    hideBtn.addEventListener('click', function() {
        timerDiv.style.display = 'none';
        timerToggle.style.display = 'block';
    });

    timerDiv.appendChild(hideBtn);
}

document.addEventListener('DOMContentLoaded', addBrewTimer);