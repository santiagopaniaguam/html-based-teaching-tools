# Typography Guide - Coffee Guide App

## Font Hierarchy

### 🎨 Design Philosophy
The typography system combines **classic serif fonts** with **modern sans-serif** typefaces to create a sophisticated yet approachable reading experience. Serif fonts evoke the traditional, artisanal nature of coffee culture, while sans-serif fonts provide clarity and contemporary appeal.

---

## Font Usage Map

### 📱 Header Section
```
Main Title (h1)
├─ Font: Playfair Display (800 weight)
├─ Purpose: Bold, luxurious display font
├─ Size: 2.5em (responsive)
└─ Letter-spacing: -0.5px (tighter for elegance)

Tagline
├─ Font: Crimson Text (400 weight, italic)
├─ Purpose: Classic, refined serif with character
├─ Size: 1.1em
└─ Letter-spacing: 0.3px
```

### 🧭 Navigation
```
Navigation Buttons
├─ Font: Poppins (600 weight)
├─ Purpose: Geometric, friendly, highly legible
├─ Size: 0.95em
└─ Letter-spacing: 0.2px

Control Buttons (Dark mode, Language)
├─ Font: Poppins (600 weight)
├─ Purpose: Consistent with navigation
└─ Letter-spacing: 0.3px
```

### 📄 Content Sections

```
Section Headers (h2)
├─ Font: Merriweather (700 weight)
├─ Purpose: Traditional serif, excellent readability
├─ Size: 2.2em
└─ Letter-spacing: -0.3px

Card Titles (h3)
├─ Font: Lora (600 weight)
├─ Purpose: Modern serif, perfect for subheadings
├─ Size: 1.5em
└─ Letter-spacing: -0.2px

Card Subheadings (h4)
├─ Font: Lora (600 weight)
├─ Purpose: Consistency with h3
└─ Size: 1.1em

Descriptions (italic paragraphs)
├─ Font: Crimson Text (italic)
├─ Purpose: Elegant, distinctive for quotes/descriptions
└─ Size: 1.05em
```

### 📝 Body Content

```
Body Text (p, general text)
├─ Font: Roboto (400 weight)
├─ Purpose: Neutral, highly readable for long-form content
├─ Line-height: 1.7 (comfortable reading)
└─ Size: 1em (base)

Instructions & Lists (ol, ul)
├─ Font: Roboto (400 weight)
├─ Purpose: Clear, systematic presentation
└─ Line-height: 1.7

Labels & Strong Text
├─ Font: Inter (600 weight)
├─ Purpose: Clean, modern for UI elements
└─ Letter-spacing: 0.3px
```

### 📊 Data & Tables

```
Table Headers (th)
├─ Font: Poppins (600 weight)
├─ Purpose: Strong, clear hierarchy
├─ Transform: uppercase
├─ Size: 0.85em
└─ Letter-spacing: 0.5px

Table Content (td)
├─ Font: Inter (regular)
├─ Purpose: Systematic, easy scanning
└─ Size: 0.95em
```

### 🔢 Technical Elements

```
Code & Formulas (code)
├─ Font: Fira Code (500 weight)
├─ Purpose: Optimized for code, includes ligatures
├─ Size: 0.9em
└─ Letter-spacing: -0.3px

Input Fields
├─ Font: Inter (400 weight)
├─ Purpose: Clean, familiar form input
└─ Size: Inherit

Buttons (all types)
├─ Font: Poppins (600 weight)
├─ Purpose: Consistent, action-oriented
└─ Letter-spacing: varies by context
```

### 🏷️ Specialized Content

```
Drink Names & Terms
├─ Font: Poppins (600 weight)
├─ Purpose: Standout, memorable
└─ Letter-spacing: 0.2-0.3px

Terminology Definitions (dt)
├─ Font: Poppins (700 weight)
├─ Purpose: Clear term identification
├─ Size: 1.05em
└─ Letter-spacing: 0.2px

Definitions (dd)
├─ Font: Roboto (regular)
├─ Purpose: Easy reading for explanations
└─ Size: 0.98em
```

---

## 🎯 Font Weights Used

| Font | Weights | Usage |
|------|---------|-------|
| Playfair Display | 800, 900 | Main title |
| Merriweather | 700 | Section headers |
| Lora | 600, 700 | Card titles, headings |
| Crimson Text | 400, 600 | Tagline, italics, descriptions |
| Inter | 400, 600, 700 | Labels, UI, tables |
| Poppins | 600, 700 | Buttons, navigation, terms |
| Roboto | 400 | Body text, lists |
| Fira Code | 500 | Code snippets |

---

## 📐 Typography Scale

```
Display (h1):     2.5em  → 2em (mobile)
Large (h2):       2.2em  → 1.8em (mobile)
Medium (h3):      1.5em  → 1.3em (mobile)
Small (h4):       1.1em
Body:             1em (16px base)
Small:            0.95em
Tiny:             0.85-0.9em
```

---

## 🌈 Fallback Stack

Every font includes robust fallbacks:

```css
Serif Stack:
- Playfair Display → Georgia → serif
- Merriweather → Georgia → serif
- Lora → Georgia → serif
- Crimson Text → Georgia → serif

Sans-Serif Stack:
- Inter → Roboto → -apple-system → BlinkMacSystemFont → "Segoe UI" → sans-serif
- Poppins → sans-serif
- Roboto → sans-serif

Monospace Stack:
- Fira Code → "Courier New" → monospace
```

---

## ♿ Accessibility Features

- **High contrast** ratios maintained across all fonts
- **Line-height 1.6-1.7** for comfortable reading
- **Letter-spacing** adjusted for optimal legibility
- **Responsive sizing** ensures readability on all devices
- **Fallback fonts** ensure content is always readable
- **Font weights** carefully chosen for clarity

---

## 🌐 Internationalization

All fonts support:
- **Latin Extended** (Spanish, Portuguese, French, etc.)
- **Common symbols** and punctuation
- **Numerals** in multiple styles

---

## ⚡ Performance

Fonts are loaded with:
- **Preconnect** to Google Fonts servers
- **Display=swap** parameter for immediate text rendering
- **Only required weights** loaded (not entire families)
- **Combined request** to minimize HTTP calls

Total fonts loaded: 8 families, ~15 weights
Estimated load size: ~150-200KB (cached after first visit)

---

## 🎨 Visual Rhythm

The typography creates distinct visual zones:
1. **Serif headings** = Authority, tradition, craftsmanship
2. **Sans-serif navigation** = Modern, functional, accessible
3. **Roboto body** = Neutral, readable, comfortable
4. **Monospace code** = Technical, precise, trustworthy

This hierarchy guides users naturally through the content while maintaining the coffee culture's blend of tradition and innovation.

---

*Typography is the voice of your design. We've chosen fonts that speak with authority, warmth, and clarity.*