// Game state
let currentSetIndex = 0;
let totalScore = 0;
let foundWords = new Set();
let skippedWords = new Set();
let currentLetters = '';
let possibleWords = [];

// Settings
let soundEnabled = true;
let darkTheme = false;

// Load settings from localStorage
function loadSettings() {
    const savedSound = localStorage.getItem('soundEnabled');
    const savedTheme = localStorage.getItem('darkTheme');

    if (savedSound !== null) {
        soundEnabled = savedSound === 'true';
    }

    if (savedTheme !== null) {
        darkTheme = savedTheme === 'true';
        if (darkTheme) {
            document.body.classList.add('dark-theme');
        }
    }

    updateSettingsUI();
}

// Save settings to localStorage
function saveSettings() {
    localStorage.setItem('soundEnabled', soundEnabled);
    localStorage.setItem('darkTheme', darkTheme);
}

// Update settings button UI
function updateSettingsUI() {
    const soundBtn = document.getElementById('sound-toggle');
    const themeBtn = document.getElementById('theme-toggle');

    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
    themeBtn.textContent = darkTheme ? '☀️' : '🌙';
}

// Toggle sound
function toggleSound() {
    soundEnabled = !soundEnabled;
    updateSettingsUI();
    saveSettings();

    // Play a test sound if enabling
    if (soundEnabled) {
        playSuccessSound();
    }
}

// Toggle theme
function toggleTheme() {
    darkTheme = !darkTheme;
    document.body.classList.toggle('dark-theme');
    updateSettingsUI();
    saveSettings();
}

// Audio context for sound effects
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Play success sound (major third interval)
function playSuccessSound() {
    if (!soundEnabled) return;

    const now = audioContext.currentTime;

    // First note (root)
    const osc1 = audioContext.createOscillator();
    const gain1 = audioContext.createGain();
    osc1.connect(gain1);
    gain1.connect(audioContext.destination);
    osc1.frequency.value = 523.25; // C5
    gain1.gain.setValueAtTime(0.3, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    osc1.start(now);
    osc1.stop(now + 0.3);

    // Second note (major third)
    const osc2 = audioContext.createOscillator();
    const gain2 = audioContext.createGain();
    osc2.connect(gain2);
    gain2.connect(audioContext.destination);
    osc2.frequency.value = 659.25; // E5
    gain2.gain.setValueAtTime(0.3, now + 0.1);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc2.start(now + 0.1);
    osc2.stop(now + 0.4);
}

// Trigger celebration animation
function celebrateWord() {
    const lettersDisplay = document.getElementById('letters-display');
    lettersDisplay.classList.add('celebrate');

    setTimeout(() => {
        lettersDisplay.classList.remove('celebrate');
    }, 500);
}

// Letter sets for the game (will be loaded from server)
let letterSets = [];

// Load letter sets from server
async function loadLetterSets() {
    try {
        const response = await fetch('/word-explorer/api/get-letter-sets');
        const data = await response.json();

        if (data.sets && data.sets.length > 0) {
            letterSets = data.sets.map(s => s.letters);
            console.log(`Loaded ${letterSets.length} letter sets from server`);
            return true;
        } else {
            console.warn('No letter sets available from server');
            return false;
        }
    } catch (error) {
        console.error('Error loading letter sets:', error);
        // Fallback to default sets
        letterSets = [
            'AERTLP', 'STONEI', 'CARHES', 'DOGLEF',
            'MNAIRT', 'BUKETS', 'FLOWRS', 'GRDENA'
        ];
        return false;
    }
}

// Initialize game
async function initGame(randomStart = false) {
    // Load letter sets if not already loaded
    if (letterSets.length === 0) {
        await loadLetterSets();
    }

    // Start with a random set on page load
    if (randomStart && letterSets.length > 0) {
        currentSetIndex = Math.floor(Math.random() * letterSets.length);
    }

    currentLetters = letterSets[currentSetIndex];
    foundWords.clear();
    skippedWords.clear();

    displayLetters();
    updateDisplay();
    await loadPossibleWords();
    displayHints();

    document.getElementById('word-input').value = '';
    document.getElementById('word-input').focus();
}

// Display letters
function displayLetters() {
    const lettersDisplay = document.getElementById('letters-display');
    lettersDisplay.innerHTML = '';

    for (let letter of currentLetters) {
        const letterDiv = document.createElement('div');
        letterDiv.className = 'letter-tile';
        letterDiv.textContent = letter;
        lettersDisplay.appendChild(letterDiv);
    }
}

// Load possible words from backend
async function loadPossibleWords() {
    try {
        const response = await fetch('/word-explorer/api/get-words', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ letters: currentLetters })
        });

        const data = await response.json();
        possibleWords = data.words;

        updateDisplay();
    } catch (error) {
        console.error('Error loading words:', error);
        showMessage('Error connecting to server. Make sure the backend is running.', 'error');
    }
}

// Display hints - show word length counts
function displayHints() {
    const hintsList = document.getElementById('hints-list');
    hintsList.innerHTML = '';

    // Group words by length
    const wordsByLength = {};
    possibleWords.forEach(word => {
        const len = word.length;
        if (!wordsByLength[len]) {
            wordsByLength[len] = [];
        }
        wordsByLength[len].push(word);
    });

    // Sort by length and display
    const lengths = Object.keys(wordsByLength).sort((a, b) => a - b);

    lengths.forEach(length => {
        const words = wordsByLength[length];
        const hintDiv = document.createElement('div');
        hintDiv.className = 'hint-group';

        const totalWords = words.length;
        const foundCount = words.filter(w => foundWords.has(w)).length;
        const skippedCount = words.filter(w => skippedWords.has(w)).length;

        hintDiv.innerHTML = `
            <div class="hint-length">${length} letters</div>
            <div class="hint-count">
                <span class="found">${foundCount}</span> /
                <span class="skipped">${skippedCount > 0 ? skippedCount + ' skipped / ' : ''}</span>
                <span class="total">${totalWords}</span>
            </div>
            <div class="hint-dots">
                ${words.map(w => {
                    let className = 'hint-dot';
                    if (foundWords.has(w)) className += ' found';
                    else if (skippedWords.has(w)) className += ' skipped';
                    return `<span class="${className}" title="${foundWords.has(w) || skippedWords.has(w) ? w : '?'}"></span>`;
                }).join('')}
            </div>
        `;

        hintsList.appendChild(hintDiv);
    });
}

// Check if word can be formed from letters
function canFormWord(word, letters) {
    const letterCount = {};
    for (let letter of letters) {
        letterCount[letter] = (letterCount[letter] || 0) + 1;
    }

    for (let letter of word.toUpperCase()) {
        if (!letterCount[letter] || letterCount[letter] === 0) {
            return false;
        }
        letterCount[letter]--;
    }

    return true;
}

// Submit word
async function submitWord() {
    const input = document.getElementById('word-input');
    const word = input.value.trim().toUpperCase();

    if (!word) {
        showMessage('Please enter a word', 'error');
        return;
    }

    if (word.length < 3) {
        showMessage('Word must be at least 3 letters long', 'error');
        return;
    }

    if (foundWords.has(word)) {
        showMessage('You already found this word!', 'error');
        return;
    }

    if (!canFormWord(word, currentLetters)) {
        showMessage('You can only use the available letters!', 'error');
        return;
    }

    // Validate word with backend
    try {
        const response = await fetch('/word-explorer/api/check-word', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                word: word,
                letters: currentLetters
            })
        });

        const data = await response.json();

        if (data.valid) {
            foundWords.add(word);
            const points = word.length;
            totalScore += points;

            // Play sound and animate
            playSuccessSound();
            celebrateWord();

            showMessage(`Correct! +${points} points`, 'success');
            addWordToList(word, points);
            updateDisplay();
            displayHints();

            input.value = '';

            // Check if all words found
            if (foundWords.size === possibleWords.length && possibleWords.length > 0) {
                showMessage('Amazing! You found all words!', 'success');
                document.getElementById('next-set-btn').style.display = 'block';
            }
        } else {
            showMessage('Not a valid word', 'error');
        }
    } catch (error) {
        console.error('Error checking word:', error);
        showMessage('Error connecting to server', 'error');
    }
}

// Skip entire set - lose points for all unfound words
function skipSet() {
    // Calculate penalty: all unfound words
    const unfoundWords = possibleWords.filter(word =>
        !foundWords.has(word) && !skippedWords.has(word)
    );

    if (unfoundWords.length === 0) {
        showMessage('No words to skip! You found them all!', 'success');
        return;
    }

    // Calculate total penalty
    const penalty = unfoundWords.reduce((sum, word) => sum + word.length, 0);
    totalScore -= penalty;

    // Mark all unfound words as skipped
    unfoundWords.forEach(word => {
        skippedWords.add(word);
        addWordToList(word, -word.length, true);
    });

    updateDisplay();
    displayHints();

    showMessage(`Set skipped! -${penalty} points. Moving to next set...`, 'error');

    // Move to next set after a short delay
    setTimeout(() => {
        nextSet();
    }, 2000);
}

// Add word to found list
function addWordToList(word, points, isSkipped = false) {
    const wordsList = document.getElementById('words-list');
    const wordDiv = document.createElement('div');
    wordDiv.className = isSkipped ? 'found-word skipped-word' : 'found-word';
    wordDiv.innerHTML = `<span>${word}</span><span class="word-points">${points > 0 ? '+' : ''}${points}</span>`;
    wordsList.appendChild(wordDiv);
}

// Show message
function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;

    setTimeout(() => {
        messageDiv.className = 'message';
    }, 2000);
}

// Update display
function updateDisplay() {
    document.getElementById('current-score').textContent = totalScore;
    document.getElementById('current-set').textContent = currentSetIndex + 1;
    document.getElementById('found-count').textContent = foundWords.size;
    document.getElementById('total-count').textContent = possibleWords.length;

    const possiblePoints = possibleWords.reduce((sum, word) => sum + word.length, 0);
    document.getElementById('possible-points').textContent = possiblePoints;
}

// Next set
function nextSet() {
    currentSetIndex++;

    if (currentSetIndex >= letterSets.length) {
        showMessage(`Game Complete! Final Score: ${totalScore}`, 'success');
        document.getElementById('next-set-btn').textContent = 'Restart Game';
        currentSetIndex = 0;
        totalScore = 0;
    }

    document.getElementById('words-list').innerHTML = '';
    document.getElementById('next-set-btn').style.display = 'none';
    initGame();
}

// Show all answers
function showAllAnswers() {
    const wordsList = document.getElementById('words-list');
    const headerDiv = document.createElement('h4');
    headerDiv.className = 'all-words-header';
    headerDiv.textContent = 'All Possible Words:';
    wordsList.innerHTML = '';
    wordsList.appendChild(headerDiv);

    possibleWords.forEach(word => {
        const wordDiv = document.createElement('div');
        wordDiv.className = foundWords.has(word) ? 'found-word' : 'found-word missed';
        wordDiv.innerHTML = `<span>${word}</span><span class="word-points">${word.length} pts</span>`;
        wordsList.appendChild(wordDiv);
    });

    document.getElementById('next-set-btn').style.display = 'block';
}

// Event listeners
document.getElementById('submit-btn').addEventListener('click', submitWord);
document.getElementById('skip-btn').addEventListener('click', skipSet);
document.getElementById('sound-toggle').addEventListener('click', toggleSound);
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
document.getElementById('word-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        submitWord();
    }
});
document.getElementById('next-set-btn').addEventListener('click', nextSet);
document.getElementById('show-answers-btn').addEventListener('click', showAllAnswers);

// Start game when page loads
window.addEventListener('load', () => {
    loadSettings();
    initGame(true); // Start with a random set
});
