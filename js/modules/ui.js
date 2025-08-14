/**
 * UI Management Module
 * Handles theme, modals, navigation, and general UI interactions
 */

import { currentUser } from './state.js';

// Theme Management
export function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme toggles
    const toggles = document.querySelectorAll('#userThemeToggle, #adminThemeToggle, #agentThemeToggle');
    toggles.forEach(toggle => {
        if (toggle) {
            toggle.checked = newTheme === 'dark';
        }
    });
}

export function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    
    // Set toggle states
    const toggles = document.querySelectorAll('#userThemeToggle, #adminThemeToggle, #agentThemeToggle');
    toggles.forEach(toggle => {
        if (toggle) {
            toggle.checked = savedTheme === 'dark';
        }
    });
}

// Time Display Functions
export function updateTimeDisplay() {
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

// Page Navigation
export function showPage(pageId) {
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

// Testimonial Modal Functions
export function showTestimonialModal() {
    const modal = document.getElementById('testimonialModal');
    modal.style.display = 'flex';
    initializeRatingInput();
}

export function closeTestimonialModal() {
    document.getElementById('testimonialModal').style.display = 'none';
}

export function initializeRatingInput() {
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
    
    const ratingInput = document.querySelector('.rating-input');
    if (ratingInput) {
        ratingInput.addEventListener('mouseleave', function() {
            const selectedRating = parseInt(this.getAttribute('data-selected') || 0);
            highlightStars(selectedRating);
        });
    }
}

export function updateRating(rating) {
    const ratingInput = document.querySelector('.rating-input');
    if (ratingInput) {
        ratingInput.setAttribute('data-selected', rating);
        highlightStars(rating);
    }
}

export function highlightStars(rating) {
    const stars = document.querySelectorAll('.rating-input .star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.style.color = '#F59E0B';
        } else {
            star.style.color = '#D1D5DB';
        }
    });
}

// Landing page functions
export function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Dashboard Content Management
export function showUserContent(contentId) {
    // Hide all user content
    document.querySelectorAll('#userDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected content
    const content = document.getElementById(contentId);
    if (content) {
        content.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('#userDashboard .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    document.querySelectorAll('#userDashboard .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Load content-specific data
    switch(contentId) {
        case 'menuContent':
            import('./menu.js').then(({ loadMenuForDay }) => {
                loadMenuForDay('lundi');
            });
            break;
        case 'cartContent':
            import('./cart.js').then(({ updateCartDisplay }) => {
                updateCartDisplay();
            });
            break;
        case 'reservationContent':
            import('./reservation.js').then(({ loadUserReservations }) => {
                loadUserReservations();
            });
            break;
        case 'historiqueContent':
            import('./history.js').then(({ loadUserHistory }) => {
                loadUserHistory();
            });
            break;
        case 'notificationsContent':
            import('./notifications.js').then(({ loadUserNotifications }) => {
                loadUserNotifications();
            });
            break;
        case 'profilContent':
            import('./dashboard.js').then(({ updateUserStats }) => {
                updateUserStats();
            });
            break;
    }
}

export function showAdminContent(contentId) {
    // Hide all admin content
    document.querySelectorAll('#adminDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected content
    const content = document.getElementById(contentId);
    if (content) {
        content.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('#adminDashboard .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Load content-specific data
    switch(contentId) {
        case 'adminHomeContent':
            import('./dashboard.js').then(({ loadAdminStats }) => {
                loadAdminStats();
            });
            break;
        case 'adminUsersContent':
            import('./dashboard.js').then(({ loadUsers }) => {
                loadUsers();
            });
            break;
        case 'adminNotificationsContent':
            import('./notifications.js').then(({ loadAdminNotifications }) => {
                loadAdminNotifications();
            });
            break;
        // Add other admin content cases as needed
    }
}

export function showAgentContent(contentId) {
    // Hide all agent content
    document.querySelectorAll('#agentDashboard .content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected content
    const content = document.getElementById(contentId);
    if (content) {
        content.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('#agentDashboard .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
}

// Navigation Active State Management
export function setActiveNav(element) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

export function setSidebarActive(element) {
    document.querySelectorAll('#userSidebar .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

export function setAdminSidebarActive(element) {
    document.querySelectorAll('#adminSidebar .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

export function setAgentSidebarActive(element) {
    document.querySelectorAll('#agentSidebar .sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

// Mobile Menu Functions
export function toggleMobileMenu() {
    const sidebar = document.getElementById('userSidebar');
    if (sidebar) {
        sidebar.classList.toggle('mobile-open');
    }
}

export function toggleAdminMobileMenu() {
    const sidebar = document.getElementById('adminSidebar');
    if (sidebar) {
        sidebar.classList.toggle('mobile-open');
    }
}

export function toggleAgentMobileMenu() {
    const sidebar = document.getElementById('agentSidebar');
    if (sidebar) {
        sidebar.classList.toggle('mobile-open');
    }
}

// Payment Modal Management
export function showPaymentModal(amount) {
    window.currentPaymentAmount = amount;
    const modal = document.getElementById('paymentModal');
    const amountDisplay = document.getElementById('paymentAmount');
    amountDisplay.textContent = `${amount.toLocaleString()} FCFA`;
    modal.style.display = 'flex';
}

export function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

export function showMobileMoneyModal(provider) {
    window.currentPaymentProvider = provider;
    const modal = document.getElementById('mobileMoneyModal');
    const title = document.getElementById('mobileMoneyTitle');
    const amountField = document.getElementById('mobileAmount');
    
    title.textContent = provider === 'mtn' ? 'MTN Mobile Money' : 'Orange Money';
    amountField.value = `${window.currentPaymentAmount.toLocaleString()} FCFA`;
    
    closePaymentModal();
    modal.style.display = 'flex';
}

export function closeMobileMoneyModal() {
    document.getElementById('mobileMoneyModal').style.display = 'none';
}

export function showBankModal(bank) {
    window.currentPaymentProvider = bank;
    const modal = document.getElementById('bankModal');
    const title = document.getElementById('bankTitle');
    const amountField = document.getElementById('bankAmount');
    
    const bankNames = {
        'uba': 'UBA',
        'afriland': 'Afriland First Bank',
        'ecobank': 'Eco Bank',
        'nfc': 'NFC Bank'
    };
    
    title.textContent = `Virement - ${bankNames[bank]}`;
    amountField.value = `${window.currentPaymentAmount.toLocaleString()} FCFA`;
    
    closePaymentModal();
    modal.style.display = 'flex';
}

export function closeBankModal() {
    document.getElementById('bankModal').style.display = 'none';
}

// General Process Payment Function
export function processPayment(method) {
    import('./payment.js').then(({ processPayment: processPaymentModule }) => {
        processPaymentModule(method);
    });
}

// Setup theme handlers
export function setupTheme() {
    // Add theme toggle listeners
    const themeToggles = document.querySelectorAll('#userThemeToggle, #adminThemeToggle, #agentThemeToggle');
    themeToggles.forEach(toggle => {
        if (toggle) {
            toggle.addEventListener('change', toggleTheme);
        }
    });
    
    // Initialize theme on setup
    initializeTheme();
}

// Setup UI event handlers
export function setupUIEventHandlers() {
    // Add keyboard shortcuts
    document.addEventListener('keydown', (event) => {
        // Ctrl/Cmd + K for quick search (if implemented)
        if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
            event.preventDefault();
            const searchInput = document.querySelector('input[type="search"]');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Esc to close modals
        if (event.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[style*="display: flex"]');
            openModals.forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#" or empty
            if (!href || href === '#' || href.length <= 1) {
                return; // Let the default behavior happen
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add responsive menu handlers
    const hamburgerMenus = document.querySelectorAll('.hamburger-menu');
    hamburgerMenus.forEach(menu => {
        menu.addEventListener('click', () => {
            const sidebar = menu.closest('.dashboard').querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.toggle('mobile-open');
            }
        });
    });
    
    // Add click outside to close dropdowns
    document.addEventListener('click', (event) => {
        const dropdowns = document.querySelectorAll('.dropdown.active');
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(event.target)) {
                dropdown.classList.remove('active');
            }
        });
    });
}

// Initialize UI Module
export function initializeUI() {
    // Initialize theme
    initializeTheme();
    
    // Start time display updates
    updateTimeDisplay();
    setInterval(updateTimeDisplay, 1000);
    
    // Add modal click outside handlers
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Setup additional UI event handlers
    setupUIEventHandlers();
    
    console.log('UI module initialized');
}

// Export global functions to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.toggleTheme = toggleTheme;
    window.showPage = showPage;
    window.showTestimonialModal = showTestimonialModal;
    window.closeTestimonialModal = closeTestimonialModal;
    window.scrollToMenu = scrollToMenu;
    window.showUserContent = showUserContent;
    window.showAdminContent = showAdminContent;
    window.showAgentContent = showAgentContent;
    window.setActiveNav = setActiveNav;
    window.setSidebarActive = setSidebarActive;
    window.setAdminSidebarActive = setAdminSidebarActive;
    window.setAgentSidebarActive = setAgentSidebarActive;
    window.toggleMobileMenu = toggleMobileMenu;
    window.toggleAdminMobileMenu = toggleAdminMobileMenu;
    window.toggleAgentMobileMenu = toggleAgentMobileMenu;
    window.showPaymentModal = showPaymentModal;
    window.closePaymentModal = closePaymentModal;
    window.showMobileMoneyModal = showMobileMoneyModal;
    window.closeMobileMoneyModal = closeMobileMoneyModal;
    window.showBankModal = showBankModal;
    window.closeBankModal = closeBankModal;
    window.processPayment = processPayment;
}
