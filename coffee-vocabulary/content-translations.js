// Comprehensive content translations for the Coffee Guide
const contentTranslations = {
    // Section headers
    sectionHeaders: {
        'brewing-methods': {
            en: 'Brewing Methods',
            es: 'Métodos de Preparación'
        },
        'coffee-types': {
            en: 'Coffee Types & Drinks',
            es: 'Tipos de Café y Bebidas'
        },
        'recipes': {
            en: 'Detailed Recipes',
            es: 'Recetas Detalladas'
        },
        'metrics': {
            en: 'Coffee Metrics & Ratios',
            es: 'Métricas y Proporciones del Café'
        },
        'grind-guide': {
            en: 'Coffee Grind Size Guide',
            es: 'Guía de Tamaño de Molienda'
        },
        'bean-guide': {
            en: 'Coffee Bean Guide',
            es: 'Guía de Granos de Café'
        },
        'equipment': {
            en: 'Coffee Equipment Guide',
            es: 'Guía de Equipamiento para Café'
        },
        'terminology': {
            en: 'Coffee Terminology',
            es: 'Terminología del Café'
        }
    },

    // Common labels
    labels: {
        'Water Temp': { en: 'Water Temp', es: 'Temp. del Agua' },
        'Brew Time': { en: 'Brew Time', es: 'Tiempo de Prep.' },
        'Coffee': { en: 'Coffee', es: 'Café' },
        'Water': { en: 'Water', es: 'Agua' },
        'Ratio': { en: 'Ratio', es: 'Proporción' },
        'Grind': { en: 'Grind', es: 'Molienda' },
        'Pressure': { en: 'Pressure', es: 'Presión' },
        'Yield': { en: 'Yield', es: 'Rendimiento' },
        'Instructions': { en: 'Instructions', es: 'Instrucciones' },
        'Tips': { en: 'Tips', es: 'Consejos' },
        'Ingredients': { en: 'Ingredients', es: 'Ingredientes' },
        'Steps': { en: 'Steps', es: 'Pasos' },
        'Example': { en: 'Example', es: 'Ejemplo' },
        'Notes': { en: 'Notes', es: 'Notas' },
        'Method': { en: 'Method', es: 'Método' },
        'Filter Options': { en: 'Filter Options', es: 'Opciones de Filtro' },
        'Unique Features': { en: 'Unique Features', es: 'Características Únicas' }
    },

    // Brewing methods
    methods: {
        'Espresso': {
            en: {
                title: 'Espresso',
                description: 'Concentrated coffee brewed by forcing hot water through finely-ground coffee under high pressure.'
            },
            es: {
                title: 'Espresso',
                description: 'Café concentrado preparado forzando agua caliente a través de café molido fino bajo alta presión.'
            }
        },
        'Pour Over': {
            en: {
                title: 'Pour Over (V60/Chemex/Kalita)',
                description: 'Manual brewing method where hot water is poured over coffee grounds in a filter, allowing gravity to extract the coffee.'
            },
            es: {
                title: 'Goteo Manual (V60/Chemex/Kalita)',
                description: 'Método manual donde el agua caliente se vierte sobre el café molido en un filtro, permitiendo que la gravedad extraiga el café.'
            }
        },
        'French Press': {
            en: {
                title: 'French Press',
                description: 'Full immersion brewing method using a cylindrical pot with a plunger and metal filter.'
            },
            es: {
                title: 'Prensa Francesa',
                description: 'Método de inmersión completa usando una jarra cilíndrica con émbolo y filtro metálico.'
            }
        },
        'AeroPress': {
            en: {
                title: 'AeroPress',
                description: 'Versatile manual brewing device using air pressure to push water through coffee grounds.'
            },
            es: {
                title: 'AeroPress',
                description: 'Dispositivo manual versátil que usa presión de aire para empujar el agua a través del café molido.'
            }
        },
        'Moka Pot': {
            en: {
                title: 'Moka Pot (Stovetop Espresso)',
                description: 'Italian stovetop coffee maker that brews coffee by passing boiling water through ground coffee using steam pressure.'
            },
            es: {
                title: 'Cafetera Moka (Espresso de Estufa)',
                description: 'Cafetera italiana de estufa que prepara café pasando agua hirviendo a través de café molido usando presión de vapor.'
            }
        },
        'Cold Brew': {
            en: {
                title: 'Cold Brew',
                description: 'Coffee brewed with cold or room temperature water over an extended period, producing smooth, low-acid concentrate.'
            },
            es: {
                title: 'Café Frío',
                description: 'Café preparado con agua fría o a temperatura ambiente durante un período prolongado, produciendo un concentrado suave y bajo en acidez.'
            }
        },
        'Turkish Coffee': {
            en: {
                title: 'Turkish Coffee',
                description: 'Traditional method producing very strong, unfiltered coffee with grounds served in the cup.'
            },
            es: {
                title: 'Café Turco',
                description: 'Método tradicional que produce café muy fuerte y sin filtrar, con los posos servidos en la taza.'
            }
        },
        'Siphon': {
            en: {
                title: 'Siphon/Vacuum Pot',
                description: 'Theatrical brewing method using vapor pressure and vacuum to brew coffee.'
            },
            es: {
                title: 'Sifón/Cafetera de Vacío',
                description: 'Método teatral que usa presión de vapor y vacío para preparar café.'
            }
        },
        'Origami': {
            en: {
                title: 'Origami Dripper',
                description: 'Japanese pour-over dripper with a unique ribbed design that allows for versatile brewing using different filters (V60, Kalita Wave, or flat-bottom).'
            },
            es: {
                title: 'Gotero Origami',
                description: 'Gotero japonés con diseño único acanalado que permite preparación versátil usando diferentes filtros (V60, Kalita Wave o fondo plano).'
            }
        }
    }
};

// Function to apply translations to the page
function applyContentTranslations(lang) {
    // Apply section headers
    Object.keys(contentTranslations.sectionHeaders).forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const h2 = section.querySelector('h2');
            if (h2) {
                h2.textContent = contentTranslations.sectionHeaders[sectionId][lang];
            }
        }
    });

    // Update all strong labels
    document.querySelectorAll('.spec strong, .metric-info strong, .grinder-info strong, .equipment-list strong').forEach(strong => {
        const text = strong.textContent.replace(':', '').trim();
        if (contentTranslations.labels[text]) {
            strong.textContent = contentTranslations.labels[text][lang] + ':';
        }
    });

    // Update table headers
    const tableHeaders = {
        'Method': 'Método',
        'Temperature': 'Temperatura',
        'Total Time': 'Tiempo Total',
        'Contact Time': 'Tiempo de Contacto'
    };

    if (lang === 'es') {
        document.querySelectorAll('th').forEach(th => {
            if (tableHeaders[th.textContent]) {
                th.textContent = tableHeaders[th.textContent];
            }
        });
    }
}