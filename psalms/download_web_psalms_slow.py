#!/usr/bin/env python3
"""
Download WEB Psalms slowly to avoid rate limiting
This creates an offline database for future use
"""

import json
import urllib.request
import time

def download_psalm(psalm_num):
    """Download a single psalm"""
    url = f"https://bible-api.com/psalms+{psalm_num}?translation=web"
    try:
        with urllib.request.urlopen(url, timeout=15) as response:
            data = json.loads(response.read().decode())
            verses = []
            for v in data.get('verses', []):
                verses.append({
                    'verse': v['verse'],
                    'text': v['text'].strip()
                })
            return verses
    except Exception as e:
        return None

# Load existing data if available
try:
    with open('bible_web_psalms_offline.json', 'r') as f:
        web_psalms = json.load(f)
    print(f"Loaded {len(web_psalms)} existing psalms")
except:
    web_psalms = {}
    print("Starting fresh")

# Download missing psalms
missing = [i for i in range(1, 151) if str(i) not in web_psalms]
print(f"Need to download {len(missing)} psalms")
print("="  * 60)

for psalm_num in missing:
    print(f"Psalm {psalm_num}...", end=' ', flush=True)
    verses = download_psalm(psalm_num)

    if verses:
        web_psalms[str(psalm_num)] = verses
        print(f"✓ ({len(verses)} verses)")

        # Save after each successful download
        with open('bible_web_psalms_offline.json', 'w', encoding='utf-8') as f:
            json.dump(web_psalms, f, indent=2, ensure_ascii=False)

        # Longer delay to avoid rate limiting
        time.sleep(2)
    else:
        print("✗ failed - waiting 30 seconds")
        time.sleep(30)

print("=" * 60)
print(f"Final count: {len(web_psalms)} psalms")
