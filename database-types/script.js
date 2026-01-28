// Navigation functionality
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.content-section');

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetSection = button.dataset.section;

        // Update active states
        navButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        sections.forEach(section => section.classList.remove('active'));
        document.getElementById(targetSection).classList.add('active');
    });
});

// Learn more buttons in overview
const learnMoreButtons = document.querySelectorAll('.learn-more');

learnMoreButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetSection = button.dataset.target;

        // Find and click the corresponding nav button
        const targetNavBtn = document.querySelector(`[data-section="${targetSection}"]`);
        if (targetNavBtn) {
            targetNavBtn.click();
        }
    });
});

// Schema Designer functionality
let entities = [];
let entityIdCounter = 0;
let draggedElement = null;
let offsetX = 0;
let offsetY = 0;

const designerType = document.getElementById('designer-type');
const addEntityBtn = document.getElementById('add-entity-btn');
const clearDesignerBtn = document.getElementById('clear-designer-btn');
const exportSchemaBtn = document.getElementById('export-schema-btn');
const designerCanvas = document.getElementById('designer-canvas');
const schemaCode = document.getElementById('schema-code');

addEntityBtn.addEventListener('click', () => {
    const placeholder = designerCanvas.querySelector('.placeholder-text');
    if (placeholder) {
        placeholder.remove();
    }

    const dbType = designerType.value;
    const entityName = dbType === 'relational' ? 'NewTable' :
                      dbType === 'document' ? 'NewCollection' : 'NewKey';

    const entity = {
        id: entityIdCounter++,
        name: entityName,
        type: dbType,
        fields: [
            { name: 'id', type: 'INT' }
        ],
        x: Math.random() * (designerCanvas.offsetWidth - 250),
        y: Math.random() * (designerCanvas.offsetHeight - 200)
    };

    entities.push(entity);
    renderEntity(entity);
    updateSchemaCode();
});

function renderEntity(entity) {
    const entityBox = document.createElement('div');
    entityBox.className = 'entity-box';
    entityBox.dataset.entityId = entity.id;
    entityBox.style.left = entity.x + 'px';
    entityBox.style.top = entity.y + 'px';

    const header = document.createElement('div');
    header.className = 'entity-header';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'entity-name';
    nameInput.value = entity.name;
    nameInput.addEventListener('input', (e) => {
        entity.name = e.target.value;
        updateSchemaCode();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-entity';
    deleteBtn.textContent = 'X';
    deleteBtn.addEventListener('click', () => {
        entities = entities.filter(e => e.id !== entity.id);
        entityBox.remove();
        updateSchemaCode();
    });

    header.appendChild(nameInput);
    header.appendChild(deleteBtn);

    const fieldsContainer = document.createElement('div');
    fieldsContainer.className = 'entity-fields';

    entity.fields.forEach((field, index) => {
        fieldsContainer.appendChild(createFieldElement(entity, field, index));
    });

    const addFieldBtn = document.createElement('button');
    addFieldBtn.className = 'add-field';
    addFieldBtn.textContent = '+ Add Field';
    addFieldBtn.addEventListener('click', () => {
        const newField = {
            name: 'newField',
            type: entity.type === 'relational' ? 'VARCHAR(50)' : 'String'
        };
        entity.fields.push(newField);
        fieldsContainer.insertBefore(
            createFieldElement(entity, newField, entity.fields.length - 1),
            addFieldBtn
        );
        updateSchemaCode();
    });

    fieldsContainer.appendChild(addFieldBtn);

    entityBox.appendChild(header);
    entityBox.appendChild(fieldsContainer);

    // Make draggable
    header.addEventListener('mousedown', startDrag);

    designerCanvas.appendChild(entityBox);
}

function createFieldElement(entity, field, index) {
    const fieldItem = document.createElement('div');
    fieldItem.className = 'field-item';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.value = field.name;
    nameInput.placeholder = 'Field name';
    nameInput.addEventListener('input', (e) => {
        field.name = e.target.value;
        updateSchemaCode();
    });

    const typeInput = document.createElement('input');
    typeInput.type = 'text';
    typeInput.value = field.type;
    typeInput.placeholder = 'Type';
    typeInput.addEventListener('input', (e) => {
        field.type = e.target.value;
        updateSchemaCode();
    });

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-field';
    removeBtn.textContent = 'X';
    removeBtn.addEventListener('click', () => {
        entity.fields.splice(index, 1);
        fieldItem.remove();
        updateSchemaCode();
    });

    fieldItem.appendChild(nameInput);
    fieldItem.appendChild(typeInput);
    fieldItem.appendChild(removeBtn);

    return fieldItem;
}

function startDrag(e) {
    draggedElement = e.target.closest('.entity-box');
    const rect = draggedElement.getBoundingClientRect();
    const canvasRect = designerCanvas.getBoundingClientRect();

    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
}

function drag(e) {
    if (!draggedElement) return;

    const canvasRect = designerCanvas.getBoundingClientRect();
    let x = e.clientX - canvasRect.left - offsetX;
    let y = e.clientY - canvasRect.top - offsetY;

    // Keep within bounds
    x = Math.max(0, Math.min(x, canvasRect.width - draggedElement.offsetWidth));
    y = Math.max(0, Math.min(y, canvasRect.height - draggedElement.offsetHeight));

    draggedElement.style.left = x + 'px';
    draggedElement.style.top = y + 'px';

    // Update entity position
    const entityId = parseInt(draggedElement.dataset.entityId);
    const entity = entities.find(e => e.id === entityId);
    if (entity) {
        entity.x = x;
        entity.y = y;
    }
}

function stopDrag() {
    draggedElement = null;
    document.removeEventListener('mousemove', drag);
    document.removeEventListener('mouseup', stopDrag);
}

clearDesignerBtn.addEventListener('click', () => {
    if (entities.length > 0 && confirm('Clear all entities?')) {
        entities = [];
        designerCanvas.innerHTML = '<div class="placeholder-text">Click "Add Table/Collection" to start designing</div>';
        updateSchemaCode();
    }
});

exportSchemaBtn.addEventListener('click', () => {
    const code = schemaCode.textContent;
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `schema_${designerType.value}.txt`;
    a.click();
    URL.revokeObjectURL(url);
});

designerType.addEventListener('change', () => {
    entities.forEach(entity => {
        entity.type = designerType.value;
    });
    updateSchemaCode();
});

function updateSchemaCode() {
    if (entities.length === 0) {
        schemaCode.textContent = '// Your schema will appear here';
        return;
    }

    const dbType = designerType.value;
    let code = '';

    if (dbType === 'relational') {
        entities.forEach(entity => {
            code += `CREATE TABLE ${entity.name} (\n`;
            entity.fields.forEach((field, index) => {
                code += `    ${field.name} ${field.type}`;
                if (index < entity.fields.length - 1) code += ',';
                code += '\n';
            });
            code += ');\n\n';
        });
    } else if (dbType === 'document') {
        entities.forEach(entity => {
            code += `// ${entity.name} Collection\n`;
            code += '{\n';
            entity.fields.forEach((field, index) => {
                const exampleValue = getExampleValue(field.type);
                code += `    "${field.name}": ${exampleValue}`;
                if (index < entity.fields.length - 1) code += ',';
                code += '\n';
            });
            code += '}\n\n';
        });
    } else if (dbType === 'keyvalue') {
        entities.forEach(entity => {
            code += `// ${entity.name} Keys\n`;
            entity.fields.forEach(field => {
                const exampleValue = getExampleValue(field.type);
                code += `"${entity.name.toLowerCase()}:id:${field.name}" => ${exampleValue}\n`;
            });
            code += '\n';
        });
    }

    schemaCode.textContent = code;
}

function getExampleValue(type) {
    const typeLower = type.toLowerCase();
    if (typeLower.includes('int') || typeLower.includes('number')) return '123';
    if (typeLower.includes('bool')) return 'true';
    if (typeLower.includes('date')) return '"2025-01-15"';
    if (typeLower.includes('array')) return '[]';
    if (typeLower.includes('object')) return '{}';
    return '"example"';
}

// Decision helper in compare section
const decisionButtons = document.querySelectorAll('.decision-btn');
const recommendation = document.getElementById('recommendation');

const recommendations = {
    structured: {
        title: 'Recommended: Relational Database (SQL)',
        description: 'For structured data with well-defined relationships, relational databases are the best choice. They provide strong data integrity, ACID transactions, and powerful querying capabilities with JOINs.',
        examples: 'Perfect for: E-commerce platforms, banking systems, inventory management, CRM applications.',
        database: 'Use PostgreSQL or MySQL for robust, production-ready solutions.'
    },
    flexible: {
        title: 'Recommended: Document Database',
        description: 'Document databases like MongoDB offer flexible schemas that evolve with your application. They are excellent for rapid development and handling diverse data structures.',
        examples: 'Perfect for: Content management systems, user profiles, product catalogs, real-time analytics.',
        database: 'Use MongoDB or CouchDB for flexible, scalable document storage.'
    },
    speed: {
        title: 'Recommended: Key-Value Store',
        description: 'Key-value stores provide the fastest possible lookups and are ideal for caching and session management. They sacrifice query complexity for raw speed.',
        examples: 'Perfect for: Caching layers, session storage, shopping carts, rate limiting, real-time leaderboards.',
        database: 'Use Redis for in-memory speed or DynamoDB for distributed persistence.'
    },
    connections: {
        title: 'Recommended: Graph Database',
        description: 'Graph databases excel at managing and querying highly connected data. They make relationship queries that would be complex in SQL simple and performant.',
        examples: 'Perfect for: Social networks, recommendation engines, fraud detection, knowledge graphs, network topology.',
        database: 'Use Neo4j for a mature graph database solution with powerful query capabilities.'
    }
};

decisionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const need = button.dataset.need;
        const rec = recommendations[need];

        recommendation.innerHTML = `
            <h4>${rec.title}</h4>
            <p><strong>Why?</strong> ${rec.description}</p>
            <p><strong>Use Cases:</strong> ${rec.examples}</p>
            <p><strong>Suggestion:</strong> ${rec.database}</p>
        `;

        recommendation.classList.add('show');

        // Smooth scroll to recommendation
        recommendation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
});

// Initialize
updateSchemaCode();

// Add some visual flair to database cards
const dbCards = document.querySelectorAll('.db-card');
dbCards.forEach(card => {
    card.addEventListener('click', () => {
        const target = card.querySelector('.learn-more').dataset.target;
        const targetNavBtn = document.querySelector(`[data-section="${target}"]`);
        if (targetNavBtn) {
            targetNavBtn.click();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// Prevent card click when clicking learn more button
learnMoreButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

console.log('Database Types Learning Hub initialized!');
console.log('Features: Interactive learning, schema designer, comparison tools');
