// Results page logic
document.addEventListener('DOMContentLoaded', () => {
    const type = sessionStorage.getItem('mbtiType');
    const scores = JSON.parse(sessionStorage.getItem('mbtiScores'));

    if (!type || !scores) {
        // No results available, redirect to test
        window.location.href = 'index.html';
        return;
    }

    displayResults(type, scores);
});

function displayResults(type, scores) {
    const typeData = typesData[type];

    // Display type badge
    document.getElementById('typeBadge').textContent = type;

    // Display type name
    document.getElementById('typeName').textContent = typeData.name;

    // Display description
    document.getElementById('typeDescription').textContent = typeData.description;

    // Display dimension breakdown
    displayDimensionBreakdown(type, scores);

    // Display characteristics
    const charList = document.getElementById('characteristicsList');
    typeData.characteristics.forEach(char => {
        const li = document.createElement('li');
        li.textContent = char;
        charList.appendChild(li);
    });

    // Display strengths
    const strengthsList = document.getElementById('strengthsList');
    typeData.strengths.forEach(strength => {
        const li = document.createElement('li');
        li.textContent = strength;
        strengthsList.appendChild(li);
    });

    // Display weaknesses
    const weaknessesList = document.getElementById('weaknessesList');
    typeData.weaknesses.forEach(weakness => {
        const li = document.createElement('li');
        li.textContent = weakness;
        weaknessesList.appendChild(li);
    });
}

function displayDimensionBreakdown(type, scores) {
    const container = document.getElementById('dimensionsBreakdown');

    const dimensions = [
        {
            name: 'Energy Direction',
            pair: ['E', 'I'],
            labels: ['Extraversion', 'Introversion']
        },
        {
            name: 'Information Gathering',
            pair: ['S', 'N'],
            labels: ['Sensing', 'Intuition']
        },
        {
            name: 'Decision Making',
            pair: ['T', 'F'],
            labels: ['Thinking', 'Feeling']
        },
        {
            name: 'Lifestyle Approach',
            pair: ['J', 'P'],
            labels: ['Judging', 'Perceiving']
        }
    ];

    dimensions.forEach((dimension, index) => {
        const [left, right] = dimension.pair;
        const [leftLabel, rightLabel] = dimension.labels;
        const leftScore = scores[left];
        const rightScore = scores[right];
        const total = leftScore + rightScore;
        const leftPercent = (leftScore / total) * 100;
        const rightPercent = (rightScore / total) * 100;

        const preferredLetter = type[index];
        const preferredLabel = preferredLetter === left ? leftLabel : rightLabel;

        const dimensionDiv = document.createElement('div');
        dimensionDiv.className = 'dimension-breakdown';
        dimensionDiv.innerHTML = `
            <div class="dimension-header">
                <span class="dimension-name">${dimension.name}</span>
                <span class="dimension-result">${preferredLetter} - ${preferredLabel}</span>
            </div>
            <div class="dimension-bar">
                <div class="dimension-bar-left" style="width: ${leftPercent}%">
                    <span>${leftLabel} ${leftPercent.toFixed(0)}%</span>
                </div>
                <div class="dimension-bar-right" style="width: ${rightPercent}%">
                    <span>${rightLabel} ${rightPercent.toFixed(0)}%</span>
                </div>
            </div>
        `;

        container.appendChild(dimensionDiv);
    });
}

// Download results functionality
function downloadResults() {
    const type = sessionStorage.getItem('mbtiType');
    const scores = JSON.parse(sessionStorage.getItem('mbtiScores'));

    if (!type || !scores) {
        alert('No results available to download.');
        return;
    }

    const typeData = typesData[type];

    // Calculate dimension percentages
    const dimensions = [
        { name: 'Energy Direction', pair: ['E', 'I'], labels: ['Extraversion', 'Introversion'] },
        { name: 'Information Gathering', pair: ['S', 'N'], labels: ['Sensing', 'Intuition'] },
        { name: 'Decision Making', pair: ['T', 'F'], labels: ['Thinking', 'Feeling'] },
        { name: 'Lifestyle Approach', pair: ['J', 'P'], labels: ['Judging', 'Perceiving'] }
    ];

    let dimensionText = '';
    dimensions.forEach((dimension, index) => {
        const [left, right] = dimension.pair;
        const [leftLabel, rightLabel] = dimension.labels;
        const leftScore = scores[left];
        const rightScore = scores[right];
        const total = leftScore + rightScore;
        const leftPercent = ((leftScore / total) * 100).toFixed(0);
        const rightPercent = ((rightScore / total) * 100).toFixed(0);
        const preferredLetter = type[index];
        const preferredLabel = preferredLetter === left ? leftLabel : rightLabel;

        dimensionText += `\n${dimension.name}: ${preferredLetter} - ${preferredLabel}\n`;
        dimensionText += `  ${leftLabel}: ${leftPercent}% | ${rightLabel}: ${rightPercent}%\n`;
    });

    // Create formatted text content
    const content = `
╔════════════════════════════════════════════════════════════════════════╗
║                    MBTI PERSONALITY TEST RESULTS                       ║
╚════════════════════════════════════════════════════════════════════════╝

YOUR PERSONALITY TYPE: ${type}
${typeData.name} (${typeData.nickname})

═══════════════════════════════════════════════════════════════════════════

DESCRIPTION:
${typeData.description}

═══════════════════════════════════════════════════════════════════════════

YOUR PREFERENCES:
${dimensionText}

═══════════════════════════════════════════════════════════════════════════

KEY CHARACTERISTICS:
${typeData.characteristics.map((c, i) => `  ${i + 1}. ${c}`).join('\n')}

═══════════════════════════════════════════════════════════════════════════

STRENGTHS:
${typeData.strengths.map((s, i) => `  ✓ ${s}`).join('\n')}

═══════════════════════════════════════════════════════════════════════════

POTENTIAL BLIND SPOTS:
${typeData.weaknesses.map((w, i) => `  • ${w}`).join('\n')}

═══════════════════════════════════════════════════════════════════════════

IMPORTANT NOTES:
• The MBTI measures preferences, not abilities or maturity
• Your results indicate natural inclinations, not absolute traits
• You can develop skills in all areas, regardless of type
• Context matters - you may behave differently in different situations
• Personality is fluid and can evolve over time

═══════════════════════════════════════════════════════════════════════════

Generated: ${new Date().toLocaleString()}
Source: MBTI Personality Test Web Application
Website: https://github.com/yourusername/mbti-test

═══════════════════════════════════════════════════════════════════════════
`;

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MBTI-Results-${type}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
