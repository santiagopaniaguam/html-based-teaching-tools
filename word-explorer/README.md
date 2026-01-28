# Word Explorer

A fun word-finding game where you discover all possible words from a given set of letters!

## Features

- **30+ optimized letter sets** with 3-5 letter words
- **Common words only** - filtered to ~2,800 everyday English words
- **Skip set functionality** - move to next set with point penalty
- **Hints sidebar** - track progress by word length with visual dots
- **Sound effects** - pleasant chime for correct words (toggleable)
- **Dark theme** - eye-friendly dark mode (toggleable)
- **Animations** - celebration effect when you find words
- **Persistent settings** - preferences saved to browser
- Score points for each letter in the words you find
- Beautiful, responsive interface

## How to Play

1. Look at the letters displayed on screen
2. Type words that can be formed using those letters
3. **Submit** = earn points (1 point per letter)
4. **Skip Set** = move to next set but lose points for all unfound words
5. Check the **hints sidebar** to see progress by word length
6. Find all possible words to move to the next set!

## Installation

### Prerequisites

- Python 3.7 or higher
- Modern web browser
- Internet connection (for initial dictionary download)

### Quick Setup

**Option 1: Automatic Setup (Recommended)**

```bash
./setup.sh
python3 server.py
```

Then open `index.html` in your browser!

**Option 2: Manual Setup**

1. **Install Python dependencies:**
```bash
pip install -r requirements.txt
```

2. **Download dictionary and generate letter sets:**
```bash
python3 download_dictionary.py
python3 filter_common_words.py
python3 generate_letter_sets.py
```

This downloads a 370k+ word dictionary, filters it to ~2,800 common words, and generates 30 optimized letter sets.

3. **Start the backend server:**
```bash
python3 server.py
```

The server will start on `http://localhost:5000`

4. **Open the game:**
   - Simply double-click `index.html` in your browser
   - Or use: `python3 -m http.server 8000` and visit `http://localhost:8000`

## Project Structure

```
word-explorer/
├── index.html                  # Main game interface
├── app.js                      # Game logic and frontend code
├── style.css                   # Styling and visual design
├── server.py                   # Python Flask backend
├── download_dictionary.py      # Script to download dictionary
├── generate_letter_sets.py     # Script to generate optimal letter sets
├── dictionary.txt              # Downloaded word dictionary (370k+ words)
├── letter_sets.json            # Pre-generated letter sets
├── requirements.txt            # Python dependencies
└── README.md                   # This file
```

## How It Works

### Dictionary & Word Validation
- Uses **Google's 10,000 most common English words** as a baseline
- Source: [dwyl/english-words](https://github.com/dwyl/english-words) on GitHub (370k words)
- Filtered to **common words only** (~2,800 words)
- Only **3-5 letter words** are used in the game
- All words are validated against this curated dictionary

### Letter Set Generation
- **Smart algorithm** creates letter sets with optimal word distribution
- Each set guarantees:
  - 10-50 possible words
  - Good balance of 3, 4, and 5-letter words
  - At least 2-3 vowels and 3-4 consonants
- **Pre-generated sets** are cached for fast loading

### Game Architecture
- **Frontend**: HTML, CSS, and vanilla JavaScript
- **Backend**: Python Flask server
- **Communication**: REST API for word validation and letter sets
- **Scoring**: 1 point per letter (+points for correct, -points for skip)

## Customization

### Generating More Letter Sets

To create additional letter sets, simply run:

```bash
python3 generate_letter_sets.py
```

You can modify the script to:
- Change the number of sets: `generate_letter_sets(dictionary, num_sets=50)`
- Adjust set size: `generate_letter_sets(dictionary, num_sets=30, set_size=7)`
- Modify scoring criteria to prefer certain word distributions

### Using a Different Dictionary

Replace `dictionary.txt` with your own word list (one word per line), then regenerate the letter sets:

```bash
python3 generate_letter_sets.py
python3 server.py
```

## Tips

- Words must be at least 3 letters long
- You can only use the available letters (each letter once unless it appears multiple times)
- Use "Show All Answers" if you get stuck!

## Troubleshooting

**Error connecting to server**
- Make sure the Python backend is running (`python server.py`)
- Check that port 5000 is not in use

**No words are valid**
- The server needs a dictionary file. It will try to load from system dictionaries or use a fallback list
- You can add a `words.txt` file with English words

## License

Free to use and modify!
