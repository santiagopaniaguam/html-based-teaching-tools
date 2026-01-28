# 📖 Psalms Search Engine

A beautiful, modern web application for searching and reading all 150 Psalms in two Bible translations side-by-side.

![Psalms Search Engine](https://img.shields.io/badge/Psalms-150-blue) ![Translations-2-brightgreen](https://img.shields.io/badge/Translations-2-brightgreen)

## ✨ Features

- **Complete Dataset**: All 150 Psalms from the Book of Psalms
- **Dual Translations**:
  - World English Bible (WEB) - Modern English translation
  - King James Version (KJV) - Traditional translation
- **Smart Search**:
  - Search by Psalm number (e.g., "23")
  - Search by keyword or phrase (e.g., "shepherd", "valley")
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Beautiful UI**: Modern gradient background with clean card-based layout
- **Real-time Search**: Instant results as you type
- **Filter Options**: View all translations, modern only, or KJV only

## 🚀 Quick Start

1. **Open the app**: Simply open `index.html` in any modern web browser
2. **Search**: Type a Psalm number (1-150) or any word/phrase
3. **Toggle Dark Mode**: Click the moon/sun icon in the top-right corner
4. **Filter Versions**: Use the filter buttons to show specific translations

No installation, no server, no dependencies required!

## 📁 Project Structure

```
psalms/
├── index.html              # Main web application
├── psalms_complete.js      # Complete dataset (all 150 Psalms)
├── fetch_psalms.py         # Script to fetch Psalms from Bible API
├── process_bible_data.py   # Script to merge and process Bible data
├── psalms_kjv.json         # KJV source data
├── psalms_data.js          # Partial dataset (102 Psalms)
└── README.md               # This file
```

## 🎨 Color Palette

### Light Mode
- Primary Blue: `#2563eb`
- Secondary Blue: `#0284c7`
- Background Gradient: `#1e3a8a` → `#0ea5e9`

### Dark Mode
- Primary Blue: `#3b82f6`
- Secondary Cyan: `#06b6d4`
- Background Gradient: `#0f172a` → `#1e293b`

## 🔍 Search Examples

- **By Number**: `23` → Shows Psalm 23
- **By Word**: `shepherd` → Shows all Psalms mentioning "shepherd"
- **By Phrase**: `valley of the shadow` → Shows matching verses

## 📖 Bible Translations

### World English Bible (WEB)
A modern English translation in public domain, providing contemporary language for easier understanding.

### King James Version (KJV)
The classic 1611 translation, beloved for its poetic language and historical significance.

## 🛠️ Technical Details

- **Pure HTML/CSS/JavaScript**: No frameworks or libraries
- **Local Storage**: Remembers your dark mode preference
- **CSS Variables**: Easy theme customization
- **Responsive Grid**: Automatic layout adjustment for mobile
- **Search Debouncing**: Optimized performance with 300ms delay

## 📊 Data Sources

- **KJV Data**: [aruljohn/Bible-kjv](https://github.com/aruljohn/Bible-kjv)
- **WEB Data**: [bible-api.com](https://bible-api.com)

All translations used are in the public domain.

## 🔄 Updating the Dataset

To refresh the Psalms data:

```bash
# Install Python requirements
pip install requests

# Run the fetch script
python fetch_psalms.py

# Process and merge data
python process_bible_data.py
```

This will generate a new `psalms_complete.js` file with the latest data.

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

## 📝 License

This project uses public domain Bible translations:
- The King James Version (KJV) is in the public domain
- The World English Bible (WEB) is in the public domain

The source code for this web application is free to use and modify.

## 🤝 Contributing

Feel free to:
- Add more Bible translations
- Improve the UI/UX
- Add new features (bookmarks, notes, etc.)
- Fix bugs or improve performance

## 💡 Future Enhancements

- [ ] Add more Bible translations (ESV, NASB, etc.)
- [ ] Bookmark favorite Psalms
- [ ] Print-friendly view
- [ ] Share Psalms via link
- [ ] Audio narration
- [ ] Verse-by-verse comparison mode
- [ ] Advanced search (regex, multi-word)

## 📧 Support

If you encounter any issues or have suggestions, please open an issue or submit a pull request.

---

**Made with ❤️ for Bible study and meditation**
