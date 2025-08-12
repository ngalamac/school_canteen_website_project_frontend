// Application State
let currentUser = null;
let currentUserType = null; // 'user', 'admin', 'agent'
let currentQuantity = 2;
let cart = [];
let users = [];
let orders = [];
let agents = [];
let activities = [];
let reviews = [];
let messages = [];
let reservations = [];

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

// Extended menu data with Saturday
const menuData = {
    lundi: {
        midi: [
            {
                id: '1',
                name: 'SPAGHETTIS',
                description: 'Spaghettis américains au persil super délicieux',
                price: 750,
                category: 'standard',
                rating: 4.2,
                reviews: 15,
                image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '2',
                name: 'POULET BRAISÉ',
                description: 'Poulet braisé avec sauce tomate et épices africaines',
                price: 1200,
                category: 'vip',
                rating: 4.5,
                reviews: 25,
                image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '3',
                name: 'THIEBOUDIENNE',
                description: 'Riz au poisson sénégalais avec légumes frais',
                price: 1000,
                category: 'vip',
                rating: 4.8,
                reviews: 30,
                image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '4',
                name: 'NDOLÉ',
                description: 'Plat traditionnel camerounais aux arachides et épinards',
                price: 1300,
                category: 'vip',
                rating: 4.7,
                reviews: 22,
                image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '5',
                name: 'RIZ-MAYO',
                description: 'Un riz accompagné de carotte pomme de terre et mayonnaise qui fait saliver',
                price: 1000,
                category: 'vip',
                rating: 4.3,
                reviews: 28,
                image: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '6',
                name: 'SAUCE GRAINE',
                description: 'Sauce graine de palme avec viande et poisson fumé',
                price: 1100,
                category: 'standard',
                rating: 4.4,
                reviews: 20,
                image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    mardi: {
        midi: [
            {
                id: '7',
                name: 'GARBA',
                description: 'Attiéké avec thon et légumes, spécialité ivoirienne',
                price: 800,
                category: 'standard',
                rating: 4.1,
                reviews: 22,
                image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '8',
                name: 'POISSON BRAISÉ',
                description: 'Poisson braisé aux épices avec plantain',
                price: 1400,
                category: 'vip',
                rating: 4.7,
                reviews: 30,
                image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '9',
                name: 'JOLLOF RICE',
                description: 'Riz jollof épicé avec légumes et épices',
                price: 900,
                category: 'standard',
                rating: 4.3,
                reviews: 18,
                image: 'https://images.pexels.com/photos/2313682/pexels-photo-2313682.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '10',
                name: 'KEDJENOU',
                description: 'Poulet kedjenou traditionnel aux légumes',
                price: 1350,
                category: 'vip',
                rating: 4.9,
                reviews: 35,
                image: 'https://images.pexels.com/photos/2338408/pexels-photo-2338408.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '11',
                name: 'FUFU ET SAUCE',
                description: 'Fufu avec sauce d\'arachide et légumes',
                price: 1250,
                category: 'vip',
                rating: 4.5,
                reviews: 27,
                image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    mercredi: {
        midi: [
            {
                id: '12',
                name: 'COUSCOUS POULET',
                description: 'Couscous traditionnel avec poulet et légumes',
                price: 1250,
                category: 'vip',
                rating: 4.4,
                reviews: 28,
                image: 'https://images.pexels.com/photos/958547/pexels-photo-958547.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '13',
                name: 'PLANTAIN FRY',
                description: 'Plantain frit avec sauce tomate épicée',
                price: 600,
                category: 'standard',
                rating: 4.0,
                reviews: 14,
                image: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '14',
                name: 'SAUCE ARACHIDE',
                description: 'Sauce arachide avec riz blanc et viande',
                price: 1200,
                category: 'vip',
                rating: 4.6,
                reviews: 31,
                image: 'https://images.pexels.com/photos/2338409/pexels-photo-2338409.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '15',
                name: 'BANKU ET TILAPIA',
                description: 'Banku avec tilapia grillé et sauce piquante',
                price: 1400,
                category: 'vip',
                rating: 4.7,
                reviews: 26,
                image: 'https://images.pexels.com/photos/4085700/pexels-photo-4085700.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    jeudi: {
        midi: [
            {
                id: '16',
                name: 'YASSA POULET',
                description: 'Poulet yassa sénégalais aux oignons',
                price: 1300,
                category: 'vip',
                rating: 4.8,
                reviews: 33,
                image: 'https://images.pexels.com/photos/725992/pexels-photo-725992.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '17',
                name: 'EGUSI SOUP',
                description: 'Soupe d\'egusi avec viande et poisson fumé',
                price: 1100,
                category: 'vip',
                rating: 4.4,
                reviews: 21,
                image: 'https://images.pexels.com/photos/4518845/pexels-photo-4518845.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '18',
                name: 'SUYA',
                description: 'Brochettes de viande épicées grillées',
                price: 1100,
                category: 'vip',
                rating: 4.5,
                reviews: 25,
                image: 'https://images.pexels.com/photos/2338411/pexels-photo-2338411.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '19',
                name: 'PEPPER SOUP',
                description: 'Soupe de poivre épicée avec viande de chèvre',
                price: 1200,
                category: 'vip',
                rating: 4.6,
                reviews: 19,
                image: 'https://images.pexels.com/photos/4518844/pexels-photo-4518844.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    vendredi: {
        midi: [
            {
                id: '20',
                name: 'CAPITAINE BRAISÉ',
                description: 'Poisson capitaine braisé aux épices',
                price: 1500,
                category: 'vip',
                rating: 4.9,
                reviews: 40,
                image: 'https://images.pexels.com/photos/725993/pexels-photo-725993.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '21',
                name: 'BOBOTIE',
                description: 'Plat sud-africain aux épices douces',
                price: 1350,
                category: 'vip',
                rating: 4.3,
                reviews: 17,
                image: 'https://images.pexels.com/photos/4085699/pexels-photo-4085699.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '22',
                name: 'TILAPIA GRILLÉ',
                description: 'Tilapia grillé avec attiéké et salade',
                price: 1350,
                category: 'vip',
                rating: 4.6,
                reviews: 29,
                image: 'https://images.pexels.com/photos/2338411/pexels-photo-2338411.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '23',
                name: 'BILTONG SALAD',
                description: 'Salade fraîche avec biltong et légumes',
                price: 950,
                category: 'standard',
                rating: 4.2,
                reviews: 16,
                image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ]
    },
    samedi: {
        midi: [
            {
                id: '24',
                name: 'MAFE',
                description: 'Ragoût d\'arachide sénégalais avec riz',
                price: 1250,
                category: 'vip',
                rating: 4.7,
                reviews: 32,
                image: 'https://images.pexels.com/photos/4085701/pexels-photo-4085701.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '25',
                name: 'KELEWELE',
                description: 'Plantain épicé frit avec gingembre',
                price: 700,
                category: 'standard',
                rating: 4.1,
                reviews: 20,
                image: 'https://images.pexels.com/photos/5410401/pexels-photo-5410401.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '26',
                name: 'MOROCCAN TAGINE',
                description: 'Tajine marocain aux légumes et épices',
                price: 1400,
                category: 'vip',
                rating: 4.8,
                reviews: 24,
                image: 'https://images.pexels.com/photos/4085702/pexels-photo-4085702.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ],
        soir: [
            {
                id: '27',
                name: 'BUNNY CHOW',
                description: 'Pain farci au curry sud-africain',
                price: 1100,
                category: 'vip',
                rating: 4.4,
                reviews: 18,
                image: 'https://images.pexels.com/photos/4085698/pexels-photo-4085698.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '28',
                name: 'AFRICAN RICE',
                description: 'Riz africain aux légumes et épices',
                price: 900,
                category: 'standard',
                rating: 4.2,
                reviews: 15,
                image: 'https://images.pexels.com/photos/2313683/pexels-photo-2313683.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: '29',
                name: 'GRILLED KINGFISH',
                description: 'Poisson roi grillé avec légumes',
                price: 1600,
                category: 'vip',
                rating: 4.9,
                reviews: 31,
                image: 'https://images.pexels.com/photos/725994/pexels-photo-725994.jpeg?auto=compress&cs=tinysrgb&w=400'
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
            joinDate: '2025-01-01'
        },
    {
        id: 2,
        firstName: 'Marie',
        lastName: 'Martin',
        email: 'marie.martin@email.com',
        status: 'Professeur',
        joinDate: '2025-01-02'
    },
    {
        id: 2,
        firstName: 'Marie',
        lastName: 'kestine',
        email: 'marie.kestine@email.com',
        status: 'Étudiant',
        joinDate: '2025-07-07'
    },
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
            dishName: 'NDOLÉ',
            rating: 5,
            comment: 'Excellent plat traditionnel!',
            timestamp: new Date().toLocaleString('fr-FR')
        },
        {
            id: 2,
            userId: 2,
            userName: 'Marie Martin',
            dishName: 'THIEBOUDIENNE',
            rating: 4,
            comment: 'Très bon, je recommande.',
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
}

// Theme Management
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update all theme toggles
    const toggles = document.querySelectorAll('#userThemeToggle, #adminThemeToggle, #agentThemeToggle');
    toggles.forEach(toggle => {
        toggle.checked = newTheme === 'dark';
    });
}

// Initialize theme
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
    document.getElementById('loginModal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function showRegisterModal() {
    document.getElementById('registerModal').classList.add('active');
}

function closeRegisterModal() {
    document.getElementById('registerModal').classList.remove('active');
}

function showForgotPassword() {
    document.getElementById('forgotPasswordModal').classList.add('active');
}

function closeForgotPassword() {
    document.getElementById('forgotPasswordModal').classList.remove('active');
}

function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });

    // Show the requested page
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
        page.style.display = 'block';
    }
}

// Authentication Functions
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Admin login
    if (email === adminCredentials.username && password === adminCredentials.password) {
        currentUser = { id: 'admin', firstName: 'Admin', lastName: 'Système', email };
        currentUserType = 'admin';
        closeLoginModal();
        showPage('adminDashboard');
        loadAdminDashboard();
        logActivity('admin', 'Admin Système', 'Connexion administrateur');
        showNotification('Connexion administrateur réussie', 'success');
        return;
    }

    // Agent login
    if (email === agentCredentials.username && password === agentCredentials.password) {
        currentUser = { id: 'agent', firstName: 'Agent', lastName: 'A237', email };
        currentUserType = 'agent';
        closeLoginModal();
        showPage('agentDashboard');
        loadAgentDashboard();
        logActivity('agent', 'Agent A237', 'Connexion agent');
        showNotification('Connexion agent réussie', 'success');
        return;
    }

    // Regular user login
    const foundUser = users.find(u => u.email === email);
    if (foundUser && password) {
        currentUser = foundUser;
        currentUserType = 'user';
        closeLoginModal();
        updateUserInfo();
        showPage('userDashboard');
        loadUserDashboard();
        logActivity(foundUser.id, `${foundUser.firstName} ${foundUser.lastName}`, 'Connexion utilisateur');
        showNotification('Connexion réussie', 'success');
        return;
    }

    showNotification('Identifiants invalides', 'error');
}

function handleRegister(event) {
    event.preventDefault();
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const status = document.getElementById('userStatus').value;
    
    if (firstName && lastName && email && password && status) {
        const newUser = {
            id: users.length + 1,
            firstName: firstName,
            lastName: lastName,
            email: email,
            status: status,
            joinDate: new Date().toLocaleDateString('fr-FR')
        };
        
        users.push(newUser);
        currentUser = newUser;
        currentUserType = 'user';
        
        closeRegisterModal();
        updateUserInfo();
        showPage('userDashboard');
        loadUserDashboard();
        logActivity(newUser.id, `${newUser.firstName} ${newUser.lastName}`, 'Inscription nouvel utilisateur');
        showNotification('Inscription réussie', 'success');
    }
}

function handleForgotPassword(event) {
    event.preventDefault();
    const email = document.getElementById('forgotEmail').value;
    
    if (email) {
        showNotification(`Instructions envoyées à ${email}`, 'success');
        closeForgotPassword();
    }
}

function logout() {
    if (currentUser) {
        logActivity(currentUser.id, `${currentUser.firstName} ${currentUser.lastName}`, 'Déconnexion');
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
}

function loadAdminDashboard() {
    // Show dashboard switcher only for admin
    const dashboardSwitcher = document.getElementById('dashboardSwitcher');
    if (dashboardSwitcher) {
        dashboardSwitcher.style.display = 'flex';
    }
    
    loadAdminStats();
    loadAdminUsers();
    loadAdminOrders();
    loadAdminAgents();
    loadActivities();
    loadReviews();
    loadMessages();
    initializeCharts();
}

function loadAgentDashboard() {
    loadAgentStats();
    loadAgentOrders();
    initializeAgentCharts();
}

function updateUserStats() {
    const userOrders = orders.filter(order => order.userId === currentUser?.id);
    const totalSpent = userOrders.reduce((sum, order) => sum + order.price, 0);
    
    const totalOrdersEl = document.getElementById('totalOrders');
    const totalSpentEl = document.getElementById('totalSpent');
    
    if (totalOrdersEl) totalOrdersEl.textContent = userOrders.length;
    if (totalSpentEl) totalSpentEl.textContent = totalSpent.toLocaleString();
}

// Dashboard Switching (Admin only)
function switchDashboard(dashboardType) {
    if (currentUserType !== 'admin') {
        showNotification('Accès refusé', 'error');
        return;
    }

    // Update active button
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
    document.getElementById(contentId).classList.add('active');
    
    // Load content-specific data
    if (contentId === 'historiqueContent') {
        loadUserHistory();
    } else if (contentId === 'notificationsContent') {
        loadUserNotifications();
    } else if (contentId === 'reservationContent') {
        loadUserReservations();
    }
}

function showAdminContent(contentId) {
    document.querySelectorAll('#adminDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(contentId).classList.add('active');
    
    // Load content-specific data
    if (contentId === 'adminActivitiesContent') {
        loadActivities();
    } else if (contentId === 'adminReviewsContent') {
        loadReviews();
    } else if (contentId === 'adminMessagesContent') {
        loadMessages();
    }
}

function showAgentContent(contentId) {
    document.querySelectorAll('#agentDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(contentId).classList.add('active');
    
    // Load content-specific data
    if (contentId === 'agentStatsContent') {
        initializeAgentCharts();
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
    
    loadMenuSection('midiMenu', dayData.midi);
    loadMenuSection('soirMenu', dayData.soir);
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
        logActivity(currentUser.id, `${currentUser.firstName} ${currentUser.lastName}`, `Ajout au panier: ${itemName}`);
    }
    showNotification('Plat ajouté au panier!', 'success');
}

function removeFromCart(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item && currentUser) {
        logActivity(currentUser.id, `${currentUser.firstName} ${currentUser.lastName}`, `Suppression du panier: ${item.name}`);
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
    
    // Show payment modal
    showPaymentModal(totalPrice);
}

// Payment Functions
function showPaymentModal(amount) {
    const modal = document.getElementById('paymentModal');
    modal.classList.add('active');
    
    // Store amount for payment processing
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
    
    // Simulate payment processing
    setTimeout(() => {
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
            logActivity(currentUser.id, `${currentUser.firstName} ${currentUser.lastName}`, `Paiement effectué: ${totalPrice.toLocaleString()} FCFA via ${method}`);
        }
        
        cart = [];
        updateCartDisplay();
        updateUserStats();
        
        showNotification(`Paiement réussi! Total: ${totalPrice.toLocaleString()} FCFA via ${method}`, 'success');
        showUserContent('historiqueContent');
        loadUserHistory();
    }, 2000);
    
    showNotification('Traitement du paiement en cours...', 'info');
}

// Handle mobile money form submission
function handleMobileMoneyPayment(event) {
    event.preventDefault();
    const phone = document.getElementById('mobileNumber').value;
    
    if (phone) {
        closeMobileMoneyModal();
        processPayment(window.currentPaymentProvider);
    }
}

// Handle bank transfer form submission
function handleBankPayment(event) {
    event.preventDefault();
    const accountName = document.getElementById('accountName').value;
    const accountNumber = document.getElementById('accountNumber').value;
    
    if (accountName && accountNumber) {
        closeBankModal();
        processPayment(window.currentPaymentProvider);
    }
}

// Reservation Functions
function showReservationModal(itemId, itemName, itemPrice) {
    const modal = document.getElementById('reservationModal');
    const dishName = document.getElementById('reservationDishName');
    const price = document.getElementById('reservationPrice');
    const screenshotInput = document.getElementById('paymentScreenshot');
    screenshotInput.parentElement.style.display = 'none'; // Hide screenshot input initially

    dishName.textContent = `Plat: ${itemName}`;
    price.textContent = `Prix: ${itemPrice.toLocaleString()} FCFA`;

    if (currentUser) {
        document.getElementById('reservationName').value = `${currentUser.firstName} ${currentUser.lastName}`;
        document.getElementById('reservationEmail').value = currentUser.email;
    }

    window.currentReservationItem = { id: itemId, name: itemName, price: itemPrice };
    modal.classList.add('active');
}

// Add a "Payer" button in the reservation modal HTML
// After payment, show screenshot input
function handleReservationPayment() {
    // Simulate payment
    showNotification('Paiement effectué, veuillez télécharger la capture d\'écran.', 'success');
    document.getElementById('paymentScreenshot').parentElement.style.display = 'block';
}

function closeReservationModal() {
    document.getElementById('reservationModal').classList.remove('active');
}

function handleReservation(event) {
    event.preventDefault();
    
    const name = document.getElementById('reservationName').value;
    const email = document.getElementById('reservationEmail').value;
    const date = document.getElementById('reservationDate').value;
    const time = document.getElementById('reservationTime').value;
    const message = document.getElementById('reservationMessage').value;
    const screenshot = document.getElementById('paymentScreenshot').files[0];
    
    if (name && email && date && time && screenshot) {
        const reservation = {
            id: reservations.length + 1,
            userId: currentUser?.id,
            userName: name,
            email: email,
            dishName: window.currentReservationItem.name,
            dishPrice: window.currentReservationItem.price,
            date: date,
            time: time,
            message: message,
            screenshot: screenshot.name,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        
        reservations.push(reservation);
        
        if (currentUser) {
            logActivity(currentUser.id, `${currentUser.firstName} ${currentUser.lastName}`, `Réservation: ${window.currentReservationItem.name} pour le ${date} à ${time}`);
        }
        
        closeReservationModal();
        showNotification(`Réservation confirmée pour ${window.currentReservationItem.name}!`, 'success');
        
        // Clear form
        document.getElementById('reservationForm').reset();
        
        // Load reservations if on reservation page
        loadUserReservations();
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
                </div>
            </div>
            <div class="reservation-details">
                <p><i class="fas fa-calendar"></i> ${reservation.date} à ${reservation.time}</p>
                <p><i class="fas fa-money-bill"></i> ${reservation.dishPrice.toLocaleString()} FCFA</p>
                <p><i class="fas fa-user"></i> ${reservation.userName}</p>
                <p><i class="fas fa-image"></i> Capture: ${reservation.screenshot}</p>
            </div>
        </div>
    `).join('');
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
            <td>
                <button class="action-btn edit" onclick="editUser(${user.id})" title="Modifier">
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

// Agent Management
function showCreateAgentModal() {
    document.getElementById('createAgentModal').classList.add('active');
}

function closeCreateAgentModal() {
    document.getElementById('createAgentModal').classList.remove('active');
}

function handleCreateAgent(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('agentFirstName').value;
    const lastName = document.getElementById('agentLastName').value;
    const email = document.getElementById('agentEmail').value;
    const password = document.getElementById('agentPassword').value;
    const code = document.getElementById('agentCode').value;
    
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
        
        logActivity('admin', 'Admin Système', `Création d'agent: ${firstName} ${lastName} (${code})`);
        showNotification(`Agent ${firstName} ${lastName} créé avec succès!`, 'success');
        
        // Clear form
        document.getElementById('createAgentForm').reset();
    }
}

// Activity Logging
function logActivity(userId, userName, action) {
    activities.push({
        id: activities.length + 1,
        userId: userId,
        userName: userName,
        action: action,
        timestamp: new Date().toLocaleString('fr-FR')
    });
}

function loadActivities() {
    const container = document.getElementById('activitiesList');
    if (!container) return;
    
    const recentActivities = activities.slice(-20).reverse();
    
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
            </div>
        </div>
    `).join('');
}

function loadMessages() {
    const container = document.getElementById('messagesList');
    if (!container) return;
    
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

// Food Management
function showAddFoodModal() {
    document.getElementById('addFoodModal').classList.add('active');
}

// Show Add Food Modal for Agent
function showAgentAddFoodModal() {
    document.getElementById('addFoodModal').classList.add('active');
    // Optionally set a flag to indicate agent is adding food
    window.isAgentAddingFood = true;
}

// Handle Add Food for both Admin and Agent
function handleAddFood(event) {
    event.preventDefault();

    const name = document.getElementById('foodName').value;
    const description = document.getElementById('foodDescription').value;
    const price = parseInt(document.getElementById('foodPrice').value);
    const category = document.getElementById('foodCategory').value;
    const day = document.getElementById('foodDay').value;
    const period = document.getElementById('foodPeriod').value;
    const imageFile = document.getElementById('foodImage').files[0];

    if (name && description && price && category && day && period && imageFile) {
        // Simulate image upload (in real app, this would upload to server)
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
        if (!menuData[day]) menuData[day] = { midi: [], soir: [] };
        if (!menuData[day][period]) menuData[day][period] = [];
        menuData[day][period].push(newFood);

        closeAddFoodModal();

        // Log activity for admin or agent
        if (window.isAgentAddingFood && currentUserType === 'agent') {
            logActivity('agent', 'Agent A237', `Ajout de plat: ${name} (${day} - ${period})`);
            showNotification(`Plat "${name}" ajouté par l'agent!`, 'success');
            window.isAgentAddingFood = false;
        } else {
            logActivity('admin', 'Admin Système', `Ajout de plat: ${name} (${day} - ${period})`);
            showNotification(`Plat "${name}" ajouté avec succès!`, 'success');
        }

        // Clear form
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
}

// Message Management
function showSendMessageModal() {
    const modal = document.getElementById('sendMessageModal');
    const recipientSelect = document.getElementById('messageRecipient');
    
    // Populate recipient options
    recipientSelect.innerHTML = '<option value="">Sélectionner un utilisateur</option><option value="all">Tous les utilisateurs</option>';
    users.forEach(user => {
        recipientSelect.innerHTML += `<option value="${user.id}">${user.firstName} ${user.lastName}</option>`;
    });
    
    modal.classList.add('active');
}

function closeSendMessageModal() {
    document.getElementById('sendMessageModal').classList.remove('active');
}

function handleSendMessage(event) {
    event.preventDefault();
    
    const recipient = document.getElementById('messageRecipient').value;
    const subject = document.getElementById('messageSubject').value;
    const content = document.getElementById('messageContent').value;
    
    if (recipient && subject && content) {
        const message = {
            id: messages.length + 1,
            from: 'admin',
            to: recipient,
            subject: subject,
            content: content,
            timestamp: new Date().toLocaleString('fr-FR'),
            read: false
        };
        
        messages.push(message);
        closeSendMessageModal();
        loadMessages();
        
        logActivity('admin', 'Admin Système', `Message envoyé: ${subject} à ${recipient === 'all' ? 'tous les utilisateurs' : 'utilisateur ' + recipient}`);
        showNotification('Message envoyé avec succès!', 'success');
        
        // Clear form
        document.getElementById('sendMessageForm').reset();
    }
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
    
    const elements = {
        agentOrdersCount: document.getElementById('agentOrdersCount'),
        agentConfirmedCount: document.getElementById('agentConfirmedCount'),
        agentPendingCount: document.getElementById('agentPendingCount')
    };
    
    if (elements.agentOrdersCount) elements.agentOrdersCount.textContent = todayOrders.length;
    if (elements.agentConfirmedCount) elements.agentConfirmedCount.textContent = confirmedOrders.length;
    if (elements.agentPendingCount) elements.agentPendingCount.textContent = pendingOrders.length;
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
    const container = document.getElementById('agentReservationsList');
    if (!container) return;

    container.innerHTML = reservations.map(reservation => `
        <div class="reservation-item">
            <div class="reservation-meta">
                <div class="reservation-dish">${reservation.dishName}</div>
                <div class="reservation-status">
                    <span class="status-badge ${reservation.status}">${reservation.status}</span>
                </div>
            </div>
            <div class="reservation-details">
                <p><i class="fas fa-calendar"></i> ${reservation.date} à ${reservation.time}</p>
                <p><i class="fas fa-money-bill"></i> ${reservation.dishPrice.toLocaleString()} FCFA</p>
                <p><i class="fas fa-user"></i> ${reservation.userName}</p>
                <p><i class="fas fa-image"></i> Capture: ${reservation.screenshot}</p>
            </div>
        </div>
    `).join('');
}

function handleAgentImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        // Simulate image upload
        logActivity('agent', 'Agent A237', `Upload d'image: ${file.name}`);
        showNotification(`Image "${file.name}" uploadée avec succès!`, 'success');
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
            logActivity('admin', 'Admin Système', `Statut commande #${orderId} mis à jour: ${order.status}`);
        } else if (currentUserType === 'agent') {
            loadAgentOrders();
            loadAgentStats();
            logActivity('agent', 'Agent A237', `Statut commande #${orderId} mis à jour: ${order.status}`);
        }
        
        showNotification(`Statut mis à jour: ${order.status}`, 'success');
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
    
    const userMessages = messages.filter(msg => msg.to === 'all' || msg.to === currentUser?.id.toString());
    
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
    
    container.innerHTML = userMessages.map(message => `
        <div class="message-item">
            <div class="message-meta">
                <div class="message-from">Admin</div>
                <div class="message-time">${message.timestamp}</div>
            </div>
            <div class="message-content">
                <h4>${message.subject}</h4>
                <p>${message.content}</p>
            </div>
        </div>
    `).join('');
}

// PDF Export Functions
function exportUsersPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    doc.text('Liste des Utilisateurs', 20, 20);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${users.length} utilisateurs`, 20, 40);
    let yPos = 60;
    users.forEach((user, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${user.firstName} ${user.lastName} - ${user.email} (${user.status})`, 20, yPos);
        yPos += 10;
    });
    doc.save('utilisateurs.pdf');
    logActivity('admin', 'Admin Système', 'Export PDF des utilisateurs');
    showNotification('PDF exporté avec succès!', 'success');
}

function exportOrdersPDF() {
    if (typeof window.jsPDF === 'undefined') {
        showNotification('Erreur: jsPDF non chargé', 'error');
        return;
    }
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    doc.text('Liste des Commandes', 20, 20);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 20, 30);
    doc.text(`Total: ${orders.length} commandes`, 20, 40);
    let yPos = 60;
    orders.forEach((order, index) => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(`${index + 1}. ${order.dish} - ${order.userName} (${order.price} FCFA) - ${order.status}`, 20, yPos);
        yPos += 10;
    });
    doc.save('commandes.pdf');
    logActivity('admin', 'Admin Système', 'Export PDF des commandes');
    showNotification('PDF exporté avec succès!', 'success');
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

// Allow users to review dishes
function showReviewModal(dishName) {
    const modal = document.getElementById('userReviewModal');
    document.getElementById('reviewDishName').textContent = dishName;
    modal.classList.add('active');
    window.currentReviewDish = dishName;
}

function closeReviewModal() {
    document.getElementById('userReviewModal').classList.remove('active');
}

function handleUserReview(event) {
    event.preventDefault();
    const rating = parseInt(document.getElementById('reviewRating').value);
    const comment = document.getElementById('reviewComment').value;
    const dishName = window.currentReviewDish;

    if (currentUser && rating && comment && dishName) {
        reviews.push({
            id: reviews.length + 1,
            userId: currentUser.id,
            userName: `${currentUser.firstName} ${currentUser.lastName}`,
            dishName: dishName,
            rating: rating,
            comment: comment,
            timestamp: new Date().toLocaleString('fr-FR')
        });
        closeReviewModal();
        showNotification('Votre avis a été enregistré !', 'success');
        logActivity(currentUser.id, `${currentUser.firstName} ${currentUser.lastName}`, `Avis sur ${dishName}`);
        loadReviews();
        loadAgentReviews();
    }
}

// Add review button to food cards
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

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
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
        notification.style.transform = 'translateX(100%)';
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
    
    // Initialize time display
    setInterval(updateTimeDisplay, 1000);
    updateTimeDisplay();
    
    // Form event listeners
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    const registerForm = document.getElementById('registerForm');
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    const createAgentForm = document.getElementById('createAgentForm');
    if (createAgentForm) createAgentForm.addEventListener('submit', handleCreateAgent);
    const bankForm = document.getElementById('bankForm');
    
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    if (forgotPasswordForm) forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    if (createAgentForm) createAgentForm.addEventListener('submit', handleCreateAgent);
    if (addFoodForm) addFoodForm.addEventListener('submit', handleAddFood);
    if (sendMessageForm) sendMessageForm.addEventListener('submit', handleSendMessage);
    if (reservationForm) reservationForm.addEventListener('submit', handleReservation);
    if (mobileMoneyForm) mobileMoneyForm.addEventListener('submit', handleMobileMoneyPayment);
    if (bankForm) bankForm.addEventListener('submit', handleBankPayment);
    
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
});

function loadAgentReviews() {
    const container = document.getElementById('agentReviewsList');
    if (!container) return;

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
                <button onclick="replyToReview(${review.id})">Répondre</button>
                <button onclick="likeReview(${review.id})">👍</button>
            </div>
        </div>
    `).join('');
}

function replyToReview(reviewId) {
    const reply = prompt('Votre réponse:');
    if (reply) {
        showNotification('Réponse envoyée!', 'success');
        // Optionally store reply in review object
    }
}

function likeReview(reviewId) {
    showNotification('Vous avez aimé ce commentaire!', 'info');
    // Optionally increment like count
}

