// Comprehensive system types database
const systems = [
    // Computer Systems
    {
        id: 1,
        name: "Operating System",
        category: "computer",
        description: "Software that manages computer hardware and software resources, providing common services for programs.",
        tags: ["Software", "Management", "Interface"],
        details: {
            definition: "An operating system (OS) is system software that acts as an intermediary between computer hardware and the user. It manages all hardware and software resources, providing a stable and consistent environment for applications to run.",
            keyComponents: [
                "Kernel - Core component managing system resources",
                "Process Management - Handles program execution",
                "Memory Management - Allocates and tracks memory usage",
                "File System - Organizes and stores data",
                "Device Drivers - Interfaces with hardware components",
                "User Interface - Shell or GUI for user interaction"
            ],
            examples: "Windows, macOS, Linux, Android, iOS",
            characteristics: [
                "Multitasking capability",
                "Resource allocation and scheduling",
                "Security and access control",
                "Error detection and handling"
            ]
        }
    },
    {
        id: 2,
        name: "Database System",
        category: "computer",
        description: "Organized collection of structured data stored electronically with mechanisms for querying and managing data.",
        tags: ["Data", "Storage", "Query"],
        details: {
            definition: "A database system is an integrated collection of data and software that allows for the efficient storage, retrieval, modification, and management of information. It provides structured organization and ensures data integrity, security, and concurrent access.",
            keyComponents: [
                "Data Storage Engine - Physical data organization",
                "Query Processor - Interprets and executes queries",
                "Transaction Manager - Ensures ACID properties",
                "Schema - Defines data structure and relationships",
                "Index System - Optimizes data retrieval",
                "Security Layer - Controls access permissions"
            ],
            examples: "MySQL, PostgreSQL, MongoDB, Oracle Database, Redis",
            characteristics: [
                "Data persistence and durability",
                "Concurrent access management",
                "Query optimization",
                "Backup and recovery mechanisms"
            ]
        }
    },
    {
        id: 3,
        name: "Distributed System",
        category: "computer",
        description: "Multiple autonomous computers that communicate through a network to achieve a common goal.",
        tags: ["Network", "Scalability", "Coordination"],
        details: {
            definition: "A distributed system consists of multiple independent computers that appear to users as a single coherent system. These computers coordinate their actions by passing messages over a network, working together to solve problems that would be difficult or impossible for a single computer.",
            keyComponents: [
                "Network Infrastructure - Communication channels",
                "Distributed Algorithms - Coordination logic",
                "Consensus Mechanisms - Agreement protocols",
                "Load Balancers - Traffic distribution",
                "Replication Systems - Data redundancy",
                "Fault Tolerance Mechanisms - Error handling"
            ],
            examples: "Google's infrastructure, Blockchain networks, Apache Kafka, Kubernetes clusters",
            characteristics: [
                "No shared memory or clock",
                "Concurrent execution",
                "Independent failure modes",
                "Geographic distribution capability"
            ]
        }
    },
    {
        id: 4,
        name: "File System",
        category: "computer",
        description: "Method for storing and organizing computer files and data for easy retrieval and management.",
        tags: ["Storage", "Organization", "Hierarchy"],
        details: {
            definition: "A file system controls how data is stored, organized, and retrieved on storage devices. It provides a hierarchical structure and naming conventions that allow users and applications to access files efficiently while managing storage space and permissions.",
            keyComponents: [
                "Directory Structure - Hierarchical organization",
                "File Metadata - Attributes and properties",
                "Allocation Tables - Track used/free space",
                "Access Control Lists - Permission management",
                "Journal - Transaction logging",
                "Cache - Performance optimization"
            ],
            examples: "NTFS, ext4, APFS, FAT32, ZFS",
            characteristics: [
                "Hierarchical directory structure",
                "File naming conventions",
                "Access permissions and ownership",
                "Space allocation strategies"
            ]
        }
    },

    // Biological Systems
    {
        id: 5,
        name: "Circulatory System",
        category: "biological",
        description: "Network of blood vessels that circulates blood throughout the body, delivering nutrients and oxygen.",
        tags: ["Organs", "Transport", "Health"],
        details: {
            definition: "The circulatory system is a closed-loop biological system that transports blood, nutrients, oxygen, hormones, and cellular waste throughout the body. It consists of the heart, blood vessels, and blood, working together to maintain homeostasis.",
            keyComponents: [
                "Heart - Muscular pump driving blood flow",
                "Arteries - Carry oxygenated blood from heart",
                "Veins - Return deoxygenated blood to heart",
                "Capillaries - Exchange gases and nutrients",
                "Blood - Transport medium with cells and plasma",
                "Valves - Ensure unidirectional flow"
            ],
            examples: "Human cardiovascular system, mammalian circulation, amphibian double circulation",
            characteristics: [
                "Continuous circulation cycle",
                "Pressure-driven flow",
                "Adaptive to metabolic demands",
                "Self-regulating mechanisms"
            ]
        }
    },
    {
        id: 6,
        name: "Nervous System",
        category: "biological",
        description: "Complex network of neurons that coordinates actions and transmits signals throughout the body.",
        tags: ["Brain", "Signals", "Coordination"],
        details: {
            definition: "The nervous system is a highly organized biological network responsible for receiving sensory input, processing information, and coordinating responses. It enables communication between different body parts and allows organisms to respond to their environment.",
            keyComponents: [
                "Central Nervous System - Brain and spinal cord",
                "Peripheral Nervous System - Nerves throughout body",
                "Neurons - Electrical signal transmission cells",
                "Synapses - Connection points between neurons",
                "Neurotransmitters - Chemical messengers",
                "Sensory Receptors - Detect environmental stimuli"
            ],
            examples: "Human brain and nerves, vertebrate nervous systems, insect nerve cords",
            characteristics: [
                "Electrochemical signal transmission",
                "Rapid response capability",
                "Plasticity and learning ability",
                "Hierarchical organization"
            ]
        }
    },
    {
        id: 7,
        name: "Immune System",
        category: "biological",
        description: "Defensive system that protects organisms from infections, diseases, and foreign substances.",
        tags: ["Defense", "Protection", "Cells"],
        details: {
            definition: "The immune system is a complex network of cells, tissues, and organs that work together to defend the body against harmful pathogens, recognize and eliminate abnormal cells, and maintain overall health through both innate and adaptive responses.",
            keyComponents: [
                "White Blood Cells - Primary defense cells",
                "Antibodies - Protein markers for pathogens",
                "Lymphatic System - Fluid circulation network",
                "Bone Marrow - Immune cell production",
                "Thymus - T-cell maturation",
                "Spleen - Filters blood and stores immune cells"
            ],
            examples: "Mammalian adaptive immunity, innate immune responses, vaccination-induced immunity",
            characteristics: [
                "Self/non-self recognition",
                "Memory of past infections",
                "Coordinated cellular responses",
                "Continuous surveillance"
            ]
        }
    },
    {
        id: 8,
        name: "Digestive System",
        category: "biological",
        description: "Series of organs that break down food, absorb nutrients, and eliminate waste from the body.",
        tags: ["Metabolism", "Nutrition", "Organs"],
        details: {
            definition: "The digestive system is a biological processing system that converts food into nutrients and energy. It mechanically and chemically breaks down food, absorbs nutrients into the bloodstream, and eliminates indigestible waste.",
            keyComponents: [
                "Mouth - Mechanical breakdown and saliva",
                "Stomach - Acid digestion and protein breakdown",
                "Small Intestine - Nutrient absorption",
                "Large Intestine - Water absorption and waste formation",
                "Liver - Bile production and metabolism",
                "Pancreas - Digestive enzymes and hormones"
            ],
            examples: "Human gastrointestinal tract, ruminant multi-stomach system, bird crop and gizzard",
            characteristics: [
                "Sequential processing stages",
                "Enzyme-mediated breakdown",
                "Selective absorption",
                "Muscular movement (peristalsis)"
            ]
        }
    },

    // Social Systems
    {
        id: 9,
        name: "Legal System",
        category: "social",
        description: "Framework of rules, regulations, and institutions that govern behavior and resolve disputes in society.",
        tags: ["Law", "Justice", "Governance"],
        details: {
            definition: "A legal system is a comprehensive framework of laws, procedures, and institutions designed to maintain order, protect rights, resolve conflicts, and administer justice in society. It provides predictable rules and consequences for behavior.",
            keyComponents: [
                "Legislative Bodies - Create and amend laws",
                "Courts - Interpret and apply laws",
                "Law Enforcement - Ensure compliance",
                "Legal Codes - Written laws and statutes",
                "Legal Professionals - Lawyers and judges",
                "Corrections System - Punishment and rehabilitation"
            ],
            examples: "Common law (US, UK), civil law (France, Germany), religious law (Sharia), customary law",
            characteristics: [
                "Formal rules and procedures",
                "Dispute resolution mechanisms",
                "Enforcement authority",
                "Hierarchical court structure"
            ]
        }
    },
    {
        id: 10,
        name: "Education System",
        category: "social",
        description: "Structured approach to teaching, learning, and knowledge transmission across generations.",
        tags: ["Learning", "Knowledge", "Development"],
        details: {
            definition: "An education system is an organized structure designed to facilitate learning and knowledge transmission. It includes institutions, curricula, teaching methodologies, and assessment practices that prepare individuals for participation in society.",
            keyComponents: [
                "Educational Institutions - Schools and universities",
                "Curriculum - Structured learning content",
                "Teachers and Educators - Knowledge facilitators",
                "Assessment Systems - Evaluation methods",
                "Administrative Bodies - Policy and oversight",
                "Learning Resources - Materials and technology"
            ],
            examples: "K-12 public education, higher education systems, vocational training, online learning platforms",
            characteristics: [
                "Progressive learning stages",
                "Standardized curricula",
                "Credentialing and certification",
                "Socialization function"
            ]
        }
    },
    {
        id: 11,
        name: "Political System",
        category: "social",
        description: "Organized structure for governance, decision-making, and power distribution in society.",
        tags: ["Government", "Power", "Policy"],
        details: {
            definition: "A political system defines how governmental power is organized, distributed, and exercised within a society. It establishes processes for decision-making, leadership selection, policy implementation, and conflict resolution at the societal level.",
            keyComponents: [
                "Government Institutions - Executive, legislative, judicial",
                "Political Parties - Organized political groups",
                "Electoral Systems - Voting and representation",
                "Constitution - Fundamental governing principles",
                "Bureaucracy - Administrative apparatus",
                "Civil Society - Non-governmental organizations"
            ],
            examples: "Democracy (representative, direct), autocracy, monarchy, parliamentary systems, federal systems",
            characteristics: [
                "Authority structure",
                "Decision-making processes",
                "Power distribution mechanisms",
                "Citizen participation levels"
            ]
        }
    },
    {
        id: 12,
        name: "Healthcare System",
        category: "social",
        description: "Organization of people, institutions, and resources to deliver health services to populations.",
        tags: ["Medicine", "Public Health", "Services"],
        details: {
            definition: "A healthcare system is a coordinated network of organizations, professionals, and resources designed to deliver medical care, prevent disease, promote health, and manage illness within a population. It encompasses financing, delivery, and regulation of health services.",
            keyComponents: [
                "Healthcare Providers - Doctors, nurses, hospitals",
                "Insurance/Payment Systems - Financing mechanisms",
                "Pharmaceutical Industry - Drug development and distribution",
                "Public Health Agencies - Disease prevention and monitoring",
                "Medical Technology - Diagnostic and treatment equipment",
                "Regulatory Bodies - Standards and oversight"
            ],
            examples: "Single-payer systems (NHS), multi-payer insurance (US), socialized medicine (Cuba), hybrid systems",
            characteristics: [
                "Preventive and curative services",
                "Access and equity considerations",
                "Quality assurance mechanisms",
                "Resource allocation strategies"
            ]
        }
    },

    // Mechanical Systems
    {
        id: 13,
        name: "Hydraulic System",
        category: "mechanical",
        description: "Uses pressurized fluid to generate, control, and transmit power through machinery.",
        tags: ["Fluid", "Power", "Pressure"],
        details: {
            definition: "A hydraulic system uses incompressible fluids (typically oil) under pressure to transmit force and motion. Based on Pascal's principle, it can multiply force and provide precise control over movement in mechanical applications.",
            keyComponents: [
                "Hydraulic Pump - Pressurizes fluid",
                "Hydraulic Cylinders - Convert fluid pressure to linear motion",
                "Control Valves - Regulate flow and direction",
                "Hydraulic Fluid - Transmission medium",
                "Reservoir - Stores fluid",
                "Filters and Coolers - Maintain fluid quality"
            ],
            examples: "Excavator arms, aircraft landing gear, car braking systems, hydraulic presses",
            characteristics: [
                "High force multiplication",
                "Smooth and precise control",
                "Self-lubricating components",
                "Compact power transmission"
            ]
        }
    },
    {
        id: 14,
        name: "Mechanical Transmission System",
        category: "mechanical",
        description: "Transfers rotational power and motion from one part of a machine to another.",
        tags: ["Gears", "Motion", "Transfer"],
        details: {
            definition: "A mechanical transmission system transfers mechanical power from an engine or motor to driven components, often changing speed, torque, or direction of rotation. It enables machines to operate efficiently across varying conditions.",
            keyComponents: [
                "Gears - Toothed wheels for power transfer",
                "Shafts - Rotating power transmission members",
                "Clutches - Engage/disengage power flow",
                "Bearings - Reduce friction in rotating parts",
                "Couplings - Connect shaft segments",
                "Belts or Chains - Flexible power transmission"
            ],
            examples: "Car transmissions, bicycle gear systems, industrial gearboxes, wind turbine drivetrains",
            characteristics: [
                "Variable speed ratios",
                "Torque multiplication",
                "Direction reversal capability",
                "Mechanical advantage"
            ]
        }
    },
    {
        id: 15,
        name: "Pneumatic System",
        category: "mechanical",
        description: "Uses compressed air or gas to generate motion and force in mechanical devices.",
        tags: ["Air", "Compression", "Automation"],
        details: {
            definition: "A pneumatic system uses compressed air as a medium to transmit and control energy. It converts compressed air into mechanical motion, offering clean, reliable, and cost-effective power for automation and control applications.",
            keyComponents: [
                "Air Compressor - Generates compressed air",
                "Pneumatic Actuators - Convert air pressure to motion",
                "Air Valves - Control air flow and direction",
                "Air Lines - Distribute compressed air",
                "Pressure Regulators - Control air pressure",
                "Air Treatment Units - Filter and dry air"
            ],
            examples: "Dental drills, air brakes on trucks, automated assembly lines, pneumatic tools",
            characteristics: [
                "Clean and safe operation",
                "Fast response times",
                "Overload safety (compressibility)",
                "Simple and reliable construction"
            ]
        }
    },
    {
        id: 16,
        name: "Suspension System",
        category: "mechanical",
        description: "Absorbs shock and vibration while maintaining contact between wheels and road surface.",
        tags: ["Damping", "Comfort", "Stability"],
        details: {
            definition: "A suspension system connects a vehicle to its wheels, absorbing road irregularities and maintaining tire contact with the road. It balances ride comfort with handling performance by managing forces between the vehicle body and wheels.",
            keyComponents: [
                "Springs - Store and release energy from impacts",
                "Shock Absorbers - Dampen spring oscillations",
                "Struts - Combined spring and damper units",
                "Control Arms - Connect suspension to chassis",
                "Anti-roll Bars - Reduce body roll in turns",
                "Bushings - Isolate vibrations"
            ],
            examples: "Car suspension (MacPherson, double wishbone), motorcycle forks, truck leaf springs, aircraft landing gear",
            characteristics: [
                "Vibration isolation",
                "Road contact maintenance",
                "Adjustable ride height (some systems)",
                "Load-bearing capability"
            ]
        }
    },

    // Economic Systems
    {
        id: 17,
        name: "Capitalist System",
        category: "economic",
        description: "Economic system based on private ownership, free markets, and profit-driven production.",
        tags: ["Market", "Private", "Competition"],
        details: {
            definition: "Capitalism is an economic system characterized by private ownership of the means of production, market-based allocation of resources, and profit motivation. Prices are determined by supply and demand in competitive markets with minimal government intervention.",
            keyComponents: [
                "Private Property Rights - Individual ownership",
                "Free Markets - Voluntary exchange",
                "Competition - Multiple producers and consumers",
                "Profit Motive - Drive for financial gain",
                "Price Mechanism - Supply and demand equilibrium",
                "Limited Government Role - Minimal market intervention"
            ],
            examples: "United States mixed economy, Hong Kong laissez-faire system, Nordic model (regulated capitalism)",
            characteristics: [
                "Decentralized decision-making",
                "Market-driven resource allocation",
                "Innovation incentives",
                "Economic inequality potential"
            ]
        }
    },
    {
        id: 18,
        name: "Socialist System",
        category: "economic",
        description: "Economic system emphasizing collective or governmental ownership and planned distribution.",
        tags: ["Collective", "Planning", "Equality"],
        details: {
            definition: "Socialism is an economic system where the means of production are owned collectively or by the state, with the goal of equitable distribution of wealth. Central planning or democratic processes guide economic decisions rather than market forces alone.",
            keyComponents: [
                "Public Ownership - State or collective control",
                "Central Planning - Coordinated resource allocation",
                "Wealth Redistribution - Progressive taxation and welfare",
                "Social Safety Nets - Universal services",
                "Worker Participation - Democratic workplace decisions",
                "Reduced Income Inequality - Compression of wage gaps"
            ],
            examples: "Nordic social democracies, Cuba, Vietnam, China (socialist market economy)",
            characteristics: [
                "Centralized economic planning",
                "Emphasis on equality",
                "Comprehensive social programs",
                "Reduced private competition"
            ]
        }
    },
    {
        id: 19,
        name: "Mixed Economy System",
        category: "economic",
        description: "Combines elements of market and planned economies, balancing private and public sectors.",
        tags: ["Hybrid", "Regulation", "Balance"],
        details: {
            definition: "A mixed economy incorporates both market mechanisms and government intervention to address economic issues. It combines private enterprise with state ownership in key sectors, using regulation to correct market failures while maintaining competitive markets.",
            keyComponents: [
                "Private Sector - Market-driven businesses",
                "Public Sector - Government-owned enterprises",
                "Regulatory Framework - Rules governing commerce",
                "Social Welfare Programs - Safety nets and services",
                "Market Competition - With government oversight",
                "Fiscal and Monetary Policy - Economic stabilization tools"
            ],
            examples: "Most modern economies (US, UK, Germany, Japan, Canada)",
            characteristics: [
                "Pragmatic approach to economic problems",
                "Balance between efficiency and equity",
                "Government intervention in key areas",
                "Market forces with safety nets"
            ]
        }
    },
    {
        id: 20,
        name: "Barter System",
        category: "economic",
        description: "Direct exchange of goods and services without using money as a medium of exchange.",
        tags: ["Exchange", "Trade", "Primitive"],
        details: {
            definition: "A barter system is an economic exchange mechanism where goods and services are traded directly for other goods and services without a monetary intermediary. It requires a double coincidence of wants where both parties have what the other needs.",
            keyComponents: [
                "Direct Exchange - No currency involved",
                "Negotiated Value - Subjective worth determination",
                "Physical Goods - Tangible items for trade",
                "Services - Labor or expertise exchange",
                "Trust Relationships - Essential for transactions",
                "Limited Scalability - Works best in small communities"
            ],
            examples: "Ancient trade systems, modern swap meets, cryptocurrency exchanges, rural community exchanges",
            characteristics: [
                "No money required",
                "Requires matching needs",
                "Immediate transaction settlement",
                "Limited transaction complexity"
            ]
        }
    },

    // Ecological Systems
    {
        id: 21,
        name: "Forest Ecosystem",
        category: "ecological",
        description: "Complex community of trees, plants, animals, and microorganisms interacting with their environment.",
        tags: ["Biodiversity", "Carbon", "Habitat"],
        details: {
            definition: "A forest ecosystem is a biological community dominated by trees and woody vegetation, along with associated flora, fauna, and microorganisms, all interacting with soil, water, air, and climate to create a self-sustaining system with high biodiversity.",
            keyComponents: [
                "Canopy Layer - Tall trees forming upper layer",
                "Understory - Smaller trees and shrubs",
                "Forest Floor - Decomposers and soil organisms",
                "Wildlife - Diverse animal populations",
                "Soil - Nutrient cycling and water retention",
                "Microclimate - Local weather patterns"
            ],
            examples: "Amazon rainforest, boreal forests, temperate deciduous forests, mangrove forests",
            characteristics: [
                "High species diversity",
                "Carbon sequestration",
                "Complex food webs",
                "Multi-layered structure"
            ]
        }
    },
    {
        id: 22,
        name: "Marine Ecosystem",
        category: "ecological",
        description: "Aquatic environment in oceans and seas with unique organisms adapted to saltwater conditions.",
        tags: ["Ocean", "Aquatic", "Marine Life"],
        details: {
            definition: "A marine ecosystem encompasses all living organisms and their interactions within ocean and coastal waters. It includes diverse habitats from surface waters to deep ocean trenches, supporting immense biodiversity and regulating global climate.",
            keyComponents: [
                "Phytoplankton - Primary producers",
                "Zooplankton - Microscopic consumers",
                "Fish and Marine Mammals - Diverse fauna",
                "Coral Reefs - Biodiversity hotspots",
                "Ocean Currents - Nutrient distribution",
                "Benthic Zone - Ocean floor communities"
            ],
            examples: "Coral reef ecosystems, kelp forests, deep ocean trenches, coastal estuaries",
            characteristics: [
                "Salinity adaptation",
                "Pressure gradients",
                "Light penetration zones",
                "Global connectivity through currents"
            ]
        }
    },
    {
        id: 23,
        name: "Grassland Ecosystem",
        category: "ecological",
        description: "Open landscape dominated by grasses with few trees, supporting grazing animals and periodic fires.",
        tags: ["Plains", "Grazing", "Savanna"],
        details: {
            definition: "A grassland ecosystem is characterized by vegetation dominated by grasses rather than large shrubs or trees. These systems support large herbivores and are shaped by factors including low or seasonal rainfall, grazing, and fire.",
            keyComponents: [
                "Grasses - Dominant vegetation",
                "Herbivores - Grazing animals (bison, antelope)",
                "Predators - Carnivores maintaining balance",
                "Soil - Deep, fertile earth",
                "Fire Regime - Periodic natural burns",
                "Root Systems - Extensive underground networks"
            ],
            examples: "African savanna, North American prairies, Eurasian steppes, South American pampas",
            characteristics: [
                "Seasonal rainfall patterns",
                "Fire adaptation",
                "Deep root systems",
                "Supporting large herbivore populations"
            ]
        }
    },
    {
        id: 24,
        name: "Desert Ecosystem",
        category: "ecological",
        description: "Arid environment with minimal precipitation, supporting specially adapted plants and animals.",
        tags: ["Arid", "Adaptation", "Extreme"],
        details: {
            definition: "A desert ecosystem exists in regions receiving very little precipitation (typically less than 250mm annually). Organisms have evolved remarkable adaptations to conserve water and tolerate extreme temperature variations between day and night.",
            keyComponents: [
                "Xerophytic Plants - Drought-adapted vegetation",
                "Specialized Fauna - Water-conserving animals",
                "Sparse Vegetation - Wide spacing between plants",
                "Sandy or Rocky Substrate - Low organic matter soil",
                "Temperature Extremes - Hot days, cold nights",
                "Ephemeral Water Sources - Occasional rain events"
            ],
            examples: "Sahara Desert, Mojave Desert, Atacama Desert, Arabian Desert",
            characteristics: [
                "Water scarcity",
                "Extreme temperature fluctuations",
                "Low biodiversity",
                "Specialized survival adaptations"
            ]
        }
    }
];

// DOM Elements
const systemsGrid = document.getElementById('systemsGrid');
const categoryButtons = document.querySelectorAll('.category-btn');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

// Current filter state
let currentCategory = 'all';
let currentSearchTerm = '';

// Initialize the app
function init() {
    renderSystems();
    attachEventListeners();
}

// Render system cards
function renderSystems() {
    const filteredSystems = systems.filter(system => {
        const matchesCategory = currentCategory === 'all' || system.category === currentCategory;
        const matchesSearch = system.name.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
                            system.description.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
                            system.tags.some(tag => tag.toLowerCase().includes(currentSearchTerm.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    if (filteredSystems.length === 0) {
        systemsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 3rem;">No systems found matching your criteria.</p>';
        return;
    }

    systemsGrid.innerHTML = filteredSystems.map(system => `
        <div class="system-card" data-id="${system.id}">
            <span class="system-category" style="background: ${getCategoryColor(system.category)}">${formatCategory(system.category)}</span>
            <h3>${system.name}</h3>
            <p class="system-description">${system.description}</p>
            <div class="system-tags">
                ${system.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');

    // Attach click events to cards
    document.querySelectorAll('.system-card').forEach(card => {
        card.addEventListener('click', () => {
            const systemId = parseInt(card.dataset.id);
            showSystemDetails(systemId);
        });
    });
}

// Get category color
function getCategoryColor(category) {
    const colors = {
        computer: 'linear-gradient(135deg, #2563eb, #1e40af)',
        biological: 'linear-gradient(135deg, #10b981, #059669)',
        social: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
        mechanical: 'linear-gradient(135deg, #f59e0b, #d97706)',
        economic: 'linear-gradient(135deg, #06b6d4, #0891b2)',
        ecological: 'linear-gradient(135deg, #84cc16, #65a30d)'
    };
    return colors[category] || 'var(--primary)';
}

// Format category name
function formatCategory(category) {
    return category.charAt(0).toUpperCase() + category.slice(1) + ' Systems';
}

// Show system details in modal
function showSystemDetails(systemId) {
    const system = systems.find(s => s.id === systemId);
    if (!system) return;

    modalBody.innerHTML = `
        <div class="modal-header">
            <span class="system-category" style="background: ${getCategoryColor(system.category)}">${formatCategory(system.category)}</span>
            <h2 class="modal-title">${system.name}</h2>
        </div>

        <div class="detail-section">
            <h4>Definition</h4>
            <p>${system.details.definition}</p>
        </div>

        <div class="detail-section">
            <h4>Key Components</h4>
            <ul>
                ${system.details.keyComponents.map(component => `<li>${component}</li>`).join('')}
            </ul>
        </div>

        <div class="detail-section">
            <h4>Examples</h4>
            <div class="example-box">
                <strong>Real-world examples:</strong> ${system.details.examples}
            </div>
        </div>

        <div class="detail-section">
            <h4>Key Characteristics</h4>
            <ul>
                ${system.details.characteristics.map(char => `<li>${char}</li>`).join('')}
            </ul>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Attach event listeners
function attachEventListeners() {
    // Category buttons
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentCategory = button.dataset.category;
            renderSystems();
        });
    });

    // Search input
    searchInput.addEventListener('input', (e) => {
        currentSearchTerm = e.target.value;
        renderSystems();
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
