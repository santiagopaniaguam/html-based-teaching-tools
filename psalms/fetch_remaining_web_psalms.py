#!/usr/bin/env python3
"""
Fetch the remaining WEB (World English Bible) translations for Psalms 103-150
Uses the same bible-api.com source that was used for Psalms 1-102
"""

import json
import time
import urllib.request
import urllib.error

def fetch_psalm_web(psalm_number):
    """Fetch a single psalm from bible-api.com in WEB translation"""
    url = f"https://bible-api.com/psalms+{psalm_number}?translation=web"

    try:
        with urllib.request.urlopen(url, timeout=10) as response:
            data = json.loads(response.read().decode())
            return data
    except urllib.error.HTTPError as e:
        print(f"HTTP Error fetching Psalm {psalm_number}: {e.code}")
        return None
    except Exception as e:
        print(f"Error fetching Psalm {psalm_number}: {e}")
        return None

def parse_psalm_data(api_response, psalm_number):
    """Parse the API response into our format"""
    if not api_response or 'verses' not in api_response:
        return None

    verses = []
    for verse_data in api_response['verses']:
        verses.append({
            'verse': verse_data['verse'],
            'text': verse_data['text'].strip()
        })

    return {
        'number': psalm_number,
        'verses': verses
    }

def main():
    print("Fetching WEB translations for Psalms 103-150...")
    print("=" * 60)

    web_psalms = {}

    for psalm_num in range(103, 151):
        print(f"Fetching Psalm {psalm_num}...", end=' ')

        api_data = fetch_psalm_web(psalm_num)
        if api_data:
            psalm_data = parse_psalm_data(api_data, psalm_num)
            if psalm_data:
                web_psalms[psalm_num] = psalm_data['verses']
                print(f"✓ ({len(psalm_data['verses'])} verses)")
            else:
                print("✗ (parse failed)")
        else:
            print("✗ (fetch failed)")

        # Be nice to the API - small delay between requests
        time.sleep(0.5)

    # Save to file
    output_file = 'web_psalms_103_150.json'
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(web_psalms, f, indent=2, ensure_ascii=False)

    print("=" * 60)
    print(f"Successfully fetched {len(web_psalms)} psalms")
    print(f"Saved to {output_file}")

    return web_psalms

if __name__ == '__main__':
    main()
