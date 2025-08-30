/**
 * Data Management Module
 * Handles sample data initialization and data utilities
 */

import { 
    users,
    agents,
    testimonials,
    activities,
    reviews,
    messages,
    payments,
    notifications,
    addUser,
    addAgent,
    addTestimonial,
    addActivity,
    addReview,
    addMessage,
    addPayment,
    addNotification
} from './state.js';

// Initialize sample data for development and demonstration
export function initializeSampleData() {
    // Clear existing data
    users.length = 0;
    agents.length = 0;
    testimonials.length = 0;
    activities.length = 0;
    reviews.length = 0;
    messages.length = 0;
    payments.length = 0;
    notifications.length = 0;
    
    // Sample users
    const sampleUsers = [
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
        },
        {
            id: 4,
            firstName: 'Aisha',
            lastName: 'Camara',
            email: 'aisha.camara@email.com',
            status: 'Étudiant',
            verified: true,
            joinDate: '2025-01-04'
        },
        {
            id: 5,
            firstName: 'Emmanuel',
            lastName: 'Ngom',
            email: 'emmanuel.ngom@email.com',
            status: 'Personnel',
            verified: true,
            joinDate: '2025-01-05'
        }
    ];
    
    sampleUsers.forEach(user => addUser(user));

    // Sample agents
    const sampleAgents = [
        {
            id: 1,
            firstName: 'Agent',
            lastName: 'A237',
            email: 'agentA237@',
            code: 'A237',
            status: 'active',
            createdDate: '2025-01-01',
            permissions: ['manage_orders', 'manage_reservations', 'view_payments']
        },
        {
            id: 2,
            firstName: 'Agent',
            lastName: 'B456',
            email: 'agentB456@',
            code: 'B456',
            status: 'active',
            createdDate: '2025-01-02',
            permissions: ['manage_menu', 'view_reports']
        }
    ];
    
    sampleAgents.forEach(agent => addAgent(agent));

    // Sample testimonials
    const sampleTestimonials = [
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
        },
        {
            id: 4,
            name: 'Ibrahim Sow',
            email: 'ibrahim.sow@email.com',
            rating: 4,
            message: 'Très bon rapport qualité-prix. Les boissons sont excellentes aussi.',
            status: 'approved',
            timestamp: new Date(Date.now() - 259200000).toLocaleString('fr-FR')
        }
    ];
    
    sampleTestimonials.forEach(testimonial => addTestimonial(testimonial));

    // Sample activities
    const sampleActivities = [
        {
            id: 1,
            userId: 1,
            userName: 'Jean Dupont',
            action: 'Connexion au système',
            timestamp: new Date().toLocaleString('fr-FR'),
            type: 'login'
        },
        {
            id: 2,
            userId: 2,
            userName: 'Marie Martin',
            action: 'Commande passée: NDOLÉ TRADITIONNEL',
            timestamp: new Date(Date.now() - 3600000).toLocaleString('fr-FR'),
            type: 'order'
        },
        {
            id: 3,
            userId: 1,
            userName: 'Jean Dupont',
            action: 'Réservation créée: THIEBOUDIENNE',
            timestamp: new Date(Date.now() - 7200000).toLocaleString('fr-FR'),
            type: 'reservation'
        },
        {
            id: 4,
            userId: 3,
            userName: 'Paul Kestine',
            action: 'Inscription au système',
            timestamp: new Date(Date.now() - 10800000).toLocaleString('fr-FR'),
            type: 'registration'
        }
    ];
    
    sampleActivities.forEach(activity => addActivity(activity));

    // Sample reviews
    const sampleReviews = [
        {
            id: 1,
            userId: 1,
            userName: 'Jean Dupont',
            dishName: 'NDOLÉ TRADITIONNEL',
            rating: 5,
            comment: 'Excellent plat traditionnel! Vraiment authentique.',
            reply: 'Merci beaucoup pour votre retour positif!',
            timestamp: new Date().toLocaleString('fr-FR'),
            status: 'approved'
        },
        {
            id: 2,
            userId: 2,
            userName: 'Marie Martin',
            dishName: 'THIEBOUDIENNE',
            rating: 4,
            comment: 'Très bon, je recommande. Un peu plus d\'épices serait parfait.',
            reply: null,
            timestamp: new Date(Date.now() - 7200000).toLocaleString('fr-FR'),
            status: 'approved'
        },
        {
            id: 3,
            userId: 4,
            userName: 'Aisha Camara',
            dishName: 'POULET BRAISÉ',
            rating: 5,
            comment: 'Délicieux! Exactement comme chez ma grand-mère.',
            reply: null,
            timestamp: new Date(Date.now() - 14400000).toLocaleString('fr-FR'),
            status: 'pending'
        }
    ];
    
    sampleReviews.forEach(review => addReview(review));

    // Sample messages
    const sampleMessages = [
        {
            id: 1,
            from: 'admin',
            to: 'all',
            subject: 'Nouveau menu disponible',
            content: 'Découvrez nos nouveaux plats pour cette semaine! Menu spécial weekend disponible.',
            timestamp: new Date().toLocaleString('fr-FR'),
            read: false,
            priority: 'normal'
        },
        {
            id: 2,
            from: 'admin',
            to: 'students',
            subject: 'Promotion étudiant',
            content: 'Réduction de 10% sur tous les plats pour les étudiants ce vendredi!',
            timestamp: new Date(Date.now() - 86400000).toLocaleString('fr-FR'),
            read: false,
            priority: 'high'
        }
    ];
    
    sampleMessages.forEach(message => addMessage(message));

    // Sample payments
    const samplePayments = [
        {
            id: 1,
            userId: 1,
            userName: 'Jean Dupont',
            amount: 1300,
            method: 'Campay Mobile Money',
            status: 'confirmed',
            reference: 'CU-1735925400000-ABC123',
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            type: 'order'
        },
        {
            id: 2,
            userId: 2,
            userName: 'Marie Martin',
            amount: 2400,
            method: 'Campay Mobile Money',
            status: 'confirmed',
            reference: 'CU-1735922400000-DEF456',
            date: new Date(Date.now() - 3600000).toISOString().slice(0, 16).replace('T', ' '),
            type: 'reservation'
        },
        {
            id: 3,
            userId: 4,
            userName: 'Aisha Camara',
            amount: 850,
            method: 'Campay Mobile Money',
            status: 'pending',
            reference: 'CU-1735921400000-GHI789',
            date: new Date(Date.now() - 7200000).toISOString().slice(0, 16).replace('T', ' '),
            type: 'order'
        }
    ];
    
    samplePayments.forEach(payment => addPayment(payment));

    // Sample notifications
    const sampleNotifications = [
        {
            id: 1,
            userId: 'all',
            title: 'Bienvenue!',
            message: 'Bienvenue dans le système de gestion de la cantine universitaire.',
            type: 'info',
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            read: false
        },
        {
            id: 2,
            userId: 'admin',
            title: 'Nouveau paiement',
            message: 'Paiement reçu de Jean Dupont - 1300 FCFA',
            type: 'success',
            date: new Date(Date.now() - 3600000).toISOString().slice(0, 16).replace('T', ' '),
            read: false
        },
        {
            id: 3,
            userId: 1,
            title: 'Commande confirmée',
            message: 'Votre commande NDOLÉ TRADITIONNEL a été confirmée.',
            type: 'success',
            date: new Date(Date.now() - 7200000).toISOString().slice(0, 16).replace('T', ' '),
            read: false
        },
        {
            id: 4,
            userId: 'all',
            title: 'Maintenance programmée',
            message: 'Maintenance du système prévue dimanche de 2h à 4h du matin.',
            type: 'warning',
            date: new Date(Date.now() - 86400000).toISOString().slice(0, 16).replace('T', ' '),
            read: false
        }
    ];
    
    sampleNotifications.forEach(notification => addNotification(notification));
    
    console.log('Sample data initialized successfully');
}

// Data validation utilities
export function validateUserData(userData) {
    const errors = [];
    
    if (!userData.firstName || userData.firstName.trim().length < 2) {
        errors.push('Le prénom doit contenir au moins 2 caractères');
    }
    
    if (!userData.lastName || userData.lastName.trim().length < 2) {
        errors.push('Le nom doit contenir au moins 2 caractères');
    }
    
    if (!userData.email || !isValidEmail(userData.email)) {
        errors.push('Adresse email invalide');
    }
    
    if (!userData.status) {
        errors.push('Le statut est requis');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

export function validatePaymentData(paymentData) {
    const errors = [];
    
    if (!paymentData.amount || paymentData.amount <= 0) {
        errors.push('Le montant doit être supérieur à 0');
    }
    
    if (!paymentData.method) {
        errors.push('La méthode de paiement est requise');
    }
    
    if (!paymentData.userId) {
        errors.push('L\'ID utilisateur est requis');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

export function validateReservationData(reservationData) {
    const errors = [];
    
    if (!reservationData.dishName) {
        errors.push('Le nom du plat est requis');
    }
    
    if (!reservationData.date || !isValidDate(reservationData.date)) {
        errors.push('Date invalide');
    }
    
    if (!reservationData.time) {
        errors.push('L\'heure est requise');
    }
    
    if (!reservationData.quantity || reservationData.quantity <= 0) {
        errors.push('La quantité doit être supérieure à 0');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// Data export utilities
export function exportDataToJSON(dataType) {
    const dataMap = {
        users: users,
        payments: payments,
        reservations: reservations,
        testimonials: testimonials,
        activities: activities,
        reviews: reviews
    };
    
    const data = dataMap[dataType];
    if (!data) {
        throw new Error(`Type de données '${dataType}' non supporté`);
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${dataType}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

export function exportAllDataToJSON() {
    const allData = {
        users: users,
        agents: agents,
        testimonials: testimonials,
        activities: activities,
        reviews: reviews,
        messages: messages,
        payments: payments,
        notifications: notifications,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `canteen_data_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Data import utilities
export function importDataFromJSON(file, dataType) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const data = JSON.parse(e.target.result);
                
                // Validate and import data based on type
                switch(dataType) {
                    case 'users':
                        data.forEach(user => {
                            const validation = validateUserData(user);
                            if (validation.isValid) {
                                addUser(user);
                            }
                        });
                        break;
                    case 'payments':
                        data.forEach(payment => {
                            const validation = validatePaymentData(payment);
                            if (validation.isValid) {
                                addPayment(payment);
                            }
                        });
                        break;
                    // Add other data types as needed
                }
                
                resolve(`Données ${dataType} importées avec succès`);
            } catch (error) {
                reject(`Erreur lors de l'import: ${error.message}`);
            }
        };
        reader.onerror = () => reject('Erreur lors de la lecture du fichier');
        reader.readAsText(file);
    });
}

// Data statistics utilities
export function getDataStatistics() {
    return {
        users: {
            total: users.length,
            verified: users.filter(u => u.verified).length,
            students: users.filter(u => u.status === 'Étudiant').length,
            professors: users.filter(u => u.status === 'Professeur').length,
            staff: users.filter(u => u.status === 'Personnel').length
        },
        payments: {
            total: payments.length,
            confirmed: payments.filter(p => p.status === 'confirmed').length,
            pending: payments.filter(p => p.status === 'pending').length,
            totalAmount: payments
                .filter(p => p.status === 'confirmed')
                .reduce((sum, p) => sum + p.amount, 0)
        },
        testimonials: {
            total: testimonials.length,
            approved: testimonials.filter(t => t.status === 'approved').length,
            pending: testimonials.filter(t => t.status === 'pending').length,
            averageRating: testimonials
                .reduce((sum, t) => sum + t.rating, 0) / testimonials.length || 0
        }
    };
}

// Helper functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

// Generate realistic sample data based on current date
export function generateRealisticSampleData() {
    // This function could generate more realistic sample data
    // based on current date and realistic patterns
    initializeSampleData();
    
    // Add some recent activities
    const recentActions = [
        'Consultation du menu',
        'Ajout au panier',
        'Modification de profil',
        'Téléchargement PDF',
        'Évaluation de plat'
    ];
    
    for (let i = 0; i < 10; i++) {
        const randomUser = users[Math.floor(Math.random() * users.length)];
        const randomAction = recentActions[Math.floor(Math.random() * recentActions.length)];
        
        addActivity({
            id: activities.length + 1,
            userId: randomUser.id,
            userName: `${randomUser.firstName} ${randomUser.lastName}`,
            action: randomAction,
            timestamp: new Date(Date.now() - Math.random() * 86400000).toLocaleString('fr-FR'),
            type: 'user_action'
        });
    }
}

// Initialize data management
export function initializeDataManagement() {
    // Check if we should load sample data
    const hasData = users.length > 0 || localStorage.getItem('hasInitialData');
    
    if (!hasData) {
        initializeSampleData();
        localStorage.setItem('hasInitialData', 'true');
    }
}

// Export global functions to window for development/debugging
if (typeof window !== 'undefined') {
    window.initializeSampleData = initializeSampleData;
    window.exportDataToJSON = exportDataToJSON;
    window.exportAllDataToJSON = exportAllDataToJSON;
    window.getDataStatistics = getDataStatistics;
}
