// Application State
let currentUser = null;
let currentUserType = null; // 'user', 'admin', 'agent'
let cart = [];
let users = [];
let orders = [];
let agents = [];
let activities = [];
let reviews = [];
let messages = [];
let reservations = [];
let testimonials = [];
let payments = [];
let notifications = [];

// Current reservation quantity
let currentReservationQuantity = 1;
let currentEditReservationQuantity = 1;

// Campay Configuration and State
let campayInitialized = false;
let currentPaymentReference = null;
let pendingPayments = new Map(); // Track pending payments

// Initialize Campay when DOM is loaded
function initializeCampay() {
    if (typeof campay !== 'undefined' && !campayInitialized) {
        try {
            // Default Campay configuration
            campay.options({
                payButtonId: "campayPayButton", 
                description: "Paiement Cantine Universitaire",
                amount: "0",
                currency: "XAF",
                externalReference: "",
                redirectUrl: window.location.origin
            });
            
            // Success callback
            campay.onSuccess = function (data) {
                handleCampaySuccess(data);
            };
            
            // Failure callback
            campay.onFail = function (data) {
                handleCampayFailure(data);
            };
            
            // Modal close callback
            campay.onModalClose = function (data) {
                handleCampayModalClose(data);
            };
            
            campayInitialized = true;
            console.log('Campay initialized successfully');
        } catch (error) {
            console.error('Campay initialization error:', error);
            showNotification('Service de paiement temporairement indisponible', 'warning');
        }
    } else if (typeof campay === 'undefined') {
        console.warn('Campay SDK not loaded');
        // Fallback: still allow the app to function without Campay
        setTimeout(() => {
            initializeCampay(); // Retry after 2 seconds
        }, 2000);
    }
}

// Handle Campay payment success
function handleCampaySuccess(data) {
    console.log('Campay payment success:', data);
    
    const paymentInfo = pendingPayments.get(data.reference);
    if (paymentInfo) {
        // Update payment status
        const payment = {
            id: payments.length + 1,
            userId: currentUser?.id || 1,
            userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Utilisateur',
            amount: paymentInfo.amount,
            method: 'Campay Mobile Money',
            status: 'confirmed',
            reference: data.reference,
            date: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };
        payments.push(payment);
        
        if (paymentInfo.type === 'reservation') {
            // Complete reservation
            completeReservationPayment(paymentInfo, data.reference);
        } else if (paymentInfo.type === 'cart') {
            // Complete cart payment
            completeCartPayment(paymentInfo, data.reference);
        }
        
        pendingPayments.delete(data.reference);
        showNotification(`Paiement réussi! Référence: ${data.reference}`, 'success');
    }
}

// Handle Campay payment failure
function handleCampayFailure(data) {
    console.error('Campay payment failed:', data);
    const paymentInfo = pendingPayments.get(data.reference);
    
    if (paymentInfo) {
        pendingPayments.delete(data.reference);
    }
    
    showNotification(`Paiement échoué. Référence: ${data.reference}`, 'error');
}

// Handle Campay modal close
function handleCampayModalClose(data) {
    console.log('Campay modal closed:', data);
    if (data.status === 'close') {
        showNotification('Paiement annulé', 'warning');
    }
}

// Validate Campay integration
function validateCampayIntegration() {
    if (typeof campay === 'undefined') {
        console.error('Campay SDK not loaded');
        showNotification('Erreur: Service de paiement non disponible. Veuillez recharger la page.', 'error');
        return false;
    }
    
    if (!campayInitialized) {
        console.error('Campay not initialized');
        showNotification('Service de paiement en cours d\'initialisation...', 'warning');
        // Try to initialize again
        setTimeout(() => {
            initializeCampay();
        }, 1000);
        return false;
    }
    
    return true;
}

// Add payment status to UI
function updatePaymentStatus() {
    const statusElements = document.querySelectorAll('.payment-status');
    const status = campayInitialized ? 'Disponible' : 'Initialisation...';
    const statusClass = campayInitialized ? 'text-success' : 'text-warning';
    
    statusElements.forEach(element => {
        element.textContent = `Paiement Mobile Money: ${status}`;
        element.className = `payment-status ${statusClass}`;
    });
}

// Check pending payment status
function checkPendingPaymentStatus(reference) {
    const paymentInfo = pendingPayments.get(reference);
    if (paymentInfo) {
        const elapsed = Date.now() - paymentInfo.timestamp;
        const timeout = 10 * 60 * 1000; // 10 minutes timeout
        
        if (elapsed > timeout) {
            pendingPayments.delete(reference);
            showNotification('Paiement expiré. Veuillez réessayer.', 'warning');
            return false;
        }
    }
    return true;
}

// Enhanced mobile money payment with validation
function initiateMobileMoneyPayment(amount, description, reference, paymentType = 'cart') {
    if (!validateCampayIntegration()) {
        return false;
    }
    
    try {
        campay.options({
            payButtonId: "campayPayButton",
            description: description,
            amount: amount.toString(),
            currency: "XAF",
            externalReference: reference,
            redirectUrl: window.location.origin
        });
        
        // Create or get the hidden Campay button
        let campayButton = document.getElementById('campayPayButton');
        if (!campayButton) {
            campayButton = document.createElement('button');
            campayButton.id = 'campayPayButton';
            campayButton.style.display = 'none';
            document.body.appendChild(campayButton);
        }
        
        // Trigger payment
        campayButton.click();
        return true;
        
    } catch (error) {
        console.error('Campay payment initiation error:', error);
        showNotification('Erreur lors de l\'initialisation du paiement', 'error');
        return false;
    }
}

// Permissions
let agentPermissions = {
    canCreateUser: true,
    canEditUser: true,
    canDeleteUser: false,
    canManageMenu: true,
    canManagePayments: true
};

// Admin credentials
const adminCredentials = {
    username: 'admin@1235',
    password: 'admin123@5'
};

// Agent credentials  
const agentCredentials = {
    username: 'agentA237@',
    password: 'agent237@A'
};

// Enhanced menu data with 6 foods per day (3 morning, 3 evening) + 2 drinks
const menuData = {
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
                name: 'MAFÉ TRADITIONNEL',
                description: 'Ragoût d\'arachide sénégalais avec riz',
                price: 1250,
                category: 'vip',
                rating: 4.7,
                reviews: 32,
                image: 'https://images.pexels.com/photos/4085701/pexels-photo-4085701.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '45',
                name: 'TILAPIA GRILLÉ',
                description: 'Tilapia grillé avec attiéké et salade',
                price: 1350,
                category: 'vip',
                rating: 4.8,
                reviews: 29,
                image: 'https://images.pexels.com/photos/725994/pexels-photo-725994.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '46',
                name: 'RIZ AFRICAIN',
                description: 'Riz africain aux légumes et épices',
                price: 900,
                category: 'standard',
                rating: 4.3,
                reviews: 20,
                image: 'https://images.pexels.com/photos/2313683/pexels-photo-2313683.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        boissons: [
            {
                id: '47',
                name: 'JUS DE BAOBAB',
                description: 'Jus de baobab riche en vitamines, saveur unique',
                price: 400,
                category: 'boisson',
                rating: 4.3,
                reviews: 21,
                image: 'https://images.pexels.com/photos/1435737/pexels-photo-1435737.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '48',
                name: 'FRAPPÉ CAFÉ',
                description: 'Café frappé glacé avec chantilly',
                price: 450,
                category: 'boisson',
                rating: 4.4,
                reviews: 24,
                image: 'https://images.pexels.com/photos/434213/pexels-photo-434213.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    }
};

// Initialize sample data
function initializeSampleData() {
    // Sample users
    users = [
        {
            id: 1,
            firstName: 'Jean',
            lastName: 'Dupont',
            email: 'jean.dupont@email.com',
            status: 'Étudiant',
            verified: true,
            joinDate: '2025-01-01'
        },
        {
            id: 2,
            firstName: 'Marie',
            lastName: 'Martin',
            email: 'marie.martin@email.com',
            status: 'Professeur',
            verified: true,
            joinDate: '2025-01-02'
        },
        {
            id: 3,
            firstName: 'Paul',
            lastName: 'Kestine',
            email: 'paul.kestine@email.com',
            status: 'Étudiant',
            verified: false,
            joinDate: '2025-01-03'
        }
    ];

    // Sample agents
    agents = [
        {
            id: 1,
            firstName: 'Agent',
            lastName: 'A237',
            email: 'agentA237@',
            code: 'A237',
            status: 'active',
            createdDate: '2025-01-01'
        }
    ];

    // Sample testimonials
    testimonials = [
        {
            id: 1,
            name: 'Marie Dubois',
            email: 'marie.dubois@email.com',
            rating: 5,
            message: 'Excellente cuisine africaine! Je recommande vivement les plats traditionnels.',
            status: 'approved',
            timestamp: new Date(Date.now() - 86400000).toLocaleString('fr-FR')
        },
        {
            id: 2,
            name: 'Jean-Claude Mvondo',
            email: 'jc.mvondo@email.com',
            rating: 4,
            message: 'Service rapide et plats délicieux. Le Ndolé est authentique!',
            status: 'approved',
            timestamp: new Date(Date.now() - 172800000).toLocaleString('fr-FR')
        },
        {
            id: 3,
            name: 'Fatou Diallo',
            email: 'fatou.diallo@email.com',
            rating: 5,
            message: 'Ambiance chaleureuse et cuisine de qualité. Mon nouveau resto préféré!',
            status: 'pending',
            timestamp: new Date(Date.now() - 3600000).toLocaleString('fr-FR')
        }
    ];

    // Sample activities
    activities = [
        {
            id: 1,
            userId: 1,
            userName: 'Jean Dupont',
            action: 'Connexion au système',
            timestamp: new Date().toLocaleString('fr-FR')
        },
        {
            id: 2,
            userId: 2,
            userName: 'Marie Martin',
            action: 'Commande passée: NDOLÉ',
            timestamp: new Date(Date.now() - 3600000).toLocaleString('fr-FR')
        }
    ];

    // Sample reviews
    reviews = [
        {
            id: 1,
            userId: 1,
            userName: 'Jean Dupont',
            dishName: 'NDOLÉ TRADITIONNEL',
            rating: 5,
            comment: 'Excellent plat traditionnel!',
            reply: null,
            timestamp: new Date().toLocaleString('fr-FR')
        },
        {
            id: 2,
            userId: 2,
            userName: 'Marie Martin',
            dishName: 'THIEBOUDIENNE',
            rating: 4,
            comment: 'Très bon, je recommande.',
            reply: null,
            timestamp: new Date(Date.now() - 7200000).toLocaleString('fr-FR')
        }
    ];

    // Sample messages
    messages = [
        {
            id: 1,
            from: 'admin',
            to: 'all',
            subject: 'Nouveau menu disponible',
            content: 'Découvrez nos nouveaux plats pour cette semaine!',
            timestamp: new Date().toLocaleString('fr-FR'),
            read: false
        }
    ];

    // Sample payments
    payments = [
        {
            id: 1,
            userId: 1,
            userName: 'Jean Dupont',
            amount: 1300,
            method: 'MTN Mobile Money',
            status: 'confirmed',
            date: new Date().toISOString().slice(0, 16).replace('T', ' ')
        }
    ];

    // Sample notifications
    notifications = [
        {
            id: 1,
            userId: 'all',
            title: 'Nouvelle inscription',
            message: 'Un nouvel utilisateur s\'est inscrit: Paul Kestine',
            type: 'info',
            timestamp: new Date().toLocaleString('fr-FR'),
            read: false
        },
        {
            id: 2,
            userId: 'admin',
            title: 'Nouveau paiement',
            message: 'Paiement reçu de Jean Dupont - 1300 FCFA',
            type: 'success',
            timestamp: new Date(Date.now() - 3600000).toLocaleString('fr-FR'),
            read: false
        }
    ];
}

// Theme Management
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const toggles = document.querySelectorAll('#userThemeToggle, #adminThemeToggle, #agentThemeToggle');
    toggles.forEach(toggle => {
        if (toggle) {
            toggle.checked = newTheme === 'dark';
        }
    });
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    
    const toggles = document.querySelectorAll('#userThemeToggle, #adminThemeToggle, #agentThemeToggle');
    toggles.forEach(toggle => {
        if (toggle) {
            toggle.checked = savedTheme === 'dark';
        }
    });
}

// Time Display Functions
function updateTimeDisplay() {
    const now = new Date();
    const timeString = now.toLocaleString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    const timeDisplays = [
        'userTimeDisplay',
        'adminTimeDisplay',
        'agentTimeDisplay'
    ];

    timeDisplays.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = timeString;
        }
    });
}

// Landing Page Functions
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.add('active');
    modal.querySelector('.modal-content').classList.add('animate__zoomIn');
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.remove('active');
}

function showRegisterModal() {
    const modal = document.getElementById('registerModal');
    modal.classList.add('active');
    modal.querySelector('.modal-content').classList.add('animate__zoomIn');
}

function closeRegisterModal() {
    document.getElementById('registerModal').classList.remove('active');
}

function showEmailVerificationModal(email) {
    document.getElementById('emailVerificationModal').classList.add('active');
    // Here you would send verification code to email via backend
}

function closeEmailVerificationModal() {
    document.getElementById('emailVerificationModal').classList.remove('active');
}

function showForgotPassword() {
    document.getElementById('forgotPasswordModal').classList.add('active');
}

function closeForgotPassword() {
    document.getElementById('forgotPasswordModal').classList.remove('active');
}

function showTestimonialModal() {
    const modal = document.getElementById('testimonialModal');
    modal.classList.add('active');
    initializeRatingInput();
}

function closeTestimonialModal() {
    document.getElementById('testimonialModal').classList.remove('active');
}

function initializeRatingInput() {
    const stars = document.querySelectorAll('.rating-input .star');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            updateRating(rating);
        });
        
        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            highlightStars(rating);
        });
    });
    
    document.querySelector('.rating-input').addEventListener('mouseleave', function() {
        const selectedRating = parseInt(document.querySelector('.rating-input').getAttribute('data-selected') || 0);
        highlightStars(selectedRating);
    });
}

function updateRating(rating) {
    document.querySelector('.rating-input').setAttribute('data-selected', rating);
    highlightStars(rating);
}

function highlightStars(rating) {
    const stars = document.querySelectorAll('.rating-input .star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.style.color = '#F59E0B';
        } else {
            star.style.color = '#D1D5DB';
        }
    });
}

function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });

    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
        page.style.display = 'block';
    }
}

// Authentication Functions
async function handleLogin(event) {
    event.preventDefault();
    const spinner = document.getElementById('loginSpinner');
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (spinner) spinner.style.display = 'inline-block';

    // Admin login
    if (email === adminCredentials.username && password === adminCredentials.password) {
        currentUser = { id: 'admin', firstName: 'Admin', lastName: 'Système', email };
        currentUserType = 'admin';
        closeLoginModal();
        showPage('adminDashboard');
        loadAdminDashboard();
        addNotification('admin', 'Connexion administrateur', 'Connexion administrateur réussie', 'info');
        showNotification('Connexion administrateur réussie', 'success');
        if (spinner) spinner.style.display = 'none';
        return;
    }

    // Agent login
    if (email === agentCredentials.username && password === agentCredentials.password) {
        currentUser = { id: 'agent', firstName: 'Agent', lastName: 'A237', email };
        currentUserType = 'agent';
        closeLoginModal();
        showPage('agentDashboard');
        loadAgentDashboard();
        addNotification('agent', 'Connexion agent', 'Connexion agent réussie', 'info');
        showNotification('Connexion agent réussie', 'success');
        if (spinner) spinner.style.display = 'none';
        return;
    }

    // Regular user login - simulate API call
    setTimeout(() => {
        const foundUser = users.find(u => u.email === email && u.verified);
        if (foundUser && password) {
            currentUser = foundUser;
            currentUserType = 'user';
            closeLoginModal();
            updateUserInfo();
            showPage('userDashboard');
            loadUserDashboard();
            addNotification('admin', 'Connexion utilisateur', `${foundUser.firstName} ${foundUser.lastName} s'est connecté`, 'info');
            showNotification('Connexion réussie', 'success');
        } else if (foundUser && !foundUser.verified) {
            showNotification('Compte non vérifié. Vérifiez votre email.', 'warning');
        } else {
            showNotification('Identifiants invalides', 'error');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1500);
}

async function handleRegister(event) {
    event.preventDefault();
    const spinner = document.getElementById('registerSpinner');
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const status = document.getElementById('userStatus').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showNotification('Cette adresse email est déjà utilisée', 'error');
        if (spinner) spinner.style.display = 'none';
        return;
    }
    
    // Simulate API call
    setTimeout(() => {
        if (firstName && lastName && email && password && status) {
            const newUser = {
                id: users.length + 1,
                firstName: firstName,
                lastName: lastName,
                email: email,
                status: status,
                verified: false,
                joinDate: new Date().toLocaleDateString('fr-FR')
            };
            
            users.push(newUser);
            
            closeRegisterModal();
            showEmailVerificationModal(email);
            
            addNotification('all', 'Nouvelle inscription', `${firstName} ${lastName} s'est inscrit`, 'info');
            showNotification('Inscription réussie! Vérifiez votre email.', 'success');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1500);
}

async function handleEmailVerification(event) {
    event.preventDefault();
    const spinner = document.getElementById('verificationSpinner');
    const code = document.getElementById('verificationCode').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    // Simulate verification
    setTimeout(() => {
        if (code && code.length === 6) {
            // Mark user as verified
            const lastUser = users[users.length - 1];
            if (lastUser) {
                lastUser.verified = true;
                currentUser = lastUser;
                currentUserType = 'user';
                
                closeEmailVerificationModal();
                updateUserInfo();
                showPage('userDashboard');
                loadUserDashboard();
                
                showNotification('Email vérifié avec succès!', 'success');
            }
        } else {
            showNotification('Code de vérification invalide', 'error');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

function resendVerificationCode() {
    showNotification('Code de vérification renvoyé!', 'info');
}

async function handleForgotPassword(event) {
    event.preventDefault();
    const spinner = document.getElementById('forgotSpinner');
    const email = document.getElementById('forgotEmail').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    // Simulate API call
    setTimeout(() => {
        if (email) {
            showNotification(`Instructions envoyées à ${email}`, 'success');
            closeForgotPassword();
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

function logout() {
    if (currentUser) {
        addNotification('admin', 'Déconnexion', `${currentUser.firstName} ${currentUser.lastName} s'est déconnecté`, 'info');
    }
    currentUser = null;
    currentUserType = null;
    cart = [];
    showPage('landingPage');
    showNotification('Déconnexion réussie', 'info');
}

function updateUserInfo() {
    if (currentUser && currentUserType === 'user') {
        const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
        const initials = `${currentUser.firstName.charAt(0)}${currentUser.lastName.charAt(0)}`.toUpperCase();
        
        const elements = {
            userName: document.getElementById('userName'),
            userStatusDisplay: document.getElementById('userStatusDisplay'),
            userAvatar: document.getElementById('userAvatar'),
            profileName: document.getElementById('profileName'),
            profileEmail: document.getElementById('profileEmail'),
            profileStatus: document.getElementById('profileStatus'),
            profileAvatarLarge: document.getElementById('profileAvatarLarge')
        };
        
        if (elements.userName) elements.userName.textContent = fullName;
        if (elements.userStatusDisplay) elements.userStatusDisplay.textContent = currentUser.status;
        if (elements.userAvatar) elements.userAvatar.textContent = initials;
        if (elements.profileName) elements.profileName.textContent = fullName;
        if (elements.profileEmail) elements.profileEmail.textContent = currentUser.email;
        if (elements.profileStatus) elements.profileStatus.textContent = currentUser.status;
        if (elements.profileAvatarLarge) elements.profileAvatarLarge.textContent = initials;
    }
}

// Dashboard Functions
function loadUserDashboard() {
    loadMenuForDay('lundi');
    updateCartDisplay();
    updateUserStats();
    loadUserNotifications();
    loadUserReservations();
    updateNotificationCount('userNotificationCount', 'user');
}

function loadAdminDashboard() {
    const dashboardSwitcher = document.getElementById('dashboardSwitcher');
    if (dashboardSwitcher) {
        dashboardSwitcher.style.display = 'flex';
    }
    
    loadAdminStats();
    loadAdminUsers();
    loadAdminOrders();
    loadAdminAgents();
    loadAdminReservations();
    loadActivities();
    loadReviews();
    loadMessages();
    loadTestimonials();
    loadPayments();
    initializeCharts();
    updateNotificationCount('adminNotificationCount', 'admin');
    loadAgentPermissions();
}

function loadAgentDashboard() {
    loadAgentStats();
    loadAgentUsers();
    loadAgentOrders();
    loadAgentReservations();
    loadAgentActivities();
    loadAgentReviews();
    loadAgentTestimonials();
    loadAgentPayments();
    initializeAgentCharts();
    updateNotificationCount('agentNotificationCount', 'agent');
}

function updateUserStats() {
    const userOrders = orders.filter(order => order.userId === currentUser?.id);
    const totalSpent = userOrders.reduce((sum, order) => sum + order.price, 0);
    
    const totalOrdersEl = document.getElementById('totalOrders');
    const totalSpentEl = document.getElementById('totalSpent');
    
    if (totalOrdersEl) totalOrdersEl.textContent = userOrders.length;
    if (totalSpentEl) totalSpentEl.textContent = totalSpent.toLocaleString();
}

// Dashboard Switching
function switchDashboard(dashboardType) {
    if (currentUserType !== 'admin' && dashboardType === 'admin') {
        showNotification('Accès refusé', 'error');
        return;
    }

    document.querySelectorAll('.dashboard-switch-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    switch (dashboardType) {
        case 'admin':
            showPage('adminDashboard');
            loadAdminDashboard();
            break;
        case 'agent':
            showPage('agentDashboard');
            loadAgentDashboard();
            break;
        case 'user':
            showPage('userDashboard');
            loadUserDashboard();
            break;
    }

    showNotification(`Basculé vers le dashboard ${dashboardType}`, 'success');
}

// Content Navigation
function showUserContent(contentId) {
    document.querySelectorAll('#userDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    const targetContent = document.getElementById(contentId);
    if (targetContent) {
        targetContent.classList.add('active');
        
        // Load content-specific data
        if (contentId === 'historiqueContent') {
            loadUserHistory();
        } else if (contentId === 'notificationsContent') {
            loadUserNotifications();
        } else if (contentId === 'reservationContent') {
            loadUserReservations();
        }
    }
}

function showAdminContent(contentId) {
    document.querySelectorAll('#adminDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    const targetContent = document.getElementById(contentId);
    if (targetContent) {
        targetContent.classList.add('active');
        
        // Load content-specific data
        if (contentId === 'adminActivitiesContent') {
            loadActivities();
        } else if (contentId === 'adminReviewsContent') {
            loadReviews();
        } else if (contentId === 'adminMessagesContent') {
            loadMessages();
        } else if (contentId === 'adminTestimonialsContent') {
            loadTestimonials();
        } else if (contentId === 'adminPaymentsContent') {
            loadPayments();
        } else if (contentId === 'adminNotificationsContent') {
            loadAdminNotifications();
        }
    }
}

function showAgentContent(contentId) {
    document.querySelectorAll('#agentDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    const targetContent = document.getElementById(contentId);
    if (targetContent) {
        targetContent.classList.add('active');
        
        // Load content-specific data
        if (contentId === 'agentStatsContent') {
            initializeAgentCharts();
        } else if (contentId === 'agentUsersContent') {
            loadAgentUsers();
        } else if (contentId === 'agentActivitiesContent') {
            loadAgentActivities();
        } else if (contentId === 'agentReviewsContent') {
            loadAgentReviews();
        } else if (contentId === 'agentTestimonialsContent') {
            loadAgentTestimonials();
        } else if (contentId === 'agentPaymentsContent') {
            loadAgentPayments();
        } else if (contentId === 'agentNotificationsContent') {
            loadAgentNotifications();
        } else if (contentId === 'agentReservationsContent') {
            loadAgentReservations();
        }
    }
}

// Navigation State Management
function setActiveNav(element) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

function setSidebarActive(element) {
    document.querySelectorAll('#userDashboard .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

function setAdminSidebarActive(element) {
    document.querySelectorAll('#adminDashboard .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

function setAgentSidebarActive(element) {
    document.querySelectorAll('#agentDashboard .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

// Menu Functions
function selectDay(element, day) {
    document.querySelectorAll('.day-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    element.classList.add('active');
    loadMenuForDay(day);
}

function loadMenuForDay(day) {
    const dayData = menuData[day];
    if (!dayData) return;
    
    loadMenuSection('matinMenu', dayData.matin || []);
    loadMenuSection('soirMenu', dayData.soir || []);
    loadMenuSection('boissonsMenu', dayData.boissons || []);
}

function loadMenuSection(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    items.forEach(item => {
        container.appendChild(createFoodCard(item));
    });
}

function createFoodCard(item) {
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

// Cart Functions
function addToCart(itemId, itemName, itemPrice) {
    const existingItem = cart.find(item => item.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: itemId,
            name: itemName,
            price: itemPrice,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    if (currentUser) {
        addNotification('admin', 'Panier', `${currentUser.firstName} ${currentUser.lastName} a ajouté ${itemName} au panier`, 'info');
    }
    showNotification('Plat ajouté au panier!', 'success');
}

function removeFromCart(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item && currentUser) {
        addNotification('admin', 'Panier', `${currentUser.firstName} ${currentUser.lastName} a retiré ${item.name} du panier`, 'info');
    }
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    showNotification('Plat retiré du panier', 'info');
}

function updateCartQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        updateCartDisplay();
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cartCount) cartCount.textContent = totalItems;
    if (cartTotal) cartTotal.textContent = `${totalPrice.toLocaleString()} FCFA`;
    
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
    
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Votre panier est vide</h3>
                    <p>Ajoutez des plats depuis le menu</p>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price.toLocaleString()} FCFA × ${item.quantity}</p>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
                        <button class="action-btn delete" onclick="removeFromCart('${item.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
}

function proceedToCheckout() {
    if (cart.length === 0) return;
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showPaymentModal(totalPrice);
}

// Payment Functions
function showPaymentModal(amount) {
    const modal = document.getElementById('paymentModal');
    const paymentAmount = document.getElementById('paymentAmount');
    
    if (paymentAmount) {
        paymentAmount.textContent = `${amount.toLocaleString()} FCFA`;
    }
    
    modal.classList.add('active');
    window.currentPaymentAmount = amount;
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
}

function showMobileMoneyModal(provider) {
    closePaymentModal();
    const modal = document.getElementById('mobileMoneyModal');
    const title = document.getElementById('mobileMoneyTitle');
    const amount = document.getElementById('mobileAmount');
    
    title.textContent = provider === 'mtn' ? 'MTN Mobile Money' : 'Orange Money';
    amount.value = `${window.currentPaymentAmount.toLocaleString()} FCFA`;
    
    modal.classList.add('active');
    window.currentPaymentProvider = provider;
}

function closeMobileMoneyModal() {
    document.getElementById('mobileMoneyModal').classList.remove('active');
}

function showBankModal(bank) {
    closePaymentModal();
    const modal = document.getElementById('bankModal');
    const title = document.getElementById('bankTitle');
    const amount = document.getElementById('bankAmount');
    
    const bankNames = {
        'uba': 'UBA',
        'afriland': 'Afriland First Bank',
        'ecobank': 'Eco Bank',
        'nfc': 'NFC Bank'
    };
    
    title.textContent = `Virement - ${bankNames[bank]}`;
    amount.value = `${window.currentPaymentAmount.toLocaleString()} FCFA`;
    
    modal.classList.add('active');
    window.currentPaymentProvider = bank;
}

function closeBankModal() {
    document.getElementById('bankModal').classList.remove('active');
}

function processPayment(method) {
    closePaymentModal();
    
    const totalPrice = window.currentPaymentAmount;
    
    showNotification('Traitement du paiement en cours...', 'info');
    
    setTimeout(() => {
        // Add payment record
        const payment = {
            id: payments.length + 1,
            userId: currentUser?.id || 1,
            userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Utilisateur',
            amount: totalPrice,
            method: method,
            status: 'pending',
            date: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };
        payments.push(payment);
        
        // Add orders
        cart.forEach(item => {
            orders.push({
                id: orders.length + 1,
                userId: currentUser?.id || 1,
                userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Utilisateur',
                dish: item.name,
                quantity: item.quantity,
                price: item.price * item.quantity,
                status: 'paid',
                paymentMethod: method,
                date: new Date().toISOString().slice(0, 16).replace('T', ' ')
            });
        });
        
        if (currentUser) {
            addNotification('all', 'Nouveau paiement', `${currentUser.firstName} ${currentUser.lastName} a effectué un paiement de ${totalPrice.toLocaleString()} FCFA`, 'success');
        }
        
        cart = [];
        updateCartDisplay();
        updateUserStats();
        
        showNotification(`Paiement réussi! Total: ${totalPrice.toLocaleString()} FCFA via ${method}`, 'success');
        showUserContent('historiqueContent');
        loadUserHistory();
    }, 2000);
}

// Handle mobile money form submission
async function handleMobileMoneyPayment(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    const phone = document.getElementById('mobileNumber').value;
    
    if (!phone) {
        showNotification('Veuillez entrer votre numéro de téléphone', 'warning');
        return;
    }
    
    // Validate phone number (basic validation for Cameroon numbers)
    const phoneRegex = /^(6[5-9]\d{7}|2[0-9]{8})$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
        showNotification('Numéro de téléphone invalide. Format: 6XXXXXXXX ou 2XXXXXXXX', 'warning');
        return;
    }
    
    if (spinner) spinner.style.display = 'inline-block';
    
    try {
        // Generate unique reference
        const reference = generatePaymentReference();
        
        // Store payment info for tracking
        pendingPayments.set(reference, {
            type: 'cart',
            amount: window.currentPaymentAmount,
            phone: phone,
            provider: window.currentPaymentProvider,
            timestamp: Date.now()
        });
        
        currentPaymentReference = reference;
        
        // Close mobile money modal
        closeMobileMoneyModal();
        
        // Initiate Campay payment
        const success = initiateMobileMoneyPayment(
            window.currentPaymentAmount,
            `Paiement commande - Cantine Universitaire`,
            reference,
            'cart'
        );
        
        if (success) {
            showNotification('Initialisation du paiement mobile...', 'info');
        }
        
    } catch (error) {
        console.error('Payment error:', error);
        showNotification('Erreur lors de l\'initialisation du paiement', 'error');
    } finally {
        if (spinner) spinner.style.display = 'none';
    }
}

// Generate unique payment reference
function generatePaymentReference() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `CU-${timestamp}-${random}`.toUpperCase();
}

// Complete cart payment after successful Campay payment
function completeCartPayment(paymentInfo, reference) {
    // Add orders from cart
    cart.forEach(item => {
        orders.push({
            id: orders.length + 1,
            userId: currentUser?.id || 1,
            userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Utilisateur',
            dish: item.name,
            quantity: item.quantity,
            price: item.price * item.quantity,
            status: 'paid',
            paymentMethod: 'Campay Mobile Money',
            paymentReference: reference,
            date: new Date().toISOString().slice(0, 16).replace('T', ' ')
        });
    });
    
    if (currentUser) {
        addNotification('all', 'Nouveau paiement', `${currentUser.firstName} ${currentUser.lastName} a effectué un paiement de ${paymentInfo.amount.toLocaleString()} FCFA`, 'success');
    }
    
    // Clear cart and update displays
    cart = [];
    updateCartDisplay();
    updateUserStats();
    
    // Show success and redirect to history
    setTimeout(() => {
        showUserContent('historiqueContent');
        loadUserHistory();
    }, 1000);
}

// Complete reservation payment after successful Campay payment
function completeReservationPayment(paymentInfo, reference) {
    const reservation = {
        id: reservations.length + 1,
        userId: currentUser?.id,
        userName: paymentInfo.customerName,
        email: paymentInfo.customerEmail,
        dishName: paymentInfo.dishName,
        dishPrice: paymentInfo.dishPrice,
        quantity: paymentInfo.quantity,
        totalPrice: paymentInfo.amount,
        date: paymentInfo.date,
        time: paymentInfo.time,
        message: paymentInfo.message || '',
        paymentMethod: 'Campay Mobile Money',
        paymentReference: reference,
        status: 'confirmed',
        eaten: false,
        createdAt: new Date().toISOString()
    };
    
    reservations.push(reservation);
    
    if (currentUser) {
        addNotification('all', 'Nouvelle réservation', `${paymentInfo.customerName} a fait une réservation pour ${paymentInfo.dishName}`, 'info');
    }
    
    closeReservationModal();
    loadUserReservations();
}

// Handle bank transfer form submission
async function handleBankPayment(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    const accountName = document.getElementById('accountName').value;
    const accountNumber = document.getElementById('accountNumber').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    setTimeout(() => {
        if (accountName && accountNumber) {
            closeBankModal();
            processPayment(window.currentPaymentProvider);
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

// Reservation Functions
function showReservationModal(itemId, itemName, itemPrice) {
    const modal = document.getElementById('reservationModal');
    const dishName = document.getElementById('reservationDishName');
    const price = document.getElementById('reservationPrice');
    const total = document.getElementById('reservationTotal');
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('reservationDate').min = today;
    
    dishName.textContent = `Plat: ${itemName}`;
    price.textContent = `Prix unitaire: ${itemPrice.toLocaleString()} FCFA`;
    total.textContent = `Total: ${(itemPrice * currentReservationQuantity).toLocaleString()} FCFA`;

    if (currentUser) {
        document.getElementById('reservationName').value = `${currentUser.firstName} ${currentUser.lastName}`;
        document.getElementById('reservationEmail').value = currentUser.email;
    }

    // Reset quantity
    currentReservationQuantity = 1;
    document.getElementById('reservationQuantity').textContent = currentReservationQuantity;

    window.currentReservationItem = { id: itemId, name: itemName, price: itemPrice };
    modal.classList.add('active');
}

function closeReservationModal() {
    document.getElementById('reservationModal').classList.remove('active');
    // Reset form
    document.getElementById('reservationForm').reset();
    document.getElementById('reservationPaymentSection').style.display = 'none';
    document.getElementById('screenshotSection').style.display = 'none';
    document.getElementById('payReservationBtn').style.display = 'inline-block';
    document.getElementById('confirmReservationBtn').style.display = 'none';
    currentReservationQuantity = 1;
}

function updateReservationQuantity(change) {
    currentReservationQuantity = Math.max(1, currentReservationQuantity + change);
    document.getElementById('reservationQuantity').textContent = currentReservationQuantity;
    
    if (window.currentReservationItem) {
        const total = document.getElementById('reservationTotal');
        total.textContent = `Total: ${(window.currentReservationItem.price * currentReservationQuantity).toLocaleString()} FCFA`;
    }
}

function payForReservation() {
    const totalAmount = window.currentReservationItem.price * currentReservationQuantity;
    
    // Hide pay button, show payment section
    document.getElementById('payReservationBtn').style.display = 'none';
    document.getElementById('reservationPaymentSection').style.display = 'block';
    
    // Store amount for payment
    window.currentPaymentAmount = totalAmount;
}

function showPaymentForReservation() {
    const totalAmount = window.currentReservationItem.price * currentReservationQuantity;
    window.currentPaymentAmount = totalAmount;
    
    // Get reservation details
    const name = document.getElementById('reservationName').value;
    const email = document.getElementById('reservationEmail').value;
    const date = document.getElementById('reservationDate').value;
    const time = document.getElementById('reservationTime').value;
    const message = document.getElementById('reservationMessage').value;
    
    if (!name || !email || !date || !time) {
        showNotification('Veuillez remplir tous les champs obligatoires', 'warning');
        return;
    }
    
    try {
        // Generate unique reference
        const reference = generatePaymentReference();
        
        // Store payment info for tracking
        pendingPayments.set(reference, {
            type: 'reservation',
            amount: totalAmount,
            customerName: name,
            customerEmail: email,
            dishName: window.currentReservationItem.name,
            dishPrice: window.currentReservationItem.price,
            quantity: currentReservationQuantity,
            date: date,
            time: time,
            message: message,
            timestamp: Date.now()
        });
        
        currentPaymentReference = reference;
        
        // Initiate Campay payment
        const success = initiateMobileMoneyPayment(
            totalAmount,
            `Réservation ${window.currentReservationItem.name} - ${name}`,
            reference,
            'reservation'
        );
        
        if (success) {
            showNotification('Initialisation du paiement de réservation...', 'info');
        }
        
    } catch (error) {
        console.error('Reservation payment error:', error);
        showNotification('Erreur lors de l\'initialisation du paiement', 'error');
    }
}

async function handleReservation(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const name = document.getElementById('reservationName').value;
    const email = document.getElementById('reservationEmail').value;
    const date = document.getElementById('reservationDate').value;
    const time = document.getElementById('reservationTime').value;
    const message = document.getElementById('reservationMessage').value;
    
    // Remove screenshot requirement since we're using Campay
    if (!name || !email || !date || !time) {
        showNotification('Veuillez remplir tous les champs obligatoires', 'warning');
        return;
    }
    
    if (spinner) spinner.style.display = 'inline-block';
    
    try {
        // Create reservation without payment (payment handled by Campay callback)
        const reservation = {
            id: reservations.length + 1,
            userId: currentUser?.id,
            userName: name,
            email: email,
            dishName: window.currentReservationItem.name,
            dishPrice: window.currentReservationItem.price,
            quantity: currentReservationQuantity,
            totalPrice: window.currentReservationItem.price * currentReservationQuantity,
            date: date,
            time: time,
            message: message,
            paymentMethod: 'En attente de paiement Campay',
            status: 'pending_payment',
            eaten: false,
            createdAt: new Date().toISOString()
        };
        
        // Only save reservation after successful payment
        window.pendingReservation = reservation;
        
        closeReservationModal();
        showNotification('Redirection vers le paiement sécurisé...', 'info');
        
        // Trigger Campay payment
        setTimeout(() => {
            showPaymentForReservation();
        }, 500);
        
    } catch (error) {
        console.error('Reservation error:', error);
        showNotification('Erreur lors de la création de la réservation', 'error');
    } finally {
        if (spinner) spinner.style.display = 'none';
    }
}

function loadUserReservations() {
    const container = document.getElementById('userReservationsList');
    if (!container) return;
    
    const userReservations = reservations.filter(reservation => 
        reservation.userId === currentUser?.id || reservation.email === currentUser?.email
    );
    
    if (userReservations.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar"></i>
                <h3>Aucune réservation</h3>
                <p>Vous n'avez pas encore fait de réservation</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = userReservations.map(reservation => `
        <div class="reservation-item">
            <div class="reservation-meta">
                <div class="reservation-dish">${reservation.dishName}</div>
                <div class="reservation-status">
                    <span class="status-badge ${reservation.status}">${reservation.status}</span>
                    ${reservation.eaten ? '<span class="status-badge confirmed">Consommé</span>' : '<span class="status-badge pending">Non consommé</span>'}
                </div>
            </div>
            <div class="reservation-details">
                <p><i class="fas fa-calendar"></i> ${reservation.date} à ${reservation.time}</p>
                <p><i class="fas fa-sort-numeric-up"></i> Quantité: ${reservation.quantity}</p>
                <p><i class="fas fa-money-bill"></i> Total: ${reservation.totalPrice.toLocaleString()} FCFA</p>
                <p><i class="fas fa-user"></i> ${reservation.userName}</p>
                <p><i class="fas fa-image"></i> Capture: ${reservation.screenshot}</p>
                ${reservation.message ? `<p><i class="fas fa-comment"></i> ${reservation.message}</p>` : ''}
            </div>
            <div class="reservation-actions">
                ${reservation.status === 'pending' ? `<button class="btn-secondary" onclick="showEditReservationModal(${reservation.id})">
                    <i class="fas fa-edit"></i> Modifier
                </button>` : ''}
                <button class="btn-primary" onclick="exportReservationPDF(${reservation.id})">
                    <i class="fas fa-file-pdf"></i> Exporter PDF
                </button>
            </div>
        </div>
    `).join('');
}

function showEditReservationModal(reservationId) {
    const reservation = reservations.find(r => r.id === reservationId);
    if (!reservation) return;
    
    const modal = document.getElementById('editReservationModal');
    
    document.getElementById('editReservationDate').value = reservation.date;
    document.getElementById('editReservationTime').value = reservation.time;
    document.getElementById('editReservationMessage').value = reservation.message || '';
    
    currentEditReservationQuantity = reservation.quantity;
    document.getElementById('editReservationQuantity').textContent = currentEditReservationQuantity;
    
    window.currentEditReservationId = reservationId;
    modal.classList.add('active');
}

function closeEditReservationModal() {
    document.getElementById('editReservationModal').classList.remove('active');
    currentEditReservationQuantity = 1;
}

function updateEditReservationQuantity(change) {
    currentEditReservationQuantity = Math.max(1, currentEditReservationQuantity + change);
    document.getElementById('editReservationQuantity').textContent = currentEditReservationQuantity;
}

async function handleEditReservation(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const date = document.getElementById('editReservationDate').value;
    const time = document.getElementById('editReservationTime').value;
    const message = document.getElementById('editReservationMessage').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    setTimeout(() => {
        const reservation = reservations.find(r => r.id === window.currentEditReservationId);
        if (reservation) {
            reservation.date = date;
            reservation.time = time;
            reservation.quantity = currentEditReservationQuantity;
            reservation.totalPrice = reservation.dishPrice * currentEditReservationQuantity;
            reservation.message = message;
            
            addNotification('all', 'Réservation modifiée', `${reservation.userName} a modifié sa réservation`, 'info');
            
            closeEditReservationModal();
            loadUserReservations();
            showNotification('Réservation modifiée avec succès!', 'success');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

// Admin Functions
function loadAdminStats() {
    const totalUsers = users.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.price, 0);
    const totalAgents = agents.length;
    
    const elements = {
        totalUsersCount: document.getElementById('totalUsersCount'),
        totalOrdersCount: document.getElementById('totalOrdersCount'),
        totalRevenueCount: document.getElementById('totalRevenueCount'),
        totalAgentsCount: document.getElementById('totalAgentsCount')
    };
    
    if (elements.totalUsersCount) elements.totalUsersCount.textContent = totalUsers;
    if (elements.totalOrdersCount) elements.totalOrdersCount.textContent = totalOrders;
    if (elements.totalRevenueCount) elements.totalRevenueCount.textContent = totalRevenue.toLocaleString();
    if (elements.totalAgentsCount) elements.totalAgentsCount.textContent = totalAgents;
}

function loadAdminUsers() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName} ${user.lastName}</td>
            <td>${user.email}</td>
            <td><span class="status-badge confirmed">${user.status}</span></td>
            <td>${user.joinDate}</td>
            <td><span class="status-badge ${user.verified ? 'confirmed' : 'pending'}">${user.verified ? 'Vérifié' : 'Non vérifié'}</span></td>
            <td>
                <button class="action-btn edit" onclick="showEditUserModal(${user.id})" title="Modifier">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete" onclick="deleteUser(${user.id})" title="Supprimer">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function loadAdminOrders() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.userName}</td>
            <td>${order.dish}</td>
            <td>${order.quantity}</td>
            <td>${order.price.toLocaleString()} FCFA</td>
            <td><span class="status-badge ${order.status}">${order.status}</span></td>
            <td>${order.date}</td>
            <td>
                <button class="action-btn edit" onclick="updateOrderStatus(${order.id})" title="Changer statut">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function loadAdminAgents() {
    const container = document.getElementById('agentsGrid');
    if (!container) return;
    
    container.innerHTML = agents.map(agent => `
        <div class="agent-card">
            <div class="agent-avatar">${agent.firstName.charAt(0)}${agent.lastName.charAt(0)}</div>
            <div class="agent-info">
                <h3>${agent.firstName} ${agent.lastName}</h3>
                <p>${agent.email}</p>
                <div class="agent-code">${agent.code}</div>
                <div class="agent-status">
                    <span class="status-badge ${agent.status}">${agent.status}</span>
                </div>
            </div>
            <div class="agent-actions">
                <button class="btn-secondary" onclick="editAgent(${agent.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-secondary" onclick="deleteAgent(${agent.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function loadAdminReservations() {
    const tbody = document.getElementById('adminReservationsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = reservations.map(reservation => `
        <tr>
            <td>${reservation.id}</td>
            <td>${reservation.userName}</td>
            <td>${reservation.dishName}</td>
            <td>${reservation.quantity}</td>
            <td>${reservation.date} ${reservation.time}</td>
            <td>${reservation.totalPrice.toLocaleString()} FCFA</td>
            <td><span class="status-badge ${reservation.status}">${reservation.status}</span></td>
            <td>
                <button class="action-btn edit" onclick="updateReservationStatus(${reservation.id})" title="Changer statut">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn ${reservation.eaten ? 'confirmed' : 'pending'}" onclick="toggleReservationEaten(${reservation.id})" title="Marquer comme ${reservation.eaten ? 'non consommé' : 'consommé'}">
                    <i class="fas fa-${reservation.eaten ? 'times' : 'check'}"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Agent Management
function showCreateAgentModal() {
    document.getElementById('createAgentModal').classList.add('active');
}

function closeCreateAgentModal() {
    document.getElementById('createAgentModal').classList.remove('active');
}

async function handleCreateAgent(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const firstName = document.getElementById('agentFirstName').value;
    const lastName = document.getElementById('agentLastName').value;
    const email = document.getElementById('agentEmail').value;
    const password = document.getElementById('agentPassword').value;
    const code = document.getElementById('agentCode').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    setTimeout(() => {
        if (firstName && lastName && email && password && code) {
            const newAgent = {
                id: agents.length + 1,
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password,
                code: code,
                status: 'active',
                createdDate: new Date().toLocaleDateString('fr-FR')
            };
            
            agents.push(newAgent);
            closeCreateAgentModal();
            loadAdminAgents();
            loadAdminStats();
            
            addNotification('admin', 'Nouvel agent', `Agent ${firstName} ${lastName} (${code}) créé`, 'success');
            showNotification(`Agent ${firstName} ${lastName} créé avec succès!`, 'success');
            
            document.getElementById('createAgentForm').reset();
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

// User Management
function showCreateUserModal() {
    if (currentUserType === 'agent' && !agentPermissions.canCreateUser) {
        showNotification('Permission refusée pour créer des utilisateurs', 'error');
        return;
    }
    document.getElementById('createUserModal').classList.add('active');
}

function closeCreateUserModal() {
    document.getElementById('createUserModal').classList.remove('active');
}

async function handleCreateUser(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const firstName = document.getElementById('newUserFirstName').value;
    const lastName = document.getElementById('newUserLastName').value;
    const email = document.getElementById('newUserEmail').value;
    const password = document.getElementById('newUserPassword').value;
    const status = document.getElementById('newUserStatus').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showNotification('Cette adresse email est déjà utilisée', 'error');
        if (spinner) spinner.style.display = 'none';
        return;
    }
    
    setTimeout(() => {
        if (firstName && lastName && email && password && status) {
            const newUser = {
                id: users.length + 1,
                firstName: firstName,
                lastName: lastName,
                email: email,
                status: status,
                verified: true, // Admin/Agent created users are pre-verified
                joinDate: new Date().toLocaleDateString('fr-FR')
            };
            
            users.push(newUser);
            closeCreateUserModal();
            
            if (currentUserType === 'admin') {
                loadAdminUsers();
                loadAdminStats();
            } else {
                loadAgentUsers();
            }
            
            addNotification('all', 'Nouvel utilisateur', `${firstName} ${lastName} a été créé par ${currentUserType === 'admin' ? 'admin' : 'agent'}`, 'info');
            showNotification(`Utilisateur ${firstName} ${lastName} créé avec succès!`, 'success');
            
            document.getElementById('createUserForm').reset();
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

function showEditUserModal(userId) {
    if (currentUserType === 'agent' && !agentPermissions.canEditUser) {
        showNotification('Permission refusée pour modifier des utilisateurs', 'error');
        return;
    }
    
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    document.getElementById('editUserFirstName').value = user.firstName;
    document.getElementById('editUserLastName').value = user.lastName;
    document.getElementById('editUserEmail').value = user.email;
    document.getElementById('editUserStatus').value = user.status;
    
    window.currentEditUserId = userId;
    document.getElementById('editUserModal').classList.add('active');
}

function closeEditUserModal() {
    document.getElementById('editUserModal').classList.remove('active');
}

async function handleEditUser(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const firstName = document.getElementById('editUserFirstName').value;
    const lastName = document.getElementById('editUserLastName').value;
    const email = document.getElementById('editUserEmail').value;
    const status = document.getElementById('editUserStatus').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    setTimeout(() => {
        const user = users.find(u => u.id === window.currentEditUserId);
        if (user) {
            user.firstName = firstName;
            user.lastName = lastName;
            user.email = email;
            user.status = status;
            
            closeEditUserModal();
            
            if (currentUserType === 'admin') {
                loadAdminUsers();
            } else {
                loadAgentUsers();
            }
            
            addNotification('all', 'Utilisateur modifié', `${firstName} ${lastName} a été modifié`, 'info');
            showNotification('Utilisateur modifié avec succès!', 'success');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

function deleteUser(userId) {
    if (currentUserType === 'agent' && !agentPermissions.canDeleteUser) {
        showNotification('Permission refusée pour supprimer des utilisateurs', 'error');
        return;
    }
    
    const user = users.find(u => u.id === userId);
    if (user && confirm(`Voulez-vous vraiment supprimer l'utilisateur ${user.firstName} ${user.lastName}?`)) {
        users = users.filter(u => u.id !== userId);
        
        if (currentUserType === 'admin') {
            loadAdminUsers();
            loadAdminStats();
        } else {
            loadAgentUsers();
        }
        
        addNotification('all', 'Utilisateur supprimé', `${user.firstName} ${user.lastName} a été supprimé`, 'warning');
        showNotification('Utilisateur supprimé', 'success');
    }
}

// Activity Logging
function addNotification(targetUserId, title, message, type) {
    notifications.push({
        id: notifications.length + 1,
        userId: targetUserId,
        title: title,
        message: message,
        type: type,
        timestamp: new Date().toLocaleString('fr-FR'),
        read: false
    });
    
    // Update notification counts
    updateNotificationCount('adminNotificationCount', 'admin');
    updateNotificationCount('agentNotificationCount', 'agent');
    updateNotificationCount('userNotificationCount', 'user');
}

function updateNotificationCount(elementId, userType) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let count = 0;
    if (userType === 'admin') {
        count = notifications.filter(n => (n.userId === 'admin' || n.userId === 'all') && !n.read).length;
    } else if (userType === 'agent') {
        count = notifications.filter(n => (n.userId === 'agent' || n.userId === 'all') && !n.read).length;
    } else if (userType === 'user' && currentUser) {
        count = notifications.filter(n => (n.userId === currentUser.id || n.userId === 'all') && !n.read).length;
    }
    
    element.textContent = count;
    element.style.display = count > 0 ? 'flex' : 'none';
}

function loadActivities() {
    const container = document.getElementById('activitiesList');
    if (!container) return;
    
    const recentActivities = activities.slice(-20).reverse();
    
    if (recentActivities.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-chart-line"></i>
                <h3>Aucune activité</h3>
                <p>Aucune activité récente à afficher</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = recentActivities.map(activity => `
        <div class="activity-item">
            <div class="activity-meta">
                <div class="activity-user">${activity.userName}</div>
                <div class="activity-time">${activity.timestamp}</div>
            </div>
            <div class="activity-description">${activity.action}</div>
        </div>
    `).join('');
}

function loadReviews() {
    const container = document.getElementById('reviewsList');
    if (!container) return;
    
    if (reviews.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-star"></i>
                <h3>Aucun avis</h3>
                <p>Aucun avis n'a été laissé pour le moment</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-meta">
                <div class="review-user">${review.userName}</div>
                <div class="review-time">${review.timestamp}</div>
            </div>
            <div class="review-content">
                <p><strong>${review.dishName}</strong></p>
                <p>${review.comment}</p>
                <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                ${review.reply ? `<div class="review-reply"><strong>Réponse:</strong> ${review.reply}</div>` : ''}
            </div>
            <div class="review-actions">
                <button class="btn-secondary" onclick="showReplyToReviewModal(${review.id})">
                    <i class="fas fa-reply"></i>
                    Répondre
                </button>
            </div>
        </div>
    `).join('');
}

function loadMessages() {
    const container = document.getElementById('messagesList');
    if (!container) return;
    
    if (messages.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-envelope"></i>
                <h3>Aucun message</h3>
                <p>Aucun message n'a été envoyé</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = messages.map(message => `
        <div class="message-item">
            <div class="message-meta">
                <div class="message-from">De: ${message.from}</div>
                <div class="message-time">${message.timestamp}</div>
            </div>
            <div class="message-content">
                <h4>${message.subject}</h4>
                <p>${message.content}</p>
                <p><strong>À:</strong> ${message.to === 'all' ? 'Tous les utilisateurs' : message.to}</p>
            </div>
        </div>
    `).join('');
}

function loadTestimonials() {
    const container = document.getElementById('testimonialsManagementList');
    if (!container) return;
    
    if (testimonials.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <h3>Aucun témoignage</h3>
                <p>Aucun témoignage n'a été soumis</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-management-item">
            <div class="testimonial-meta">
                <div class="testimonial-user">${testimonial.name}</div>
                <div class="testimonial-time">${testimonial.timestamp}</div>
                <div class="testimonial-status">
                    <span class="status-badge ${testimonial.status}">${testimonial.status}</span>
                </div>
            </div>
            <div class="testimonial-content">
                <div class="testimonial-rating">${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}</div>
                <p>${testimonial.message}</p>
                <p class="testimonial-email">${testimonial.email}</p>
            </div>
            <div class="testimonial-actions">
                ${testimonial.status === 'pending' ? `
                    <button class="btn-primary" onclick="approveTestimonial(${testimonial.id})">
                        <i class="fas fa-check"></i>
                        Approuver
                    </button>
                    <button class="btn-secondary" onclick="rejectTestimonial(${testimonial.id})">
                        <i class="fas fa-times"></i>
                        Rejeter
                    </button>
                ` : `
                    <button class="btn-secondary" onclick="toggleTestimonialStatus(${testimonial.id})">
                        <i class="fas fa-toggle-${testimonial.status === 'approved' ? 'off' : 'on'}"></i>
                        ${testimonial.status === 'approved' ? 'Désapprouver' : 'Approuver'}
                    </button>
                `}
            </div>
        </div>
    `).join('');
}

function loadPayments() {
    const tbody = document.getElementById('paymentsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = payments.map(payment => `
        <tr>
            <td>${payment.id}</td>
            <td>${payment.userName}</td>
            <td>${payment.amount.toLocaleString()} FCFA</td>
            <td>${payment.method}</td>
            <td><span class="status-badge ${payment.status}">${payment.status}</span></td>
            <td>${payment.date}</td>
            <td>
                <button class="action-btn edit" onclick="updatePaymentStatus(${payment.id})" title="Changer statut">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Food Management
function showAddFoodModal() {
    if (currentUserType === 'agent' && !agentPermissions.canManageMenu) {
        showNotification('Permission refusée pour gérer le menu', 'error');
        return;
    }
    document.getElementById('addFoodModal').classList.add('active');
}

function closeAddFoodModal() {
    document.getElementById('addFoodModal').classList.remove('active');
}

async function handleAddFood(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');

    const name = document.getElementById('foodName').value;
    const description = document.getElementById('foodDescription').value;
    const price = parseInt(document.getElementById('foodPrice').value);
    const category = document.getElementById('foodCategory').value;
    const day = document.getElementById('foodDay').value;
    const period = document.getElementById('foodPeriod').value;
    const imageFile = document.getElementById('foodImage').files[0];

    if (spinner) spinner.style.display = 'inline-block';

    setTimeout(() => {
        if (name && description && price && category && day && period && imageFile) {
            // Simulate image upload
            const imageUrl = 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400';

            const newFood = {
                id: `new_${Date.now()}`,
                name: name,
                description: description,
                price: price,
                category: category,
                rating: 4.0,
                reviews: 0,
                image: imageUrl
            };

            // Add to menu data
            if (!menuData[day]) menuData[day] = { matin: [], soir: [], boissons: [] };
            if (!menuData[day][period]) menuData[day][period] = [];
            menuData[day][period].push(newFood);

            closeAddFoodModal();

            addNotification('all', 'Nouveau plat', `Nouveau plat ajouté: ${name} (${day} - ${period})`, 'info');
            showNotification(`Plat "${name}" ajouté avec succès!`, 'success');

            document.getElementById('addFoodForm').reset();

            // Reload current day if viewing menu
            const activeDay = document.querySelector('.day-btn.active');
            if (activeDay) {
                const currentDay = activeDay.textContent.toLowerCase();
                if (currentDay === day) {
                    loadMenuForDay(day);
                }
            }
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

// Message Management
function showSendMessageModal() {
    const modal = document.getElementById('sendMessageModal');
    const recipientSelect = document.getElementById('messageRecipient');
    
    recipientSelect.innerHTML = '<option value="">Sélectionner un utilisateur</option><option value="all">Tous les utilisateurs</option>';
    users.forEach(user => {
        recipientSelect.innerHTML += `<option value="${user.id}">${user.firstName} ${user.lastName}</option>`;
    });
    
    modal.classList.add('active');
}

function closeSendMessageModal() {
    document.getElementById('sendMessageModal').classList.remove('active');
}

async function handleSendMessage(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const recipient = document.getElementById('messageRecipient').value;
    const subject = document.getElementById('messageSubject').value;
    const content = document.getElementById('messageContent').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    setTimeout(() => {
        if (recipient && subject && content) {
            const message = {
                id: messages.length + 1,
                from: currentUserType,
                to: recipient,
                subject: subject,
                content: content,
                timestamp: new Date().toLocaleString('fr-FR'),
                read: false
            };
            
            messages.push(message);
            closeSendMessageModal();
            loadMessages();
            
            addNotification('all', 'Nouveau message', `Message envoyé: ${subject}`, 'info');
            showNotification('Message envoyé avec succès!', 'success');
            
            document.getElementById('sendMessageForm').reset();
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

// Testimonial Management
async function handleTestimonial(event) {
    event.preventDefault();
    const spinner = document.getElementById('testimonialSpinner');
    
    const name = document.getElementById('testimonialName').value;
    const email = document.getElementById('testimonialEmail').value;
    const rating = parseInt(document.querySelector('.rating-input').getAttribute('data-selected') || 0);
    const message = document.getElementById('testimonialMessage').value;
    
    if (!rating) {
        showNotification('Veuillez sélectionner une note', 'warning');
        return;
    }
    
    if (spinner) spinner.style.display = 'inline-block';
    
    setTimeout(() => {
        if (name && email && rating && message) {
            const testimonial = {
                id: testimonials.length + 1,
                name: name,
                email: email,
                rating: rating,
                message: message,
                status: 'pending',
                timestamp: new Date().toLocaleString('fr-FR')
            };
            
            testimonials.push(testimonial);
            closeTestimonialModal();
            
            addNotification('all', 'Nouveau témoignage', `${name} a laissé un témoignage`, 'info');
            showNotification('Merci pour votre témoignage! Il sera publié après approbation.', 'success');
            
            document.getElementById('testimonialForm').reset();
            document.querySelector('.rating-input').setAttribute('data-selected', '0');
            highlightStars(0);
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

function approveTestimonial(testimonialId) {
    const testimonial = testimonials.find(t => t.id === testimonialId);
    if (testimonial) {
        testimonial.status = 'approved';
        loadTestimonials();
        loadLandingPageTestimonials();
        showNotification('Témoignage approuvé', 'success');
    }
}

function rejectTestimonial(testimonialId) {
    const testimonial = testimonials.find(t => t.id === testimonialId);
    if (testimonial) {
        testimonial.status = 'rejected';
        loadTestimonials();
        showNotification('Témoignage rejeté', 'info');
    }
}

function toggleTestimonialStatus(testimonialId) {
    const testimonial = testimonials.find(t => t.id === testimonialId);
    if (testimonial) {
        testimonial.status = testimonial.status === 'approved' ? 'rejected' : 'approved';
        loadTestimonials();
        loadLandingPageTestimonials();
        showNotification(`Témoignage ${testimonial.status === 'approved' ? 'approuvé' : 'rejeté'}`, 'success');
    }
}

function loadLandingPageTestimonials() {
    const container = document.getElementById('testimonialsContainer');
    if (!container) return;
    
    const approvedTestimonials = testimonials.filter(t => t.status === 'approved').slice(0, 3);
    
    if (approvedTestimonials.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <h3>Aucun témoignage</h3>
                <p>Soyez le premier à laisser un témoignage!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = approvedTestimonials.map(testimonial => `
        <div class="testimonial-card animate__animated animate__fadeInUp">
            <div class="testimonial-rating">
                ${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}
            </div>
            <p class="testimonial-text">"${testimonial.message}"</p>
            <div class="testimonial-author">
                <strong>${testimonial.name}</strong>
                <small>${testimonial.timestamp}</small>
            </div>
        </div>
    `).join('');
}

// Agent Functions
function loadAgentStats() {
    const todayOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        const today = new Date();
        return orderDate.toDateString() === today.toDateString();
    });
    
    const confirmedOrders = todayOrders.filter(order => order.status === 'confirmed' || order.status === 'paid');
    const pendingOrders = todayOrders.filter(order => order.status === 'pending');
    const todayReservations = reservations.filter(reservation => {
        const reservationDate = new Date(reservation.date);
        const today = new Date();
        return reservationDate.toDateString() === today.toDateString();
    });
    
    const elements = {
        agentOrdersCount: document.getElementById('agentOrdersCount'),
        agentConfirmedCount: document.getElementById('agentConfirmedCount'),
        agentPendingCount: document.getElementById('agentPendingCount'),
        agentReservationsCount: document.getElementById('agentReservationsCount')
    };
    
    if (elements.agentOrdersCount) elements.agentOrdersCount.textContent = todayOrders.length;
    if (elements.agentConfirmedCount) elements.agentConfirmedCount.textContent = confirmedOrders.length;
    if (elements.agentPendingCount) elements.agentPendingCount.textContent = pendingOrders.length;
    if (elements.agentReservationsCount) elements.agentReservationsCount.textContent = todayReservations.length;
}

function loadAgentUsers() {
    const tbody = document.getElementById('agentUsersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName} ${user.lastName}</td>
            <td>${user.email}</td>
            <td><span class="status-badge confirmed">${user.status}</span></td>
            <td>${user.joinDate}</td>
            <td><span class="status-badge ${user.verified ? 'confirmed' : 'pending'}">${user.verified ? 'Vérifié' : 'Non vérifié'}</span></td>
            <td>
                ${agentPermissions.canEditUser ? `
                    <button class="action-btn edit" onclick="showEditUserModal(${user.id})" title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                ` : ''}
                ${agentPermissions.canDeleteUser ? `
                    <button class="action-btn delete" onclick="deleteUser(${user.id})" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                ` : ''}
            </td>
        </tr>
    `).join('');
}

function loadAgentOrders() {
    const tbody = document.getElementById('agentOrdersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.userName}</td>
            <td>${order.dish}</td>
            <td>${order.quantity}</td>
            <td>${order.price.toLocaleString()} FCFA</td>
            <td><span class="status-badge ${order.status}">${order.status}</span></td>
            <td>${order.date}</td>
            <td>
                <button class="action-btn edit" onclick="updateOrderStatus(${order.id})" title="Changer statut">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function loadAgentReservations() {
    const tbody = document.getElementById('agentReservationsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = reservations.map(reservation => `
        <tr>
            <td>${reservation.id}</td>
            <td>${reservation.userName}</td>
            <td>${reservation.dishName}</td>
            <td>${reservation.quantity}</td>
            <td>${reservation.date} ${reservation.time}</td>
            <td>${reservation.totalPrice.toLocaleString()} FCFA</td>
            <td><span class="status-badge ${reservation.status}">${reservation.status}</span></td>
            <td><span class="status-badge ${reservation.eaten ? 'confirmed' : 'pending'}">${reservation.eaten ? 'Oui' : 'Non'}</span></td>
            <td>
                <button class="action-btn edit" onclick="updateReservationStatus(${reservation.id})" title="Changer statut">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn ${reservation.eaten ? 'confirmed' : 'pending'}" onclick="toggleReservationEaten(${reservation.id})" title="Marquer comme ${reservation.eaten ? 'non consommé' : 'consommé'}">
                    <i class="fas fa-${reservation.eaten ? 'times' : 'check'}"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function loadAgentActivities() {
    const container = document.getElementById('agentActivitiesList');
    if (!container) return;
    
    const recentActivities = activities.slice(-20).reverse();
    
    if (recentActivities.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-chart-line"></i>
                <h3>Aucune activité</h3>
                <p>Aucune activité récente à afficher</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = recentActivities.map(activity => `
        <div class="activity-item">
            <div class="activity-meta">
                <div class="activity-user">${activity.userName}</div>
                <div class="activity-time">${activity.timestamp}</div>
            </div>
            <div class="activity-description">${activity.action}</div>
        </div>
    `).join('');
}

function loadAgentReviews() {
    const container = document.getElementById('agentReviewsList');
    if (!container) return;
    
    if (reviews.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-star"></i>
                <h3>Aucun avis</h3>
                <p>Aucun avis n'a été laissé pour le moment</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-meta">
                <div class="review-user">${review.userName}</div>
                <div class="review-time">${review.timestamp}</div>
            </div>
            <div class="review-content">
                <p><strong>${review.dishName}</strong></p>
                <p>${review.comment}</p>
                <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                ${review.reply ? `<div class="review-reply"><strong>Réponse:</strong> ${review.reply}</div>` : ''}
            </div>
            <div class="review-actions">
                <button class="btn-secondary" onclick="showReplyToReviewModal(${review.id})">
                    <i class="fas fa-reply"></i>
                    Répondre
                </button>
                <button class="btn-secondary" onclick="likeReview(${review.id})">
                    <i class="fas fa-thumbs-up"></i>
                    J'aime
                </button>
            </div>
        </div>
    `).join('');
}

function loadAgentTestimonials() {
    const container = document.getElementById('agentTestimonialsManagementList');
    if (!container) return;
    
    if (testimonials.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <h3>Aucun témoignage</h3>
                <p>Aucun témoignage n'a été soumis</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-management-item">
            <div class="testimonial-meta">
                <div class="testimonial-user">${testimonial.name}</div>
                <div class="testimonial-time">${testimonial.timestamp}</div>
                <div class="testimonial-status">
                    <span class="status-badge ${testimonial.status}">${testimonial.status}</span>
                </div>
            </div>
            <div class="testimonial-content">
                <div class="testimonial-rating">${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}</div>
                <p>${testimonial.message}</p>
                <p class="testimonial-email">${testimonial.email}</p>
            </div>
            <div class="testimonial-actions">
                ${testimonial.status === 'pending' ? `
                    <button class="btn-primary" onclick="approveTestimonial(${testimonial.id})">
                        <i class="fas fa-check"></i>
                        Approuver
                    </button>
                    <button class="btn-secondary" onclick="rejectTestimonial(${testimonial.id})">
                        <i class="fas fa-times"></i>
                        Rejeter
                    </button>
                ` : `
                    <button class="btn-secondary" onclick="toggleTestimonialStatus(${testimonial.id})">
                        <i class="fas fa-toggle-${testimonial.status === 'approved' ? 'off' : 'on'}"></i>
                        ${testimonial.status === 'approved' ? 'Désapprouver' : 'Approuver'}
                    </button>
                `}
            </div>
        </div>
    `).join('');
}

function loadAgentPayments() {
    const tbody = document.getElementById('agentPaymentsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = payments.map(payment => `
        <tr>
            <td>${payment.id}</td>
            <td>${payment.userName}</td>
            <td>${payment.amount.toLocaleString()} FCFA</td>
            <td>${payment.method}</td>
            <td><span class="status-badge ${payment.status}">${payment.status}</span></td>
            <td>${payment.date}</td>
            <td>
                ${agentPermissions.canManagePayments ? `
                    <button class="action-btn edit" onclick="updatePaymentStatus(${payment.id})" title="Changer statut">
                        <i class="fas fa-edit"></i>
                    </button>
                ` : 'N/A'}
            </td>
        </tr>
    `).join('');
}

function loadAgentNotifications() {
    const container = document.getElementById('agentNotificationsList');
    if (!container) return;
    
    const agentNotifications = notifications.filter(n => n.userId === 'agent' || n.userId === 'all');
    
    if (agentNotifications.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell"></i>
                <h3>Aucune notification</h3>
                <p>Aucune notification pour le moment</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = agentNotifications.map(notification => `
        <div class="notification-item ${notification.read ? 'read' : 'unread'}">
            <div class="notification-meta">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-time">${notification.timestamp}</div>
            </div>
            <div class="notification-message">${notification.message}</div>
        </div>
    `).join('');
}

function loadAdminNotifications() {
    const container = document.getElementById('adminNotificationsList');
    if (!container) return;
    
    const adminNotifications = notifications.filter(n => n.userId === 'admin' || n.userId === 'all');
    
    if (adminNotifications.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell"></i>
                <h3>Aucune notification</h3>
                <p>Aucune notification pour le moment</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = adminNotifications.map(notification => `
        <div class="notification-item ${notification.read ? 'read' : 'unread'}">
            <div class="notification-meta">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-time">${notification.timestamp}</div>
            </div>
            <div class="notification-message">${notification.message}</div>
        </div>
    `).join('');
}

function handleAgentImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        addNotification('admin', 'Upload image', `Agent A237 a uploadé une image: ${file.name}`, 'info');
        showNotification(`Image "${file.name}" uploadée avec succès!`, 'success');
    }
}

// Review Functions
function showReviewModal(dishName) {
    const modal = document.getElementById('userReviewModal');
    document.getElementById('reviewDishName').textContent = dishName;
    modal.classList.add('active');
    window.currentReviewDish = dishName;
    initializeReviewRating();
}

function closeReviewModal() {
    document.getElementById('userReviewModal').classList.remove('active');
}

function initializeReviewRating() {
    const stars = document.querySelectorAll('#userReviewModal .rating-input .star');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            updateReviewRating(rating);
        });
        
        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            highlightReviewStars(rating);
        });
    });
    
    document.querySelector('#userReviewModal .rating-input').addEventListener('mouseleave', function() {
        const selectedRating = parseInt(document.querySelector('#userReviewModal .rating-input').getAttribute('data-selected') || 0);
        highlightReviewStars(selectedRating);
    });
}

function updateReviewRating(rating) {
    document.querySelector('#userReviewModal .rating-input').setAttribute('data-selected', rating);
    highlightReviewStars(rating);
}

function highlightReviewStars(rating) {
    const stars = document.querySelectorAll('#userReviewModal .rating-input .star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.style.color = '#F59E0B';
        } else {
            star.style.color = '#D1D5DB';
        }
    });
}

async function handleUserReview(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    const rating = parseInt(document.querySelector('#userReviewModal .rating-input').getAttribute('data-selected') || 0);
    const comment = document.getElementById('reviewComment').value;
    const dishName = window.currentReviewDish;

    if (!rating) {
        showNotification('Veuillez sélectionner une note', 'warning');
        return;
    }

    if (spinner) spinner.style.display = 'inline-block';

    setTimeout(() => {
        if (currentUser && rating && comment && dishName) {
            reviews.push({
                id: reviews.length + 1,
                userId: currentUser.id,
                userName: `${currentUser.firstName} ${currentUser.lastName}`,
                dishName: dishName,
                rating: rating,
                comment: comment,
                reply: null,
                timestamp: new Date().toLocaleString('fr-FR')
            });
            
            closeReviewModal();
            addNotification('all', 'Nouvel avis', `${currentUser.firstName} ${currentUser.lastName} a laissé un avis sur ${dishName}`, 'info');
            showNotification('Votre avis a été enregistré !', 'success');
            
            document.getElementById('userReviewForm').reset();
            document.querySelector('#userReviewModal .rating-input').setAttribute('data-selected', '0');
            highlightReviewStars(0);
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

function showReplyToReviewModal(reviewId) {
    const review = reviews.find(r => r.id === reviewId);
    if (!review) return;
    
    document.getElementById('replyReviewContext').textContent = `Avis de ${review.userName} sur ${review.dishName}`;
    document.getElementById('replyOriginalReview').innerHTML = `
        <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
        <p>${review.comment}</p>
    `;
    
    window.currentReplyReviewId = reviewId;
    document.getElementById('replyToReviewModal').classList.add('active');
}

function closeReplyToReviewModal() {
    document.getElementById('replyToReviewModal').classList.remove('active');
}

async function handleReplyToReview(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const replyType = document.getElementById('replyType').value;
    const replyMessage = document.getElementById('replyMessage').value;
    
    if (spinner) spinner.style.display = 'inline-block';
    
    setTimeout(() => {
        const review = reviews.find(r => r.id === window.currentReplyReviewId);
        if (review && replyType && replyMessage) {
            review.reply = replyMessage;
            
            if (replyType === 'email') {
                // Simulate email sending
                addNotification('admin', 'Email envoyé', `Email de réponse envoyé à ${review.userName}`, 'success');
            }
            
            closeReplyToReviewModal();
            
            // Reload reviews in both admin and agent dashboards
            loadReviews();
            loadAgentReviews();
            
            showNotification(`Réponse ${replyType === 'email' ? 'envoyée par email' : 'ajoutée au système'}!`, 'success');
            
            document.getElementById('replyToReviewForm').reset();
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

function likeReview(reviewId) {
    const review = reviews.find(r => r.id === reviewId);
    if (review) {
        review.likes = (review.likes || 0) + 1;
        addNotification('admin', 'Avis aimé', `Avis de ${review.userName} sur ${review.dishName} a reçu un like`, 'info');
        showNotification(`Vous avez aimé l'avis de ${review.userName}`, 'info');
        
        // Reload reviews
        loadReviews();
        loadAgentReviews();
    }
}

// Order Management
function updateOrderStatus(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        const statuses = ['pending', 'confirmed', 'paid', 'completed'];
        const currentIndex = statuses.indexOf(order.status);
        const nextIndex = (currentIndex + 1) % statuses.length;
        order.status = statuses[nextIndex];
        
        if (currentUserType === 'admin') {
            loadAdminOrders();
            addNotification('all', 'Statut commande', `Commande #${orderId} mise à jour: ${order.status}`, 'info');
        } else if (currentUserType === 'agent') {
            loadAgentOrders();
            loadAgentStats();
            addNotification('all', 'Statut commande', `Commande #${orderId} mise à jour par agent: ${order.status}`, 'info');
        }
        
        showNotification(`Statut mis à jour: ${order.status}`, 'success');
    }
}

function updateReservationStatus(reservationId) {
    const reservation = reservations.find(r => r.id === reservationId);
    if (reservation) {
        const statuses = ['pending', 'confirmed', 'completed', 'cancelled'];
        const currentIndex = statuses.indexOf(reservation.status);
        const nextIndex = (currentIndex + 1) % statuses.length;
        reservation.status = statuses[nextIndex];
        
        // Send email notification to user if confirmed
        if (reservation.status === 'confirmed') {
            addNotification(reservation.userId, 'Réservation confirmée', `Votre réservation pour ${reservation.dishName} a été confirmée`, 'success');
        }
        
        loadAdminReservations();
        loadAgentReservations();
        addNotification('all', 'Statut réservation', `Réservation #${reservationId} mise à jour: ${reservation.status}`, 'info');
        showNotification(`Statut de réservation mis à jour: ${reservation.status}`, 'success');
    }
}

function toggleReservationEaten(reservationId) {
    const reservation = reservations.find(r => r.id === reservationId);
    if (reservation) {
        reservation.eaten = !reservation.eaten;
        
        loadAdminReservations();
        loadAgentReservations();
        addNotification('all', 'Réservation consommée', `Réservation #${reservationId} marquée comme ${reservation.eaten ? 'consommée' : 'non consommée'}`, 'info');
        showNotification(`Réservation marquée comme ${reservation.eaten ? 'consommée' : 'non consommée'}`, 'success');
    }
}

function updatePaymentStatus(paymentId) {
    if (currentUserType === 'agent' && !agentPermissions.canManagePayments) {
        showNotification('Permission refusée pour gérer les paiements', 'error');
        return;
    }
    
    const payment = payments.find(p => p.id === paymentId);
    if (payment) {
        const statuses = ['pending', 'confirmed', 'failed'];
        const currentIndex = statuses.indexOf(payment.status);
        const nextIndex = (currentIndex + 1) % statuses.length;
        payment.status = statuses[nextIndex];
        
        loadPayments();
        loadAgentPayments();
        addNotification('all', 'Statut paiement', `Paiement #${paymentId} mis à jour: ${payment.status}`, 'info');
        showNotification(`Statut de paiement mis à jour: ${payment.status}`, 'success');
    }
}

// User History
function loadUserHistory() {
    const container = document.getElementById('userHistoryList');
    if (!container) return;
    
    const userOrders = orders.filter(order => order.userId === currentUser?.id);
    
    if (userOrders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clock"></i>
                <h3>Aucune commande</h3>
                <p>Vous n'avez pas encore passé de commande</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = userOrders.map(order => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${order.dish}</h4>
                <p>Quantité: ${order.quantity} - Prix: ${order.price.toLocaleString()} FCFA</p>
                <p>Date: ${order.date}</p>
                ${order.paymentMethod ? `<p>Paiement: ${order.paymentMethod}</p>` : ''}
            </div>
            <span class="status-badge ${order.status}">${order.status}</span>
        </div>
    `).join('');
}

function loadUserNotifications() {
    const container = document.getElementById('userNotificationsList');
    if (!container) return;
    
    const userMessages = notifications.filter(msg => 
        msg.userId === 'all' || msg.userId === currentUser?.id
    );
    
    if (userMessages.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell"></i>
                <h3>Aucune notification</h3>
                <p>Vous n'avez pas de nouvelles notifications</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = userMessages.map(notification => `
        <div class="notification-item ${notification.read ? 'read' : 'unread'}">
            <div class="notification-meta">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-time">${notification.timestamp}</div>
            </div>
            <div class="notification-message">${notification.message}</div>
        </div>
    `).join('');
}

// Agent Permissions
function loadAgentPermissions() {
    const elements = {
        agentCanCreateUser: document.getElementById('agentCanCreateUser'),
        agentCanEditUser: document.getElementById('agentCanEditUser'),
        agentCanDeleteUser: document.getElementById('agentCanDeleteUser'),
        agentCanManageMenu: document.getElementById('agentCanManageMenu'),
        agentCanManagePayments: document.getElementById('agentCanManagePayments')
    };
    
    if (elements.agentCanCreateUser) elements.agentCanCreateUser.checked = agentPermissions.canCreateUser;
    if (elements.agentCanEditUser) elements.agentCanEditUser.checked = agentPermissions.canEditUser;
    if (elements.agentCanDeleteUser) elements.agentCanDeleteUser.checked = agentPermissions.canDeleteUser;
    if (elements.agentCanManageMenu) elements.agentCanManageMenu.checked = agentPermissions.canManageMenu;
    if (elements.agentCanManagePayments) elements.agentCanManagePayments.checked = agentPermissions.canManagePayments;
    
    // Add event listeners
    Object.keys(elements).forEach(key => {
        if (elements[key]) {
            elements[key].addEventListener('change', function() {
                const permission = key.replace('agent', '').replace(/([A-Z])/g, (letter) => letter.toLowerCase());
                const permissionKey = 'can' + key.replace('agentCan', '');
                agentPermissions[permissionKey] = this.checked;
                
                // Update agent UI based on permissions
                updateAgentUIPermissions();
                
                showNotification(`Permission ${permission} ${this.checked ? 'accordée' : 'révoquée'} pour les agents`, 'info');
            });
        }
    });
}

function updateAgentUIPermissions() {
    // Show/hide buttons based on permissions
    const createUserBtn = document.getElementById('agentCreateUserBtn');
    const addFoodBtn = document.getElementById('agentAddFoodBtn');
    
    if (createUserBtn) {
        createUserBtn.style.display = agentPermissions.canCreateUser ? 'inline-block' : 'none';
    }
    if (addFoodBtn) {
        addFoodBtn.style.display = agentPermissions.canManageMenu ? 'inline-block' : 'none';
    }
}

// PDF Export Functions
function exportUsersPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Liste des Utilisateurs', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${users.length} utilisateurs`, 20, 40);
    
    let yPos = 60;
    users.forEach((user, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${user.firstName} ${user.lastName}`, 20, yPos);
        doc.text(`   Email: ${user.email}`, 20, yPos + 7);
        doc.text(`   Statut: ${user.status} | Vérifié: ${user.verified ? 'Oui' : 'Non'}`, 20, yPos + 14);
        doc.text(`   Inscrit le: ${user.joinDate}`, 20, yPos + 21);
        yPos += 35;
    });
    
    doc.save('utilisateurs.pdf');
    addNotification('admin', 'Export PDF', 'Export PDF des utilisateurs généré', 'success');
    showNotification('PDF des utilisateurs exporté avec succès!', 'success');
}

function exportOrdersPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Liste des Commandes', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${orders.length} commandes`, 20, 40);
    
    let yPos = 60;
    orders.forEach((order, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${order.dish} - ${order.userName}`, 20, yPos);
        doc.text(`   Prix: ${order.price.toLocaleString()} FCFA | Statut: ${order.status}`, 20, yPos + 7);
        doc.text(`   Date: ${order.date}`, 20, yPos + 14);
        yPos += 25;
    });
    
    doc.save('commandes.pdf');
    addNotification('admin', 'Export PDF', 'Export PDF des commandes généré', 'success');
    showNotification('PDF des commandes exporté avec succès!', 'success');
}

function exportReservationsPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Liste des Réservations', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${reservations.length} réservations`, 20, 40);
    
    let yPos = 60;
    reservations.forEach((reservation, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${reservation.dishName} - ${reservation.userName}`, 20, yPos);
        doc.text(`   Date: ${reservation.date} ${reservation.time}`, 20, yPos + 7);
        doc.text(`   Quantité: ${reservation.quantity} | Total: ${reservation.totalPrice.toLocaleString()} FCFA`, 20, yPos + 14);
        doc.text(`   Statut: ${reservation.status} | Consommé: ${reservation.eaten ? 'Oui' : 'Non'}`, 20, yPos + 21);
        yPos += 30;
    });
    
    doc.save('reservations.pdf');
    addNotification('admin', 'Export PDF', 'Export PDF des réservations généré', 'success');
    showNotification('PDF des réservations exporté avec succès!', 'success');
}

function exportActivitiesPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Activités des Utilisateurs', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${activities.length} activités`, 20, 40);
    
    let yPos = 60;
    activities.forEach((activity, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${activity.userName} - ${activity.action}`, 20, yPos);
        doc.text(`   Date: ${activity.timestamp}`, 20, yPos + 7);
        yPos += 20;
    });
    
    doc.save('activites.pdf');
    addNotification('admin', 'Export PDF', 'Export PDF des activités généré', 'success');
    showNotification('PDF des activités exporté avec succès!', 'success');
}

function exportReviewsPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Avis des Utilisateurs', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${reviews.length} avis`, 20, 40);
    
    let yPos = 60;
    reviews.forEach((review, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${review.dishName} - ${review.userName}`, 20, yPos);
        doc.text(`   Note: ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)} (${review.rating}/5)`, 20, yPos + 7);
        doc.text(`   Commentaire: ${review.comment}`, 20, yPos + 14);
        doc.text(`   Date: ${review.timestamp}`, 20, yPos + 21);
        yPos += 30;
    });
    
    doc.save('avis.pdf');
    addNotification('admin', 'Export PDF', 'Export PDF des avis généré', 'success');
    showNotification('PDF des avis exporté avec succès!', 'success');
}

function exportTestimonialsPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Témoignages', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${testimonials.length} témoignages`, 20, 40);
    
    let yPos = 60;
    testimonials.forEach((testimonial, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${testimonial.name} (${testimonial.email})`, 20, yPos);
        doc.text(`   Note: ${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)} (${testimonial.rating}/5)`, 20, yPos + 7);
        doc.text(`   Message: ${testimonial.message}`, 20, yPos + 14);
        doc.text(`   Statut: ${testimonial.status} | Date: ${testimonial.timestamp}`, 20, yPos + 21);
        yPos += 30;
    });
    
    doc.save('temoignages.pdf');
    addNotification('admin', 'Export PDF', 'Export PDF des témoignages généré', 'success');
    showNotification('PDF des témoignages exporté avec succès!', 'success');
}

function exportPaymentsPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Paiements', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${payments.length} paiements`, 20, 40);
    
    let yPos = 60;
    payments.forEach((payment, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${payment.userName} - ${payment.amount.toLocaleString()} FCFA`, 20, yPos);
        doc.text(`   Méthode: ${payment.method} | Statut: ${payment.status}`, 20, yPos + 7);
        doc.text(`   Date: ${payment.date}`, 20, yPos + 14);
        yPos += 25;
    });
    
    doc.save('paiements.pdf');
    addNotification('admin', 'Export PDF', 'Export PDF des paiements généré', 'success');
    showNotification('PDF des paiements exporté avec succès!', 'success');
}

function exportUserReservations() {
    if (!currentUser) return;
    
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    const userReservations = reservations.filter(r => r.userId === currentUser.id);
    
    doc.setFontSize(18);
    doc.text('Mes Réservations', 20, 20);
    doc.setFontSize(12);
    doc.text(`Utilisateur: ${currentUser.firstName} ${currentUser.lastName}`, 20, 30);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 40);
    doc.text(`Total: ${userReservations.length} réservations`, 20, 50);
    
    let yPos = 70;
    userReservations.forEach((reservation, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${reservation.dishName}`, 20, yPos);
        doc.text(`   Date: ${reservation.date} ${reservation.time}`, 20, yPos + 7);
        doc.text(`   Quantité: ${reservation.quantity} | Total: ${reservation.totalPrice.toLocaleString()} FCFA`, 20, yPos + 14);
        doc.text(`   Statut: ${reservation.status}`, 20, yPos + 21);
        yPos += 30;
    });
    
    doc.save('mes_reservations.pdf');
    showNotification('PDF de vos réservations exporté avec succès!', 'success');
}

function exportUserHistory() {
    if (!currentUser) return;
    
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    
    doc.setFontSize(18);
    doc.text('Mon Historique de Commandes', 20, 20);
    doc.setFontSize(12);
    doc.text(`Utilisateur: ${currentUser.firstName} ${currentUser.lastName}`, 20, 30);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 40);
    doc.text(`Total: ${userOrders.length} commandes`, 20, 50);
    
    let yPos = 70;
    userOrders.forEach((order, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${order.dish}`, 20, yPos);
        doc.text(`   Quantité: ${order.quantity} | Prix: ${order.price.toLocaleString()} FCFA`, 20, yPos + 7);
        doc.text(`   Statut: ${order.status} | Date: ${order.date}`, 20, yPos + 14);
        yPos += 25;
    });
    
    doc.save('mon_historique.pdf');
    showNotification('PDF de votre historique exporté avec succès!', 'success');
}

function exportReservationPDF(reservationId) {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    
    const reservation = reservations.find(r => r.id === reservationId);
    if (!reservation) return;
    
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Reçu de Réservation', 20, 20);
    doc.setFontSize(12);
    doc.text(`Réservation #${reservation.id}`, 20, 40);
    doc.text(`Nom: ${reservation.userName}`, 20, 50);
    doc.text(`Email: ${reservation.email}`, 20, 60);
    doc.text(`Plat: ${reservation.dishName}`, 20, 70);
    doc.text(`Quantité: ${reservation.quantity}`, 20, 80);
    doc.text(`Prix unitaire: ${reservation.dishPrice.toLocaleString()} FCFA`, 20, 90);
    doc.text(`Total: ${reservation.totalPrice.toLocaleString()} FCFA`, 20, 100);
    doc.text(`Date de réservation: ${reservation.date}`, 20, 110);
    doc.text(`Heure: ${reservation.time}`, 20, 120);
    doc.text(`Statut: ${reservation.status}`, 20, 130);
    doc.text(`Consommé: ${reservation.eaten ? 'Oui' : 'Non'}`, 20, 140);
    if (reservation.message) {
        doc.text(`Message: ${reservation.message}`, 20, 150);
    }
    doc.text(`Capture de paiement: ${reservation.screenshot}`, 20, 160);
    doc.text(`Date de création: ${new Date(reservation.createdAt).toLocaleDateString('fr-FR')}`, 20, 170);
    
    doc.save(`reservation_${reservation.id}.pdf`);
    showNotification('Reçu de réservation exporté avec succès!', 'success');
}

function exportAllData() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('Rapport Complet - Cantine Universitaire', 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 35);
    
    // Summary
    doc.setFontSize(16);
    doc.text('Résumé', 20, 55);
    doc.setFontSize(12);
    doc.text(`Utilisateurs: ${users.length}`, 20, 70);
    doc.text(`Agents: ${agents.length}`, 20, 80);
    doc.text(`Commandes: ${orders.length}`, 20, 90);
    doc.text(`Réservations: ${reservations.length}`, 20, 100);
    doc.text(`Paiements: ${payments.length}`, 20, 110);
    doc.text(`Avis: ${reviews.length}`, 20, 120);
    doc.text(`Témoignages: ${testimonials.length}`, 20, 130);
    
    const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
    doc.text(`Revenus totaux: ${totalRevenue.toLocaleString()} FCFA`, 20, 140);
    
    doc.save('rapport_complet.pdf');
    addNotification('admin', 'Export complet', 'Rapport complet exporté en PDF', 'success');
    showNotification('Rapport complet exporté avec succès!', 'success');
}

// Charts Initialization
function initializeCharts() {
    // Orders Chart
    const ordersCtx = document.getElementById('ordersChart');
    if (ordersCtx) {
        new Chart(ordersCtx, {
            type: 'line',
            data: {
                labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
                datasets: [{
                    label: 'Commandes',
                    data: [12, 19, 15, 25, 22, 18, 8],
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }
    
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Revenus (FCFA)',
                    data: [450000, 520000, 480000, 600000, 580000, 650000],
                    backgroundColor: 'rgba(16, 185, 129, 0.5)',
                    borderColor: 'rgb(16, 185, 129)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

function initializeAgentCharts() {
    // Agent Performance Chart
    const performanceCtx = document.getElementById('agentPerformanceChart');
    if (performanceCtx) {
        new Chart(performanceCtx, {
            type: 'doughnut',
            data: {
                labels: ['Confirmées', 'En attente', 'Complétées'],
                datasets: [{
                    data: [65, 20, 15],
                    backgroundColor: [
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(59, 130, 246, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                }
            }
        });
    }
    
    // Agent Orders Chart
    const agentOrdersCtx = document.getElementById('agentOrdersChart');
    if (agentOrdersCtx) {
        new Chart(agentOrdersCtx, {
            type: 'line',
            data: {
                labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
                datasets: [{
                    label: 'Commandes traitées',
                    data: [45, 52, 48, 61],
                    borderColor: 'rgb(249, 115, 22)',
                    backgroundColor: 'rgba(249, 115, 22, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }
}

// Utility Functions
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Mobile Menu Functions
function toggleMobileMenu() {
    const sidebar = document.getElementById('userSidebar');
    if (sidebar) {
        sidebar.classList.toggle('mobile-open');
    }
}

function toggleAdminMobileMenu() {
    const sidebar = document.getElementById('adminSidebar');
    if (sidebar) {
        sidebar.classList.toggle('mobile-open');
    }
}

function toggleAgentMobileMenu() {
    const sidebar = document.getElementById('agentSidebar');
    if (sidebar) {
        sidebar.classList.toggle('mobile-open');
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type} animate__animated animate__fadeInRight`;
    
    const iconClass = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    }[type] || 'fas fa-info-circle';
    
    notification.innerHTML = `
        <i class="${iconClass}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('animate__fadeInRight');
        notification.classList.add('animate__fadeOutRight');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize application
    initializeSampleData();
    initializeTheme();
    
    // Initialize Campay payment system
    setTimeout(() => {
        initializeCampay();
    }, 1000); // Wait for Campay SDK to load
    
    // Initialize time display
    setInterval(updateTimeDisplay, 1000);
    updateTimeDisplay();
    
    // Load landing page testimonials
    loadLandingPageTestimonials();
    
    // Form event listeners
    const forms = {
        loginForm: handleLogin,
        registerForm: handleRegister,
        emailVerificationForm: handleEmailVerification,
        forgotPasswordForm: handleForgotPassword,
        testimonialForm: handleTestimonial,
        createAgentForm: handleCreateAgent,
        createUserForm: handleCreateUser,
        editUserForm: handleEditUser,
        addFoodForm: handleAddFood,
        sendMessageForm: handleSendMessage,
        reservationForm: handleReservation,
        editReservationForm: handleEditReservation,
        mobileMoneyForm: handleMobileMoneyPayment,
        bankForm: handleBankPayment,
        replyToReviewForm: handleReplyToReview
    };
    
    Object.keys(forms).forEach(formId => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', forms[formId]);
        }
    });
    
    // Modal close on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
    
    // Initialize landing page
    showPage('landingPage');
    
    // Load initial menu
    loadMenuForDay('lundi');
    updateCartDisplay();
    
    // Update notification counts
    updateNotificationCount('adminNotificationCount', 'admin');
    updateNotificationCount('agentNotificationCount', 'agent');
    updateNotificationCount('userNotificationCount', 'user');
});