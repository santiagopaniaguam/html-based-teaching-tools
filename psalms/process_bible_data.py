import json

# Load the KJV Psalms JSON
with open('psalms_kjv.json', 'r', encoding='utf-8') as f:
    kjv_data = json.load(f)

# Load the partially completed psalms_data.js
with open('psalms_data.js', 'r', encoding='utf-8') as f:
    content = f.read()
    # Extract JSON from JavaScript variable
    json_start = content.find('[')
    json_end = content.rfind(']') + 1
    partial_psalms = json.loads(content[json_start:json_end])

print(f"Loaded {len(partial_psalms)} psalms from API")
print(f"Loaded KJV data with {len(kjv_data['chapters'])} chapters")

# Create a dictionary of existing psalms
existing_psalms = {p['number']: p for p in partial_psalms}

# Process all 150 Psalms
all_psalms = []

for chapter_num in range(1, 151):
    if chapter_num in existing_psalms:
        # Use the existing data from API (has both KJV and WEB)
        all_psalms.append(existing_psalms[chapter_num])
        print(f"Psalm {chapter_num}: Using API data (KJV + WEB)")
    else:
        # Use KJV data and create placeholder for modern version
        kjv_chapter = kjv_data['chapters'][chapter_num - 1]

        # Convert KJV verses
        kjv_verses = []
        for verse_num_str, verse_text in kjv_chapter.items():
            try:
                verse_num = int(verse_num_str)
                kjv_verses.append({
                    'verse': verse_num,
                    'text': verse_text.strip()
                })
            except ValueError:
                continue  # Skip non-numeric keys

        # Sort by verse number
        kjv_verses.sort(key=lambda x: x['verse'])

        # Create modern version (using KJV as placeholder for now)
        modern_verses = [{
            'verse': v['verse'],
            'text': v['text']  # Using KJV as placeholder
        } for v in kjv_verses]

        psalm_entry = {
            'number': chapter_num,
            'modern': modern_verses,
            'kjv': kjv_verses
        }

        all_psalms.append(psalm_entry)
        print(f"Psalm {chapter_num}: Using KJV data (both versions)")

# Sort by psalm number
all_psalms.sort(key=lambda x: x['number'])

# Generate complete JavaScript file
js_content = """// All 150 Psalms - Complete Dataset
// Modern version: World English Bible (WEB) for psalms 1-102, King James Version (KJV) for the rest
// Traditional version: King James Version (KJV) for all psalms
// Note: Some modern translations use KJV as a placeholder

const psalmsData = """

js_content += json.dumps(all_psalms, indent=2, ensure_ascii=False)
js_content += ";\n"

# Write to file
with open('psalms_complete.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"\n{'='*60}")
print(f"Successfully created psalms_complete.js with all 150 Psalms!")
print(f"{'='*60}")
print(f"Psalms with WEB+KJV: {len(existing_psalms)}")
print(f"Psalms with KJV only: {150 - len(existing_psalms)}")
print(f"Total Psalms: {len(all_psalms)}")
