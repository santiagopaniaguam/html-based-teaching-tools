// DOM Elements
const searchInput = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearSearch');
const randomBtn = document.getElementById('randomQuote');
const resultsContainer = document.getElementById('results');
const statsContainer = document.getElementById('stats');
const themeToggle = document.getElementById('themeToggle');

// State
let currentResults = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    setupEventListeners();
});

// Theme Management
function initializeTheme() {
    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Event Listeners
function setupEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Real-time search as user types
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();

        // Show/hide clear button
        clearBtn.style.display = query ? 'flex' : 'none';

        if (query) {
            performSearch(query);
        } else {
            showWelcomeMessage();
        }
    });

    // Clear search
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        showWelcomeMessage();
        searchInput.focus();
    });

    // Random quote
    randomBtn.addEventListener('click', showRandomQuote);

    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            if (query) {
                performSearch(query);
            }
        }
    });
}

// Search functionality
function performSearch(query) {
    const lowerQuery = query.toLowerCase();

    // Search across multiple fields
    currentResults = quranData.filter(verse => {
        const surahMatch = verse.surah.toLowerCase().includes(lowerQuery);
        const translationMatch = verse.translation.toLowerCase().includes(lowerQuery);
        const arabicMatch = verse.arabic.includes(query);
        const ayahMatch = verse.ayah.toString() === query;
        const surahNumberMatch = verse.surahNumber.toString() === query;

        return surahMatch || translationMatch || arabicMatch || ayahMatch || surahNumberMatch;
    });

    displayResults(currentResults, query);
    updateStats(currentResults.length, quranData.length, query);
}

// Display search results
function displayResults(results, query = '') {
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <h3>No verses found</h3>
                <p>Try searching with different keywords, Surah names, or Ayah numbers</p>
            </div>
        `;
        return;
    }

    const resultsHTML = results.map(verse => {
        const highlightedTranslation = highlightText(verse.translation, query);
        const highlightedSurah = highlightText(verse.surah, query);

        return `
            <div class="quote-card">
                <div class="quote-header">
                    <div class="surah-info">
                        <span class="surah-name">${highlightedSurah}</span>
                        <span class="ayah-number">Ayah ${verse.ayah}</span>
                    </div>
                </div>
                <div class="quote-text">${verse.arabic}</div>
                <div class="quote-translation">${highlightedTranslation}</div>
            </div>
        `;
    }).join('');

    resultsContainer.innerHTML = resultsHTML;
}

// Highlight matching text
function highlightText(text, query) {
    if (!query) return text;

    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

// Escape special regex characters
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Show random quote
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quranData.length);
    const randomVerse = quranData[randomIndex];

    // Clear search
    searchInput.value = '';
    clearBtn.style.display = 'none';

    // Display the random verse
    currentResults = [randomVerse];
    displayResults(currentResults);
    updateStats(1, quranData.length, '', true);

    // Add a subtle animation
    resultsContainer.style.animation = 'none';
    setTimeout(() => {
        resultsContainer.style.animation = '';
    }, 10);
}

// Show welcome message
function showWelcomeMessage() {
    resultsContainer.innerHTML = `
        <div class="welcome-message">
            <p>Search for verses or click "Random Quote" to get started</p>
        </div>
    `;
    statsContainer.innerHTML = '';
    currentResults = [];
}

// Update stats
function updateStats(resultCount, totalCount, query = '', isRandom = false) {
    if (isRandom) {
        statsContainer.innerHTML = `Random verse from ${totalCount} total verses`;
    } else if (query) {
        statsContainer.innerHTML = `Found ${resultCount} verse${resultCount !== 1 ? 's' : ''} out of ${totalCount} total verses`;
    } else {
        statsContainer.innerHTML = '';
    }
}

// Group results by Surah (can be used for future enhancement)
function groupBySurah(results) {
    const grouped = {};

    results.forEach(verse => {
        if (!grouped[verse.surah]) {
            grouped[verse.surah] = [];
        }
        grouped[verse.surah].push(verse);
    });

    return grouped;
}

// Future enhancement: Sort results by relevance
function sortByRelevance(results, query) {
    return results.sort((a, b) => {
        const aScore = calculateRelevanceScore(a, query);
        const bScore = calculateRelevanceScore(b, query);
        return bScore - aScore;
    });
}

function calculateRelevanceScore(verse, query) {
    let score = 0;
    const lowerQuery = query.toLowerCase();

    // Exact match in Surah name gets highest score
    if (verse.surah.toLowerCase() === lowerQuery) score += 100;
    else if (verse.surah.toLowerCase().includes(lowerQuery)) score += 50;

    // Translation matches
    const translationLower = verse.translation.toLowerCase();
    const matches = (translationLower.match(new RegExp(lowerQuery, 'g')) || []).length;
    score += matches * 10;

    // Earlier ayahs get slight preference
    score += (1000 - verse.surahNumber * 10 - verse.ayah) * 0.01;

    return score;
}
