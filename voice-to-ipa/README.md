# Voice to IPA Transcriber

A web application that transcribes spoken voice to International Phonetic Alphabet (IPA) notation with syllable separation and stress highlighting.

## Features

- **Voice Recording**: Uses Web Speech API to capture and transcribe speech in real-time
- **IPA Conversion**: Converts transcribed text to phonetic symbols
- **Syllable Splitting**: Breaks down words into individual syllables displayed in separate boxes
- **Stress Highlighting**:
  - **Primary Stress**: Yellow boxes with red badge (ˈ)
  - **Secondary Stress**: Light yellow boxes with orange badge (ˌ)
  - **Unstressed**: White boxes

## How to Use

### Important: Use a Local Server

For the best experience and to avoid repeated permission requests, serve the app using a local web server instead of opening the file directly:

**Option 1 - Python (if installed):**
```bash
# In the app directory, run:
python -m http.server 8000
# Then open: http://localhost:8000
```

**Option 2 - Node.js (if installed):**
```bash
npx http-server -p 8000
# Then open: http://localhost:8000
```

**Option 3 - VS Code:**
Install the "Live Server" extension and right-click `index.html` → "Open with Live Server"

### Using the App

1. **Open the App**: Navigate to `http://localhost:8000` (or open `index.html` directly, but see note above)

2. **Grant Microphone Permission**: When prompted, click "Allow" to grant microphone access (only needed once)

3. **Start Recording**: Click the "Start Recording" button and begin speaking

4. **View Results**:
   - Your speech will be transcribed to text in the "Transcribed Text" section
   - The IPA transcription with syllables will appear in boxes below
   - Stressed syllables are highlighted in yellow

5. **Stop Recording**: Click "Stop Recording" when finished

6. **Clear**: Click "Clear" to reset and start over

## Browser Compatibility

- **Recommended**: Google Chrome or Microsoft Edge
- **Required**: Web Speech API support
- **Not Supported**: Firefox, Safari (limited speech recognition support)

## Technical Details

### Files

- `index.html`: Main application interface
- `app.js`: Voice recording and UI logic
- `ipa-converter.js`: Text-to-IPA conversion and syllable splitting

### Dictionary

The app includes a built-in dictionary of common English words with accurate IPA transcriptions, syllable splits, and stress patterns. Unknown words are approximated using basic phonetic rules.

### Stress Notation

- **Primary Stress (ˈ)**: The main emphasized syllable (yellow highlight)
- **Secondary Stress (ˌ)**: A lesser emphasized syllable (light yellow highlight)
- **Unstressed**: No special marking (white background)

## Extending the Dictionary

To add more words, edit the `dictionary` object in `ipa-converter.js`:

```javascript
'yourword': {
    syllables: ['jɔr', 'ˈwɜrd'],
    stress: [0, 1]
}
```

- `syllables`: Array of IPA syllables
- `stress`: Array of numbers (0=unstressed, 1=primary, 2=secondary)

## Troubleshooting

### Permission Asked Every Time?

If the browser asks for microphone permission repeatedly:

1. **Use a local server** (see instructions above) - Opening files directly with `file://` protocol doesn't save permissions
2. Make sure you're using **Chrome** or **Edge** (other browsers may not support the Speech API properly)
3. Check that you clicked "Allow" and not "Allow this time"

### Microphone Not Working?

1. Check that your microphone is connected and working
2. Try closing and reopening the browser
3. Check browser settings: `chrome://settings/content/microphone`
4. Make sure no other app is using the microphone

## Limitations

- Requires internet connection for speech recognition
- Dictionary is limited to included words
- Unknown words use simplified phonetic approximation
- Best results with clear speech and minimal background noise

## Privacy

All processing happens in your browser. No audio is sent to external servers except for Google's Speech Recognition API (built into Chrome/Edge).
