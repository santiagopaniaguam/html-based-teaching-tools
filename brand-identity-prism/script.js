// Brand Identity Prism Suggestions Database
const suggestions = {
    physique: [
        "Premium materials and finishes",
        "Bold, modern design aesthetic",
        "Minimalist and clean appearance",
        "Vibrant and energetic colors",
        "Classic and timeless look",
        "Eco-friendly and sustainable materials",
        "High-tech and innovative features",
        "Handcrafted and artisanal quality",
        "Sleek and sophisticated packaging",
        "Robust and durable construction"
    ],
    personality: [
        "Adventurous and daring",
        "Warm and friendly",
        "Professional and trustworthy",
        "Creative and innovative",
        "Bold and confident",
        "Caring and compassionate",
        "Playful and fun-loving",
        "Sophisticated and elegant",
        "Authentic and honest",
        "Dynamic and energetic"
    ],
    culture: [
        "Innovation and progress",
        "Sustainability and environmental responsibility",
        "Excellence and quality",
        "Community and belonging",
        "Freedom and independence",
        "Tradition and heritage",
        "Diversity and inclusion",
        "Creativity and self-expression",
        "Integrity and transparency",
        "Empowerment and growth"
    ],
    relationship: [
        "Trusted advisor and partner",
        "Inspiring mentor and guide",
        "Close friend and companion",
        "Exclusive membership club",
        "Collaborative co-creator",
        "Supportive coach",
        "Expert consultant",
        "Fun and entertaining buddy",
        "Reliable family member",
        "Professional service provider"
    ],
    reflection: [
        "Young professionals seeking success",
        "Conscious consumers valuing sustainability",
        "Trend-setters and early adopters",
        "Families focused on quality time",
        "Adventurers and explorers",
        "Creative individuals and artists",
        "Health-conscious wellness seekers",
        "Luxury enthusiasts",
        "Tech-savvy innovators",
        "Community-oriented individuals"
    ],
    selfimage: [
        "I am sophisticated and discerning",
        "I am environmentally responsible",
        "I am ahead of the curve",
        "I am successful and accomplished",
        "I am authentic and genuine",
        "I am adventurous and bold",
        "I am caring and thoughtful",
        "I am creative and unique",
        "I am smart and informed",
        "I am part of something bigger"
    ]
};

let currentCategory = '';

function generateSuggestion(category) {
    currentCategory = category;
    const modal = document.getElementById('suggestionModal');
    const suggestionsDiv = document.getElementById('suggestions');

    // Get random 5 suggestions
    const categorySuggestions = suggestions[category];
    const randomSuggestions = getRandomItems(categorySuggestions, 5);

    // Clear previous suggestions
    suggestionsDiv.innerHTML = '';

    // Create suggestion items
    randomSuggestions.forEach(suggestion => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.textContent = suggestion;
        div.onclick = () => selectSuggestion(suggestion);
        suggestionsDiv.appendChild(div);
    });

    // Show modal
    modal.style.display = 'block';
}

function getRandomItems(array, count) {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function selectSuggestion(suggestion) {
    const textarea = document.getElementById(currentCategory);
    const currentValue = textarea.value.trim();

    if (currentValue) {
        textarea.value = currentValue + '\n' + suggestion;
    } else {
        textarea.value = suggestion;
    }

    closeModal();
}

function closeModal() {
    const modal = document.getElementById('suggestionModal');
    modal.style.display = 'none';
}

function savePrism() {
    const brandName = document.getElementById('brandName').value.trim() || 'Brand';
    const prismData = {
        brandName: document.getElementById('brandName').value,
        physique: document.getElementById('physique').value,
        personality: document.getElementById('personality').value,
        culture: document.getElementById('culture').value,
        relationship: document.getElementById('relationship').value,
        reflection: document.getElementById('reflection').value,
        selfimage: document.getElementById('selfimage').value,
        timestamp: new Date().toISOString()
    };

    // Save to localStorage
    localStorage.setItem('brandIdentityPrism', JSON.stringify(prismData));

    // Generate PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Colors
    const darkColor = [26, 26, 46];
    const goldColor = [212, 175, 55];
    const lightGray = [107, 114, 128];
    const white = [255, 255, 255];

    // Header
    doc.setFillColor(...darkColor);
    doc.rect(0, 0, 210, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('BRAND IDENTITY PRISM', 105, 15, { align: 'center' });

    doc.setFontSize(10);
    doc.setFont(undefined, 'italic');
    doc.text('by Jean-Noël Kapferer', 105, 25, { align: 'center' });

    // Brand Name Box
    doc.setFillColor(...darkColor);
    doc.roundedRect(40, 42, 130, 18, 3, 3, 'F');
    doc.setDrawColor(...goldColor);
    doc.setLineWidth(0.8);
    doc.roundedRect(40, 42, 130, 18, 3, 3, 'S');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text(brandName, 105, 54, { align: 'center' });

    // Legend
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');

    // External legend
    doc.setFillColor(...darkColor);
    doc.rect(25, 70, 6, 6, 'F');
    doc.setTextColor(0, 0, 0);
    doc.text('EXTERNAL', 35, 75);

    // Internal legend
    doc.setFillColor(...goldColor);
    doc.rect(110, 70, 6, 6, 'F');
    doc.setTextColor(0, 0, 0);
    doc.text('INTERNAL', 120, 75);

    // Prism Layout - Two columns with divider
    const leftX = 15;
    const rightX = 112;
    const columnWidth = 83;
    const boxHeight = 52;
    let yPos = 85;

    // Helper function to add a prism section
    function addPrismSection(x, y, title, badge, content, isExternal) {
        // Background
        doc.setFillColor(250, 250, 250);
        doc.roundedRect(x, y, columnWidth, boxHeight, 2, 2, 'F');

        // Left accent bar
        if (isExternal) {
            doc.setFillColor(...darkColor);
        } else {
            doc.setFillColor(...goldColor);
        }
        doc.roundedRect(x, y, 3, boxHeight, 2, 2, 'F');

        // Border
        doc.setDrawColor(...goldColor);
        doc.setLineWidth(0.3);
        doc.roundedRect(x, y, columnWidth, boxHeight, 2, 2, 'S');

        // Title
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(12);
        doc.setFont(undefined, 'bold');
        doc.text(title, x + 5, y + 7);

        // Badge
        if (isExternal) {
            doc.setFillColor(...darkColor);
        } else {
            doc.setFillColor(...goldColor);
        }
        doc.roundedRect(x + columnWidth - 28, y + 3, 24, 5, 2, 2, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(6);
        doc.setFont(undefined, 'bold');
        doc.text(badge, x + columnWidth - 16, y + 6.5, { align: 'center' });

        // Description
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(7);
        doc.setFont(undefined, 'italic');
        const descriptions = {
            'PHYSIQUE': 'Physical qualities and characteristics',
            'PERSONALITY': 'Character and attitude',
            'RELATIONSHIP': 'How the brand connects with customers',
            'CULTURE': 'Values and inspiration',
            'REFLECTION': 'Target audience image',
            'SELF-IMAGE': 'How customers see themselves'
        };
        doc.text(descriptions[title] || '', x + 5, y + 12);

        // Content box
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(x + 4, y + 16, columnWidth - 8, 32, 1, 1, 'F');
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(0.2);
        doc.roundedRect(x + 4, y + 16, columnWidth - 8, 32, 1, 1, 'S');

        // Content text
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(8);
        doc.setFont(undefined, 'normal');
        const lines = doc.splitTextToSize(content || '—', columnWidth - 12);
        doc.text(lines.slice(0, 6), x + 6, y + 21);
    }

    // Left Side Label - EXTERNAL
    doc.setFillColor(...darkColor);
    doc.roundedRect(leftX, yPos, columnWidth, 8, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    doc.text('EXTERNAL', leftX + columnWidth / 2, yPos + 5.5, { align: 'center' });

    // Right Side Label - INTERNAL
    doc.setFillColor(...goldColor);
    doc.roundedRect(rightX, yPos, columnWidth, 8, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.text('INTERNAL', rightX + columnWidth / 2, yPos + 5.5, { align: 'center' });

    yPos += 12;

    // Row 1 - Sender
    addPrismSection(leftX, yPos, 'PHYSIQUE', 'SENDER', prismData.physique, true);
    addPrismSection(rightX, yPos, 'PERSONALITY', 'SENDER', prismData.personality, false);

    yPos += boxHeight + 5;

    // Row 2 - Bridge
    addPrismSection(leftX, yPos, 'RELATIONSHIP', 'BRIDGE', prismData.relationship, true);
    addPrismSection(rightX, yPos, 'CULTURE', 'BRIDGE', prismData.culture, false);

    yPos += boxHeight + 5;

    // Row 3 - Receiver
    addPrismSection(leftX, yPos, 'REFLECTION', 'RECEIVER', prismData.reflection, true);
    addPrismSection(rightX, yPos, 'SELF-IMAGE', 'RECEIVER', prismData.selfimage, false);

    // Center divider line
    const dividerX = 105;
    doc.setDrawColor(...goldColor);
    doc.setLineWidth(0.8);
    doc.line(dividerX, 85, dividerX, yPos + boxHeight);

    // Center circle on divider
    doc.setFillColor(255, 255, 255);
    doc.circle(dividerX, 85 + (yPos + boxHeight - 85) / 2, 4, 'F');
    doc.setDrawColor(...goldColor);
    doc.setLineWidth(1);
    doc.circle(dividerX, 85 + (yPos + boxHeight - 85) / 2, 4, 'S');

    // Footer
    doc.setFontSize(7);
    doc.setTextColor(...lightGray);
    doc.setFont(undefined, 'normal');
    const date = new Date().toLocaleDateString();
    doc.text(`Generated on ${date}`, 105, 287, { align: 'center' });

    // Save PDF
    const fileName = brandName.toLowerCase().replace(/\s+/g, '-');
    doc.save(`${fileName}-identity-prism.pdf`);

    alert('Brand Identity Prism saved as PDF successfully!');
}

function clearAll() {
    if (confirm('Are you sure you want to clear all fields?')) {
        document.getElementById('brandName').value = '';
        document.getElementById('physique').value = '';
        document.getElementById('personality').value = '';
        document.getElementById('culture').value = '';
        document.getElementById('relationship').value = '';
        document.getElementById('reflection').value = '';
        document.getElementById('selfimage').value = '';
    }
}

// Load saved data on page load
window.onload = function() {
    const saved = localStorage.getItem('brandIdentityPrism');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('brandName').value = data.brandName || '';
        document.getElementById('physique').value = data.physique || '';
        document.getElementById('personality').value = data.personality || '';
        document.getElementById('culture').value = data.culture || '';
        document.getElementById('relationship').value = data.relationship || '';
        document.getElementById('reflection').value = data.reflection || '';
        document.getElementById('selfimage').value = data.selfimage || '';
    }
};

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('suggestionModal');
    if (event.target === modal) {
        closeModal();
    }
};
