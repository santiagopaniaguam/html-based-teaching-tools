from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json

app = Flask(__name__)
CORS(app)

# Load dictionary from the downloaded dataset
def load_dictionary():
    """Load dictionary - prefer common words"""
    words = set()

    # Try to load from dictionaries (prefer common words)
    dict_paths = [
        'dictionary_common.txt',  # Filtered common words (preferred)
        'dictionary.txt',         # Full dictionary (fallback)
        '/usr/share/dict/words',
        '/usr/dict/words',
        'words.txt'
    ]

    for path in dict_paths:
        if os.path.exists(path):
            try:
                with open(path, 'r') as f:
                    for line in f:
                        word = line.strip().upper()
                        if word.isalpha() and 3 <= len(word) <= 5:  # Only 3-5 letter words
                            words.add(word)
                print(f"✓ Loaded {len(words)} words (3-5 letters) from {path}")
                return words
            except:
                continue

    print("✗ Warning: No dictionary file found. Please run download_dictionary.py and filter_common_words.py")
    return set()

# Load letter sets from generated file
def load_letter_sets():
    """Load pre-generated letter sets"""
    try:
        with open('letter_sets.json', 'r') as f:
            sets = json.load(f)
        print(f"✓ Loaded {len(sets)} pre-generated letter sets")
        return sets
    except FileNotFoundError:
        print("✗ Warning: letter_sets.json not found. Please run generate_letter_sets.py")
        return []

DICTIONARY = load_dictionary()
LETTER_SETS = load_letter_sets()

def can_form_word(word, letters):
    """Check if word can be formed from the given letters"""
    letter_count = {}
    for letter in letters:
        letter_count[letter] = letter_count.get(letter, 0) + 1

    for letter in word:
        if letter not in letter_count or letter_count[letter] == 0:
            return False
        letter_count[letter] -= 1

    return True

def find_all_words(letters):
    """Find all valid words that can be formed from the letters"""
    letters_upper = letters.upper()
    valid_words = []

    for word in DICTIONARY:
        if len(word) >= 3 and can_form_word(word, letters_upper):
            valid_words.append(word)

    return sorted(valid_words)

@app.route('/check-word', methods=['POST'])
def check_word():
    """Check if a word is valid"""
    data = request.json
    word = data.get('word', '').upper()
    letters = data.get('letters', '').upper()

    if not word or not letters:
        return jsonify({'valid': False, 'error': 'Missing word or letters'})

    # Check if word is in dictionary and can be formed from letters
    is_valid = word in DICTIONARY and can_form_word(word, letters)

    return jsonify({'valid': is_valid, 'word': word})

@app.route('/get-words', methods=['POST'])
def get_words():
    """Get all possible words for a set of letters"""
    data = request.json
    letters = data.get('letters', '').upper()

    if not letters:
        return jsonify({'words': []})

    # Check if we have pre-generated words for this letter set
    for letter_set in LETTER_SETS:
        if letter_set['letters'] == letters:
            return jsonify({
                'words': letter_set['words'],
                'count': letter_set['word_count'],
                'cached': True
            })

    # Otherwise, calculate on the fly
    words = find_all_words(letters)

    return jsonify({'words': words, 'count': len(words), 'cached': False})

@app.route('/get-letter-sets', methods=['GET'])
def get_letter_sets():
    """Get all available letter sets"""
    # Return only the letters and metadata, not the full word lists
    sets_info = [{
        'letters': s['letters'],
        'word_count': s['word_count'],
        'words_by_length': s['words_by_length'],
        'total_points': s['total_points']
    } for s in LETTER_SETS]

    return jsonify({'sets': sets_info, 'count': len(sets_info)})

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'ok',
        'dictionary_size': len(DICTIONARY),
        'letter_sets_count': len(LETTER_SETS)
    })

if __name__ == '__main__':
    # This block is only used for development
    # For production, use: ./start_server.sh
    print(f"\n{'='*60}")
    print(f"Starting Word Explorer Server (Development Mode)")
    print(f"{'='*60}")
    print(f"Dictionary: {len(DICTIONARY)} words (3-5 letters)")
    print(f"Letter Sets: {len(LETTER_SETS)} pre-generated sets")
    print(f"{'='*60}")
    print(f"⚠️  Development server - not for production use")
    print(f"⚠️  For production, run: ./start_server.sh")
    print(f"{'='*60}\n")
    app.run(debug=True, port=5001, host='127.0.0.1')

# Production startup info (shown when running with gunicorn)
print(f"\n{'='*60}")
print(f"Word Explorer Server Initialized")
print(f"{'='*60}")
print(f"Dictionary: {len(DICTIONARY)} words (3-5 letters)")
print(f"Letter Sets: {len(LETTER_SETS)} pre-generated sets")
print(f"{'='*60}\n")
