// Infographic page interactivity
document.addEventListener('DOMContentLoaded', () => {
    const typeCards = document.querySelectorAll('.type-card');

    typeCards.forEach(card => {
        card.addEventListener('click', () => {
            const type = card.getAttribute('data-type');
            showTypeModal(type);
        });
    });
});

function showTypeModal(type) {
    const typeData = typesData[type];

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-button" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <div class="modal-header">
                <h2>${type} - ${typeData.name}</h2>
                <p class="modal-nickname">${typeData.nickname}</p>
            </div>
            <div class="modal-body">
                <p class="modal-description">${typeData.description}</p>

                <div class="modal-section">
                    <h3>Key Characteristics</h3>
                    <ul>
                        ${typeData.characteristics.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>

                <div class="modal-columns">
                    <div class="modal-section">
                        <h3>Strengths</h3>
                        <ul>
                            ${typeData.strengths.map(s => `<li>${s}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="modal-section">
                        <h3>Potential Blind Spots</h3>
                        <ul>
                            ${typeData.weaknesses.map(w => `<li>${w}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}
