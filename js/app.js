/**
 * Main Application Module
 * Coordinates all modules and handles application initialization
 */

// Import all modules
import { initializeState, getCurrentUser } from './modules/state.js';
import { initializeCampay, initializePaymentForms } from './modules/payment.js';
import { showNotification } from './modules/notifications.js';
import { 
    initializeAuth, 
    setupAuthEventHandlers,
    checkAuthState 
} from './modules/auth.js';
import { 
    initializeUI, 
    setupTheme, 
    setupUIEventHandlers,
    showPage 
} from './modules/ui.js';
import { initializeMenu, loadMenuForDay } from './modules/menu.js';
import { initializeCart, loadCartFromStorage } from './modules/cart.js';
import { initializeReservations } from './modules/reservation.js';
import { initializeDashboard } from './modules/dashboard.js';
import { 
    initializeDataManagement, 
    initializeSampleData,
    getDataStatistics 
} from './modules/data.js';

// Application configuration
const APP_CONFIG = {
    name: 'Système de Gestion de Cantine Universitaire',
    version: '2.0.0',
    campayConfig: {
        applicationId: 'your-campay-app-id',
        applicationUsername: 'your-campay-username',
        applicationPassword: 'your-campay-password'
    },
    debug: false
};

// Application state
let appInitialized = false;
let initializationPromise = null;

/**
 * Initialize the entire application
 */
export async function initializeApp() {
    if (appInitialized) {
        console.log('Application already initialized');
        return;
    }

    if (initializationPromise) {
        return initializationPromise;
    }

    initializationPromise = performInitialization();
    return initializationPromise;
}

async function performInitialization() {
    try {
        console.log('🚀 Initializing School Canteen Management System...');
        
        // Show loading indicator
        showLoadingScreen();
        
        // 1. Initialize core state management
        console.log('📊 Initializing state management...');
        initializeState();
        
        // 2. Initialize data management and sample data
        console.log('🗃️ Initializing data management...');
        initializeDataManagement();
        
        // 3. Initialize UI system
        console.log('🎨 Initializing UI system...');
        initializeUI();
        setupTheme();
        setupUIEventHandlers();
        
        // 4. Initialize authentication system
        console.log('🔐 Initializing authentication...');
        initializeAuth();
        setupAuthEventHandlers();
        
        // 5. Initialize payment system
        console.log('💳 Initializing payment system...');
        initializeCampay();
        initializePaymentForms();
        
        // 6. Initialize menu system
        console.log('🍽️ Initializing menu system...');
        initializeMenu();
        
        // 7. Initialize cart system
        console.log('🛒 Initializing cart system...');
        initializeCart();
        loadCartFromStorage();
        
        // 8. Initialize reservation system
        console.log('📅 Initializing reservation system...');
        initializeReservations();
        
        // 9. Initialize dashboard system
        console.log('📊 Initializing dashboard system...');
        initializeDashboard();
        
        // 10. Set up global event handlers
        console.log('⚡ Setting up global event handlers...');
        setupGlobalEventHandlers();
        
        // 11. Check authentication state and load appropriate content
        console.log('👤 Checking authentication state...');
        
        // Import session restoration function
        const { restoreUserSession } = await import('./modules/state.js');
        const sessionData = restoreUserSession();
        
        if (sessionData && sessionData.user) {
            const user = sessionData.user;
            const userType = sessionData.userType;
            console.log(`✅ User ${user.firstName} ${user.lastName} is authenticated (${userType})`);
            
            // Load appropriate dashboard based on user type
            if (userType === 'admin') {
                const { loadAdminDashboard } = await import('./modules/dashboard.js');
                showPage('adminDashboard');
                loadAdminDashboard();
            } else if (userType === 'agent') {
                const { loadAgentDashboard } = await import('./modules/dashboard.js');
                showPage('agentDashboard');
                loadAgentDashboard();
            } else {
                const { loadUserDashboard, updateUserInfo } = await import('./modules/dashboard.js');
                showPage('userDashboard');
                updateUserInfo(); // Update UI with restored user info
                loadUserDashboard();
                loadMenuForDay('lundi'); // Load default menu
            }
        } else {
            console.log('👋 No authenticated user, showing home page');
            
            // Ensure the landing page is visible
            const landingPage = document.getElementById('landingPage');
            if (landingPage) {
                landingPage.style.display = 'block';
                landingPage.classList.add('active');
            }
            
            showPage('landingPage');
            loadMenuForDay('lundi'); // Load default menu
        }
        
        // 12. Hide loading screen and show success message
        hideLoadingScreen();
        
        // 13. Ensure landing page is visible (fallback)
        const landingPage = document.getElementById('landingPage');
        if (landingPage) {
            console.log('✅ Landing page found and made visible');
            landingPage.style.display = 'block';
            landingPage.classList.add('active');
        } else {
            console.error('❌ Landing page not found in DOM');
        }
        
        // 14. Display welcome notification
        const stats = getDataStatistics();
        showNotification(
            `🎉 Bienvenue! Système initialisé avec ${stats.users.total} utilisateurs et ${stats.payments.total} paiements`,
            'success'
        );
        
        appInitialized = true;
        console.log('✅ Application initialized successfully!');
        
        // Ensure content is visible
        document.body.style.visibility = 'visible';
        
        // Log initialization summary
        console.log('📊 Initialization Summary:', {
            version: APP_CONFIG.version,
            timestamp: new Date().toISOString(),
            userCount: stats.users.total,
            paymentCount: stats.payments.total,
            authenticationState: sessionData && sessionData.user ? 'authenticated' : 'guest'
        });
        
    } catch (error) {
        console.error('❌ Application initialization failed:', error);
        hideLoadingScreen();
        showNotification(
            `❌ Erreur d'initialisation: ${error.message}`,
            'error'
        );
        throw error;
    }
}

/**
 * Set up global event handlers
 */
function setupGlobalEventHandlers() {
    // Handle page visibility changes
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && appInitialized) {
            // Refresh data when page becomes visible
            const currentUser = getCurrentUser();
            if (currentUser) {
                // Refresh user-specific data
                console.log('🔄 Page visible, refreshing data...');
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', debounce(() => {
        // Handle responsive adjustments
        const event = new CustomEvent('app:resize');
        document.dispatchEvent(event);
    }, 250));
    
    // Handle online/offline status
    window.addEventListener('online', () => {
        showNotification('🌐 Connexion rétablie', 'success');
    });
    
    window.addEventListener('offline', () => {
        showNotification('⚠️ Connexion perdue', 'warning');
    });
    
    // Handle unhandled errors
    window.addEventListener('error', (event) => {
        console.error('🚨 Global error:', event.error);
        if (APP_CONFIG.debug) {
            showNotification(`🚨 Erreur: ${event.error.message}`, 'error');
        }
    });
    
    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
        console.error('🚨 Unhandled promise rejection:', event.reason);
        if (APP_CONFIG.debug) {
            showNotification(`🚨 Erreur async: ${event.reason}`, 'error');
        }
    });
}

/**
 * Show loading screen during initialization
 */
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.display = 'flex';
        loadingScreen.innerHTML = `
            <div class="loading-content">
                <div class="loading-spinner"></div>
                <h2>Chargement du système...</h2>
                <p>Initialisation en cours...</p>
                <div class="loading-progress">
                    <div class="loading-bar"></div>
                </div>
            </div>
        `;
    }
}

/**
 * Hide loading screen after initialization
 */
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

/**
 * Restart the application
 */
export function restartApp() {
    console.log('🔄 Restarting application...');
    appInitialized = false;
    initializationPromise = null;
    
    // Clear caches and reset modules
    const event = new CustomEvent('app:restart');
    document.dispatchEvent(event);
    
    // Reinitialize
    return initializeApp();
}

/**
 * Get application info
 */
export function getAppInfo() {
    return {
        ...APP_CONFIG,
        initialized: appInitialized,
        statistics: appInitialized ? getDataStatistics() : null,
        timestamp: new Date().toISOString()
    };
}

/**
 * Enable debug mode
 */
export function enableDebugMode() {
    APP_CONFIG.debug = true;
    console.log('🐛 Debug mode enabled');
    
    // Expose useful functions to window for debugging
    window.APP = {
        config: APP_CONFIG,
        restart: restartApp,
        info: getAppInfo,
        initialized: () => appInitialized
    };
}

/**
 * Utility function for debouncing
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Application lifecycle hooks
 */
export const AppLifecycle = {
    beforeInit: [],
    afterInit: [],
    beforeDestroy: [],
    
    addHook(phase, callback) {
        if (this[phase]) {
            this[phase].push(callback);
        }
    },
    
    runHooks(phase, ...args) {
        if (this[phase]) {
            this[phase].forEach(callback => {
                try {
                    callback(...args);
                } catch (error) {
                    console.error(`Hook error in ${phase}:`, error);
                }
            });
        }
    }
};

// Initialize immediately when module loads
// Expose critical functions to window immediately
exposeGlobalFunctions();

document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM Content Loaded, starting application...');
    
    initializeApp().catch(error => {
        console.error('Failed to initialize application:', error);
        
        // Failsafe: if initialization fails, at least show the landing page
        setTimeout(() => {
            const landingPage = document.getElementById('landingPage');
            if (landingPage) {
                console.log('🚨 Failsafe: Making landing page visible after error');
                landingPage.style.display = 'block';
                landingPage.classList.add('active');
                document.body.style.visibility = 'visible';
                
                // Hide loading screen if it's still showing
                const loadingScreen = document.getElementById('loading-screen');
                if (loadingScreen) {
                    loadingScreen.style.display = 'none';
                }
            }
        }, 1000);
    });
});

// Function to expose all global functions immediately
function exposeGlobalFunctions() {
    if (typeof window === 'undefined') return;
    
    // Initialize core functions immediately
    window.initializeApp = initializeApp;
    window.restartApp = restartApp;
    window.getAppInfo = getAppInfo;
    window.enableDebugMode = enableDebugMode;
    
    // Create placeholder functions that will be replaced when modules load
    const placeholderFunctions = [
        'toggleTheme', 'showPage', 'showTestimonialModal', 'closeTestimonialModal', 'toggleMobileMenu',
        'showLoginModal', 'closeLoginModal', 'showRegisterModal', 'closeRegisterModal',
        'showEmailVerificationModal', 'closeEmailVerificationModal', 'showForgotPassword',
        'closeForgotPassword', 'handleLogin', 'handleRegister', 'handleEmailVerification',
        'handleForgotPassword', 'resendVerificationCode', 'togglePassword', 'logout', 
        'selectDay', 'loadMenuForDay', 'scrollToMenu',
        'addToCart', 'removeFromCart', 'updateCartQuantity', 'proceedToCheckout',
        'showPaymentModal', 'closePaymentModal', 'showMobileMoneyModal', 'closeMobileMoneyModal',
        'showBankModal', 'closeBankModal', 'processPayment', 'handleMobileMoneyPayment',
        'showReservationModal', 'closeReservationModal', 'showReviewModal', 'closeReviewModal',
        'handleReservation', 'submitReview', 'updateReservationQuantity', 'updateEditReservationQuantity',
        'showPaymentForReservation', 'payForReservation', 'closeEditReservationModal', 'handleUserReview',
        'showUserContent', 'showAdminContent', 'showAgentContent', 'switchDashboard', 
        'setActiveNav', 'setSidebarActive', 'setAdminSidebarActive', 'setAgentSidebarActive', 
        'showNotification', 'addNotification', 'markAsRead', 'deleteNotification'
    ];
    
    placeholderFunctions.forEach(funcName => {
        if (!window[funcName]) {
            window[funcName] = function(...args) {
                console.warn(`Function ${funcName} called before module loaded, queueing...`);
                // Queue the call to execute after modules are loaded
                setTimeout(() => {
                    if (window[funcName] && typeof window[funcName] === 'function') {
                        window[funcName](...args);
                    } else {
                        console.error(`Function ${funcName} not available after modules loaded`);
                    }
                }, 100);
            };
        }
    });
}

// Additional failsafe - ensure page is visible after timeout
setTimeout(() => {
    const landingPage = document.getElementById('landingPage');
    if (landingPage && landingPage.style.display === 'none') {
        console.log('🚨 Secondary failsafe: Making landing page visible');
        landingPage.style.display = 'block';
        landingPage.classList.add('active');
        document.body.style.visibility = 'visible';
    }
}, 3000);

// Export global functions for HTML compatibility
if (typeof window !== 'undefined') {
    // Import and expose theme functions
    import('./modules/ui.js').then(uiModule => {
        window.toggleTheme = uiModule.toggleTheme;
        window.showPage = uiModule.showPage;
        window.showTestimonialModal = uiModule.showTestimonialModal;
        window.closeTestimonialModal = uiModule.closeTestimonialModal;
        window.toggleMobileMenu = uiModule.toggleMobileMenu;
        console.log('✅ UI functions loaded');
    });
    
    // Import and expose auth functions
    import('./modules/auth.js').then(authModule => {
        window.showLoginModal = authModule.showLoginModal;
        window.closeLoginModal = authModule.closeLoginModal;
        window.showRegisterModal = authModule.showRegisterModal;
        window.closeRegisterModal = authModule.closeRegisterModal;
        window.showEmailVerificationModal = authModule.showEmailVerificationModal;
        window.closeEmailVerificationModal = authModule.closeEmailVerificationModal;
        window.showForgotPassword = authModule.showForgotPassword;
        window.closeForgotPassword = authModule.closeForgotPassword;
        window.handleLogin = authModule.handleLogin;
        window.handleRegister = authModule.handleRegister;
        window.handleEmailVerification = authModule.handleEmailVerification;
        window.handleForgotPassword = authModule.handleForgotPassword;
        window.resendVerificationCode = authModule.resendVerificationCode;
        window.togglePassword = authModule.togglePassword;
        window.logout = authModule.logout;
        console.log('✅ Auth functions loaded');
    });
    
    // Import and expose menu functions
    import('./modules/menu.js').then(menuModule => {
        window.selectDay = menuModule.selectDay;
        window.loadMenuForDay = menuModule.loadMenuForDay;
        window.scrollToMenu = menuModule.scrollToMenu;
        console.log('✅ Menu functions loaded');
    });
    
    // Import and expose cart functions
    import('./modules/cart.js').then(cartModule => {
        window.addToCart = cartModule.addToCart;
        window.removeFromCart = cartModule.removeFromCart;
        window.updateCartQuantity = cartModule.updateCartQuantity;
        window.proceedToCheckout = cartModule.proceedToCheckout;
        console.log('✅ Cart functions loaded');
    });
    
    // Import and expose payment functions
    import('./modules/payment.js').then(paymentModule => {
        window.showPaymentModal = paymentModule.showPaymentModal;
        window.closePaymentModal = paymentModule.closePaymentModal;
        window.showMobileMoneyModal = paymentModule.showMobileMoneyModal;
        window.closeMobileMoneyModal = paymentModule.closeMobileMoneyModal;
        window.showBankModal = paymentModule.showBankModal;
        window.closeBankModal = paymentModule.closeBankModal;
        window.processPayment = paymentModule.processPayment;
        window.handleMobileMoneyPayment = paymentModule.handleMobileMoneyPayment;
        console.log('✅ Payment functions loaded');
    });
    
    // Import and expose reservation functions
    import('./modules/reservation.js').then(reservationModule => {
        window.showReservationModal = reservationModule.showReservationModal;
        window.closeReservationModal = reservationModule.closeReservationModal;
        window.showReviewModal = reservationModule.showReviewModal;
        window.closeReviewModal = reservationModule.closeReviewModal;
        window.handleReservation = reservationModule.handleReservation;
        window.submitReview = reservationModule.submitReview;
        window.updateReservationQuantity = reservationModule.updateReservationQuantity;
        window.updateEditReservationQuantity = reservationModule.updateEditReservationQuantity;
        window.showPaymentForReservation = reservationModule.showPaymentForReservation;
        window.payForReservation = reservationModule.payForReservation;
        window.closeEditReservationModal = reservationModule.closeEditReservationModal;
        window.handleUserReview = reservationModule.handleUserReview;
        console.log('✅ Reservation functions loaded');
    });
    
    // Import and expose dashboard functions  
    import('./modules/dashboard.js').then(dashboardModule => {
        window.showUserContent = dashboardModule.showUserContent;
        window.showAdminContent = dashboardModule.showAdminContent;
        window.showAgentContent = dashboardModule.showAgentContent;
        window.switchDashboard = dashboardModule.switchDashboard;
        window.setActiveNav = dashboardModule.setActiveNav;
        window.setSidebarActive = dashboardModule.setSidebarActive;
        window.setAdminSidebarActive = dashboardModule.setAdminSidebarActive;
        window.setAgentSidebarActive = dashboardModule.setAgentSidebarActive;
        console.log('✅ Dashboard functions loaded');
    });
    
    // Import and expose notification functions
    import('./modules/notifications.js').then(notificationModule => {
        window.showNotification = notificationModule.showNotification;
        window.addNotification = notificationModule.addNotification;
        window.markAsRead = notificationModule.markAsRead;
        window.deleteNotification = notificationModule.deleteNotification;
        console.log('✅ Notification functions loaded');
    });
}
