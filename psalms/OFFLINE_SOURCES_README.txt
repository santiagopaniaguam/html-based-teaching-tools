================================================================================
PSALMS PROJECT - OFFLINE BIBLE SOURCES
================================================================================

COMPLETION STATUS: ✓ All 150 Psalms with 2 translations each

================================================================================
OFFLINE SOURCE FILES (DO NOT DELETE)
================================================================================

1. bible_web_psalms_offline.json (330 KB)
   - World English Bible (WEB) translation
   - Modern English, Public Domain
   - All 150 Psalms, verse-by-verse
   - Source: bible-api.com (downloaded once, now offline)

2. bible_kjv_psalms_full.json (290 KB)
   - King James Version (KJV) translation  
   - Traditional English, Public Domain
   - All 150 Psalms, verse-by-verse
   - Source: github.com/aruljohn/Bible-kjv

3. psalms_kjv.json (290 KB)
   - Original KJV source file (kept for reference)

================================================================================
GENERATED OUTPUT
================================================================================

psalms_complete.js (715 KB)
   - Combined database of all 150 Psalms
   - WEB (modern) + KJV (traditional) for each Psalm
   - Used by index.html for the web application
   - Auto-generated from offline sources

================================================================================
BUILD SCRIPTS
================================================================================

build_psalms_from_offline_sources.py
   - Main build script
   - Combines WEB and KJV sources into psalms_complete.js
   - Run this if you need to rebuild the database

download_web_psalms_slow.py
   - WEB download script (already completed)
   - Only needed if starting fresh or updating WEB translation

================================================================================
HOW TO REBUILD THE DATABASE
================================================================================

If you need to regenerate psalms_complete.js:

  python3 build_psalms_from_offline_sources.py

This will:
  1. Load bible_web_psalms_offline.json (WEB)
  2. Load bible_kjv_psalms_full.json (KJV)
  3. Combine them into psalms_complete.js
  4. Verify all 150 Psalms are present

No internet connection required!

================================================================================
TRANSLATIONS INFO
================================================================================

World English Bible (WEB):
  - Modern English translation
  - Public Domain
  - Easy to read and understand
  - Example: "Yahweh is my shepherd: I shall lack nothing."

King James Version (KJV):
  - Traditional English translation (1611)
  - Public Domain
  - Poetic and historical
  - Example: "The LORD is my shepherd; I shall not want."

================================================================================
VERIFICATION
================================================================================

✓ All 150 Psalms present (1-150)
✓ Every Psalm has WEB translation
✓ Every Psalm has KJV translation  
✓ All translations are distinct (not duplicates)
✓ All data available offline
✓ Both translations are Public Domain

================================================================================
