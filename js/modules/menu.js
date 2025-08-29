/**
 * Menu Management Module
 * Handles menu display, day selection, and food card creation
 */

import { currentUser } from './state.js';
import { showNotification, addNotification } from './notifications.js';

// Enhanced menu data with 6 foods per day (3 morning, 3 evening) + 2 drinks
export const menuData = {
    lundi: {
        matin: [
            {
                id: '1',
                name: 'OMELETTE AU JAMBON',
                description: 'Omelette savoureuse avec jambon et légumes frais',
                price: 800,
                category: 'standard',
                rating: 4.3,
                reviews: 18,
                image: 'https://images.pexels.com/photos/824635/pexels-photo-824635.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '2',
                name: 'PAIN GRILLÉ AVOCAT',
                description: 'Pain complet grillé avec avocat frais et épices',
                price: 650,
                category: 'vip',
                rating: 4.5,
                reviews: 22,
                image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '3',
                name: 'PORRIDGE BANANE',
                description: 'Porridge d\'avoine avec banane et miel naturel',
                price: 500,
                category: 'standard',
                rating: 4.1,
                reviews: 15,
                image: 'https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
            ,
            {
                id: '99',
                name: 'BEIGNET',
                description: 'Beignet frit maison, léger et savoureux',
                price: 100,
                category: 'snack',
                rating: 4.0,
                reviews: 5,
                image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '4',
                name: 'NDOLÉ TRADITIONNEL',
                description: 'Plat traditionnel camerounais aux arachides et épinards',
                price: 1300,
                category: 'vip',
                rating: 4.7,
                reviews: 32,
                image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '5',
                name: 'THIEBOUDIENNE',
                description: 'Riz au poisson sénégalais avec légumes frais',
                price: 1100,
                category: 'vip',
                rating: 4.6,
                reviews: 28,
                image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '6',
                name: 'POULET BRAISÉ',
                description: 'Poulet braisé avec sauce tomate et épices africaines',
                price: 1200,
                category: 'vip',
                rating: 4.5,
                reviews: 25,
                image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        boissons: [
            {
                id: '7',
                name: 'JUS D\'ORANGE FRAIS',
                description: 'Jus d\'orange pressé à froid, 100% naturel',
                price: 300,
                category: 'boisson',
                rating: 4.4,
                reviews: 20,
                image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '8',
                name: 'THÉ VERT MENTHE',
                description: 'Thé vert bio avec feuilles de menthe fraîche',
                price: 250,
                category: 'boisson',
                rating: 4.2,
                reviews: 16,
                image: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    mardi: {
        matin: [
            {
                id: '9',
                name: 'PANCAKES AUX FRUITS',
                description: 'Pancakes moelleux avec fruits frais et sirop d\'érable',
                price: 750,
                category: 'vip',
                rating: 4.6,
                reviews: 24,
                image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '10',
                name: 'CROISSANT BEURRE',
                description: 'Croissant français croustillant avec beurre frais',
                price: 400,
                category: 'standard',
                rating: 4.3,
                reviews: 19,
                image: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '11',
                name: 'SMOOTHIE TROPICAL',
                description: 'Mélange de mangue, ananas et lait de coco',
                price: 600,
                category: 'vip',
                rating: 4.4,
                reviews: 21,
                image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '12',
                name: 'COUSCOUS ROYAL',
                description: 'Couscous traditionnel avec agneau et légumes',
                price: 1400,
                category: 'vip',
                rating: 4.8,
                reviews: 35,
                image: 'https://images.pexels.com/photos/958547/pexels-photo-958547.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '13',
                name: 'POISSON BRAISÉ',
                description: 'Poisson braisé aux épices avec plantain',
                price: 1350,
                category: 'vip',
                rating: 4.7,
                reviews: 30,
                image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '14',
                name: 'RIZ JOLLOF',
                description: 'Riz jollof épicé avec légumes et viande',
                price: 1000,
                category: 'standard',
                rating: 4.4,
                reviews: 26,
                image: 'https://images.pexels.com/photos/2313682/pexels-photo-2313682.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        boissons: [
            {
                id: '15',
                name: 'CAFÉ ESPRESSO',
                description: 'Café espresso italien, corsé et aromatique',
                price: 350,
                category: 'boisson',
                rating: 4.5,
                reviews: 28,
                image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '16',
                name: 'SMOOTHIE ROUGE',
                description: 'Mélange de fraises, framboises et yaourt',
                price: 450,
                category: 'boisson',
                rating: 4.3,
                reviews: 18,
                image: 'https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    mercredi: {
        matin: [
            {
                id: '17',
                name: 'TOAST FRANÇAIS',
                description: 'Pain perdu à la cannelle avec miel et fruits',
                price: 700,
                category: 'vip',
                rating: 4.4,
                reviews: 22,
                image: 'https://images.pexels.com/photos/103124/pexels-photo-103124.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '18',
                name: 'YAOURT GRANOLA',
                description: 'Yaourt grec avec granola maison et fruits secs',
                price: 550,
                category: 'standard',
                rating: 4.2,
                reviews: 17,
                image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '19',
                name: 'MUFFIN MYRTILLES',
                description: 'Muffin aux myrtilles fraîches, fait maison',
                price: 450,
                category: 'standard',
                rating: 4.1,
                reviews: 14,
                image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '20',
                name: 'KEDJENOU DE POULET',
                description: 'Poulet kedjenou traditionnel aux légumes',
                price: 1350,
                category: 'vip',
                rating: 4.9,
                reviews: 38,
                image: 'https://images.pexels.com/photos/2338408/pexels-photo-2338408.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '21',
                name: 'SAUCE ARACHIDE',
                description: 'Sauce arachide avec riz blanc et viande',
                price: 1200,
                category: 'vip',
                rating: 4.6,
                reviews: 31,
                image: 'https://images.pexels.com/photos/2338409/pexels-photo-2338409.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '22',
                name: 'PLANTAIN FRY',
                description: 'Plantain frit avec sauce tomate épicée',
                price: 800,
                category: 'standard',
                rating: 4.2,
                reviews: 19,
                image: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        boissons: [
            {
                id: '23',
                name: 'JUS DE BISSAP',
                description: 'Jus d\'hibiscus traditionnel, rafraîchissant',
                price: 300,
                category: 'boisson',
                rating: 4.3,
                reviews: 25,
                image: 'https://images.pexels.com/photos/1435737/pexels-photo-1435737.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '24',
                name: 'CHOCOLAT CHAUD',
                description: 'Chocolat chaud onctueux avec chantilly',
                price: 400,
                category: 'boisson',
                rating: 4.4,
                reviews: 20,
                image: 'https://images.pexels.com/photos/434213/pexels-photo-434213.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    jeudi: {
        matin: [
            {
                id: '25',
                name: 'SANDWICH CLUB',
                description: 'Sandwich club avec poulet, bacon et crudités',
                price: 850,
                category: 'vip',
                rating: 4.5,
                reviews: 26,
                image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '26',
                name: 'FRUIT BOWL',
                description: 'Bol de fruits frais de saison avec miel',
                price: 600,
                category: 'standard',
                rating: 4.3,
                reviews: 21,
                image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '27',
                name: 'BAGEL SAUMON',
                description: 'Bagel avec saumon fumé, fromage frais et câpres',
                price: 950,
                category: 'vip',
                rating: 4.6,
                reviews: 23,
                image: 'https://images.pexels.com/photos/103124/pexels-photo-103124.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '28',
                name: 'YASSA POULET',
                description: 'Poulet yassa sénégalais aux oignons',
                price: 1300,
                category: 'vip',
                rating: 4.8,
                reviews: 33,
                image: 'https://images.pexels.com/photos/725992/pexels-photo-725992.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '29',
                name: 'FUFU SAUCE GOMBO',
                description: 'Fufu traditionnel avec sauce gombo et viande',
                price: 1150,
                category: 'vip',
                rating: 4.5,
                reviews: 27,
                image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '30',
                name: 'GRILLED CHICKEN',
                description: 'Poulet grillé avec légumes et riz pilaf',
                price: 1100,
                category: 'standard',
                rating: 4.3,
                reviews: 24,
                image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        boissons: [
            {
                id: '31',
                name: 'JUS DE GINGEMBRE',
                description: 'Jus de gingembre frais, énergisant et épicé',
                price: 350,
                category: 'boisson',
                rating: 4.2,
                reviews: 18,
                image: 'https://images.pexels.com/photos/1435737/pexels-photo-1435737.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '32',
                name: 'LATTE VANILLE',
                description: 'Café latte avec sirop de vanille et mousse de lait',
                price: 450,
                category: 'boisson',
                rating: 4.4,
                reviews: 22,
                image: 'https://images.pexels.com/photos/434213/pexels-photo-434213.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    vendredi: {
        matin: [
            {
                id: '33',
                name: 'CRÊPE NUTELLA',
                description: 'Crêpe française avec Nutella et banane',
                price: 650,
                category: 'vip',
                rating: 4.7,
                reviews: 29,
                image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '34',
                name: 'ENGLISH BREAKFAST',
                description: 'Petit-déjeuner anglais complet avec œufs et bacon',
                price: 1100,
                category: 'vip',
                rating: 4.6,
                reviews: 31,
                image: 'https://images.pexels.com/photos/824635/pexels-photo-824635.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '35',
                name: 'CÉRÉALES PREMIUM',
                description: 'Mélange de céréales avec lait frais et fruits',
                price: 450,
                category: 'standard',
                rating: 4.1,
                reviews: 16,
                image: 'https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '36',
                name: 'CAPITAINE BRAISÉ',
                description: 'Poisson capitaine braisé aux épices',
                price: 1500,
                category: 'vip',
                rating: 4.9,
                reviews: 40,
                image: 'https://images.pexels.com/photos/725993/pexels-photo-725993.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '37',
                name: 'SUYA BEEF',
                description: 'Brochettes de bœuf épicées grillées',
                price: 1250,
                category: 'vip',
                rating: 4.6,
                reviews: 28,
                image: 'https://images.pexels.com/photos/2338411/pexels-photo-2338411.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '38',
                name: 'PEPPER SOUP',
                description: 'Soupe de poivre épicée avec viande de chèvre',
                price: 1200,
                category: 'vip',
                rating: 4.5,
                reviews: 25,
                image: 'https://images.pexels.com/photos/4518844/pexels-photo-4518844.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        boissons: [
            {
                id: '39',
                name: 'MOJITO VIRGIN',
                description: 'Mojito sans alcool avec menthe et citron vert',
                price: 500,
                category: 'boisson',
                rating: 4.5,
                reviews: 26,
                image: 'https://images.pexels.com/photos/1435737/pexels-photo-1435737.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '40',
                name: 'THÉ GLACÉ PÊCHE',
                description: 'Thé glacé aromatisé à la pêche',
                price: 350,
                category: 'boisson',
                rating: 4.2,
                reviews: 19,
                image: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    samedi: {
        matin: [
            {
                id: '41',
                name: 'BRUNCH ROYAL',
                description: 'Brunch complet avec œufs Benedict et saumon',
                price: 1200,
                category: 'vip',
                rating: 4.8,
                reviews: 34,
                image: 'https://images.pexels.com/photos/824635/pexels-photo-824635.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '42',
                name: 'AÇAÍ BOWL',
                description: 'Bowl d\'açaí avec granola et fruits tropicaux',
                price: 800,
                category: 'vip',
                rating: 4.6,
                reviews: 27,
                image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '43',
                name: 'PAIN COMPLET MIEL',
                description: 'Pain complet grillé avec miel et beurre',
                price: 400,
                category: 'standard',
                rating: 4.2,
                reviews: 15,
                image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '44',
                name: 'WEEKEND SPECIAL',
                description: 'Plat spécial du weekend avec agneau aux herbes',
                price: 1600,
                category: 'vip',
                rating: 4.9,
                reviews: 42,
                image: 'https://images.pexels.com/photos/958547/pexels-photo-958547.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '45',
                name: 'PIZZA AFRICAINE',
                description: 'Pizza fusion avec ingrédients africains',
                price: 1300,
                category: 'vip',
                rating: 4.6,
                reviews: 29,
                image: 'https://images.pexels.com/photos/2338410/pexels-photo-2338410.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '46',
                name: 'GRATIN WEEKEND',
                description: 'Gratin de légumes au fromage',
                price: 900,
                category: 'standard',
                rating: 4.3,
                reviews: 21,
                image: 'https://images.pexels.com/photos/5410401/pexels-photo-5410401.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        boissons: [
            {
                id: '47',
                name: 'COCKTAIL FRUITS',
                description: 'Mélange de jus de fruits tropicaux',
                price: 600,
                category: 'boisson',
                rating: 4.6,
                reviews: 31,
                image: 'https://images.pexels.com/photos/1435737/pexels-photo-1435737.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '48',
                name: 'CAPPUCCINO WEEKEND',
                description: 'Cappuccino spécial avec mousse artistique',
                price: 500,
                category: 'boisson',
                rating: 4.5,
                reviews: 24,
                image: 'https://images.pexels.com/photos/434213/pexels-photo-434213.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    }
};

// Day Selection
export function selectDay(element, day) {
    document.querySelectorAll('.day-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    element.classList.add('active');
    loadMenuForDay(day);
}

// Load Menu for Selected Day
export function loadMenuForDay(day) {
    const dayData = menuData[day];
    if (!dayData) return;
    
    loadMenuSection('matinMenu', dayData.matin || []);
    loadMenuSection('soirMenu', dayData.soir || []);
    loadMenuSection('boissonsMenu', dayData.boissons || []);
}

// Load Menu Section
export function loadMenuSection(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    items.forEach(item => {
        container.appendChild(createFoodCard(item));
    });
}

// Create Food Card
export function createFoodCard(item) {
    const card = document.createElement('div');
    card.className = 'food-card';

    const stars = '★'.repeat(Math.floor(item.rating)) + '☆'.repeat(5 - Math.floor(item.rating));
    const reviewText = `${item.rating} (${item.reviews})`;

    card.innerHTML = `
        <div class="food-image" style="background-image: url('${item.image}')">
            <div class="food-category ${item.category}">${item.category}</div>
        </div>
        <div class="food-info">
            <div class="food-header">
                <h3 class="food-name">${item.name}</h3>
                <div class="food-price">${item.price} FCFA</div>
            </div>
            <p class="food-description">${item.description}</p>
            <div class="food-rating">
                <div class="stars">${stars}</div>
                <div class="rating-text">${reviewText}</div>
            </div>
            <div style="display: flex; gap: 0.5rem;">
                <button class="add-to-cart-btn" onclick="addToCart('${item.id}', '${item.name}', ${item.price})" style="flex: 1;">
                    <i class="fas fa-shopping-cart"></i>
                    Ajouter au panier
                </button>
                <button class="reserve-btn" onclick="showReservationModal('${item.id}', '${item.name}', ${item.price})" style="flex: 1;">
                    <i class="fas fa-calendar"></i>
                    Réserver
                </button>
                <button class="review-btn" onclick="showReviewModal('${item.name}')" style="flex: 1;">
                    <i class="fas fa-star"></i>
                    Avis
                </button>
            </div>
        </div>
    `;

    return card;
}

// Get menu item by ID
export function getMenuItemById(itemId) {
    for (const day of Object.values(menuData)) {
        for (const period of Object.values(day)) {
            const item = period.find(item => item.id === itemId);
            if (item) return item;
        }
    }
    return null;
}

// Add new menu item (admin function)
export function addMenuItemToDay(day, period, newItem) {
    if (!menuData[day]) menuData[day] = { matin: [], soir: [], boissons: [] };
    if (!menuData[day][period]) menuData[day][period] = [];
    menuData[day][period].push(newItem);
}

// Remove menu item (admin function)
export function removeMenuItemFromDay(day, period, itemId) {
    if (menuData[day] && menuData[day][period]) {
        menuData[day][period] = menuData[day][period].filter(item => item.id !== itemId);
    }
}

// Update menu item (admin function)
export function updateMenuItem(itemId, updatedItem) {
    for (const day of Object.keys(menuData)) {
        for (const period of Object.keys(menuData[day])) {
            const itemIndex = menuData[day][period].findIndex(item => item.id === itemId);
            if (itemIndex !== -1) {
                menuData[day][period][itemIndex] = { ...menuData[day][period][itemIndex], ...updatedItem };
                return true;
            }
        }
    }
    return false;
}

// Search menu items
export function searchMenuItems(searchTerm) {
    const results = [];
    const term = searchTerm.toLowerCase();
    
    for (const day of Object.keys(menuData)) {
        for (const period of Object.keys(menuData[day])) {
            const items = menuData[day][period].filter(item => 
                item.name.toLowerCase().includes(term) ||
                item.description.toLowerCase().includes(term)
            );
            results.push(...items.map(item => ({ ...item, day, period })));
        }
    }
    
    return results;
}

// Get popular items (highest rated)
export function getPopularItems(limit = 6) {
    const allItems = [];
    
    for (const day of Object.values(menuData)) {
        for (const period of Object.values(day)) {
            allItems.push(...period);
        }
    }
    
    return allItems
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);
}

// Get items by category
export function getItemsByCategory(category) {
    const items = [];
    
    for (const day of Object.values(menuData)) {
        for (const period of Object.values(day)) {
            items.push(...period.filter(item => item.category === category));
        }
    }
    
    return items;
}

// Initialize menu module
export function initializeMenu() {
    // Load default day (Monday)
    loadMenuForDay('lundi');
}

// Export global functions to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.selectDay = selectDay;
    window.showReviewModal = function(dishName) {
        // This function would be implemented in a reviews module
        showNotification(`Fonction d'avis pour ${dishName} à implémenter`, 'info');
    };
}
