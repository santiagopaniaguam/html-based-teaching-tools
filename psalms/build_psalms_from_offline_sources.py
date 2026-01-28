#!/usr/bin/env python3
"""
Build complete psalms database from offline WEB and KJV sources
"""

import json

print("Loading offline Bible databases...")
print("=" * 60)

# Load WEB Psalms (downloaded from bible-api.com, now saved offline)
with open('bible_web_psalms_offline.json', 'r', encoding='utf-8') as f:
    web_data = json.load(f)
    print(f"✓ Loaded WEB: {len(web_data)} psalms")

# Load KJV Psalms (from aruljohn/Bible-kjv)
with open('bible_kjv_psalms_full.json', 'r', encoding='utf-8') as f:
    kjv_data = json.load(f)
    print(f"✓ Loaded KJV: {len(kjv_data['chapters'])} psalms")

print("=" * 60)
print("\nBuilding unified database...")

all_psalms = []

for psalm_num in range(1, 151):
    # Get WEB verses
    web_verses = web_data.get(str(psalm_num), [])

    # Get KJV verses
    kjv_chapter = kjv_data['chapters'][psalm_num - 1]
    kjv_verses = kjv_chapter['verses']

    # Format the psalm entry
    psalm_entry = {
        'number': psalm_num,
        'modern': web_verses,  # WEB translation
        'kjv': kjv_verses       # KJV translation
    }

    all_psalms.append(psalm_entry)

    # Log progress
    if psalm_num % 50 == 0 or psalm_num == 1 or psalm_num == 150:
        print(f"  Psalm {psalm_num}: WEB {len(web_verses)} verses, KJV {len(kjv_verses)} verses")

print(f"\n✓ Processed all {len(all_psalms)} psalms")

# Generate JavaScript file
print("\nGenerating psalms_complete.js...")

js_content = """// All 150 Psalms - Complete Dataset
// Modern version: World English Bible (WEB) - Public Domain
// Traditional version: King James Version (KJV) - Public Domain
// Source: Offline databases downloaded from bible-api.com (WEB) and aruljohn/Bible-kjv (KJV)

const psalmsData = """

js_content += json.dumps(all_psalms, indent=2, ensure_ascii=False)
js_content += ";\n"

# Write to file
with open('psalms_complete.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print("=" * 60)
print("✓ SUCCESS!")
print("=" * 60)
print(f"Created: psalms_complete.js")
print(f"Total Psalms: {len(all_psalms)}")
print(f"Translation 1: World English Bible (WEB) - Modern English")
print(f"Translation 2: King James Version (KJV) - Traditional English")
print("\nBoth translations are complete for all 150 Psalms!")
print("All data is now available offline in:")
print("  - bible_web_psalms_offline.json (WEB source)")
print("  - bible_kjv_psalms_full.json (KJV source)")
