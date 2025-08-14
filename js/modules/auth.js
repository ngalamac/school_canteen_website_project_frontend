/**
 * Authentication Module
 * Handles user login, registration, verification, and session management
 */

import { 
    currentUser, 
    setCurrentUser, 
    setCurrentUserType,
    users,
    addUser,
    clearCart,
    clearUserSession
} from './state.js';

import { showNotification, addNotification } from './notifications.js';

// Admin and Agent credentials
export const adminCredentials = {
    username: 'admin@1235',
    password: 'admin123@5'
};

export const agentCredentials = {
    username: 'agentA237@',
    password: 'agent237@A'
};

// Modal Management Functions
export function showLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}

export function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

export function showRegisterModal() {
    document.getElementById('registerModal').style.display = 'flex';
}

export function closeRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
}

export function showEmailVerificationModal(email) {
    document.getElementById('emailVerificationModal').style.display = 'flex';
    // Here you would send verification code to email via backend
}

export function closeEmailVerificationModal() {
    document.getElementById('emailVerificationModal').style.display = 'none';
}

export function showForgotPassword() {
    closeLoginModal();
    document.getElementById('forgotPasswordModal').style.display = 'flex';
}

export function closeForgotPassword() {
    document.getElementById('forgotPasswordModal').style.display = 'none';
}

// Check authentication state on app load
export function checkAuthState() {
    import('./state.js').then(({ restoreUserSession }) => {
        const sessionData = restoreUserSession();
        return {
            isAuthenticated: !!sessionData,
            user: sessionData ? sessionData.user : null,
            userType: sessionData ? sessionData.userType : null
        };
    });
}
export async function handleLogin(event) {
    event.preventDefault();
    const spinner = document.getElementById('loginSpinner');
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (spinner) spinner.style.display = 'inline-block';

    // Admin login
    if (email === adminCredentials.username && password === adminCredentials.password) {
        setCurrentUser({ id: 'admin', firstName: 'Admin', lastName: 'Système', email });
        setCurrentUserType('admin');
        closeLoginModal();
        
        // Import and call dashboard functions
        import('./ui.js').then(({ showPage }) => {
            import('./dashboard.js').then(({ loadAdminDashboard }) => {
                showPage('adminDashboard');
                loadAdminDashboard();
                addNotification('admin', 'Connexion administrateur', 'Connexion administrateur réussie', 'info');
                showNotification('Connexion administrateur réussie', 'success');
            });
        });
        
        if (spinner) spinner.style.display = 'none';
        return;
    }

    // Agent login
    if (email === agentCredentials.username && password === agentCredentials.password) {
        setCurrentUser({ id: 'agent', firstName: 'Agent', lastName: 'A237', email });
        setCurrentUserType('agent');
        closeLoginModal();
        
        // Import and call dashboard functions
        import('./ui.js').then(({ showPage }) => {
            import('./dashboard.js').then(({ loadAgentDashboard }) => {
                showPage('agentDashboard');
                loadAgentDashboard();
                addNotification('agent', 'Connexion agent', 'Connexion agent réussie', 'info');
                showNotification('Connexion agent réussie', 'success');
            });
        });
        
        if (spinner) spinner.style.display = 'none';
        return;
    }

    // Regular user login - simulate API call
    setTimeout(() => {
        const foundUser = users.find(u => u.email === email && u.verified);
        if (foundUser && password) {
            setCurrentUser(foundUser);
            setCurrentUserType('user');
            closeLoginModal();
            
            // Import and call user functions
            import('./ui.js').then(({ showPage }) => {
                import('./dashboard.js').then(({ loadUserDashboard, updateUserInfo }) => {
                    updateUserInfo();
                    showPage('userDashboard');
                    loadUserDashboard();
                    addNotification('admin', 'Connexion utilisateur', `${foundUser.firstName} ${foundUser.lastName} s'est connecté`, 'info');
                    showNotification('Connexion réussie', 'success');
                });
            });
        } else if (foundUser && !foundUser.verified) {
            showNotification('Compte non vérifié. Vérifiez votre email.', 'warning');
        } else {
            showNotification('Identifiants invalides', 'error');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1500);
}

export async function handleRegister(event) {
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
            
            addUser(newUser);
            
            closeRegisterModal();
            showEmailVerificationModal(email);
            
            addNotification('all', 'Nouvelle inscription', `${firstName} ${lastName} s'est inscrit`, 'info');
            showNotification('Inscription réussie! Vérifiez votre email.', 'success');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1500);
}

export async function handleEmailVerification(event) {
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
                setCurrentUser(lastUser);
                setCurrentUserType('user');
                
                closeEmailVerificationModal();
                
                // Import and call user functions
                import('./ui.js').then(({ showPage }) => {
                    import('./dashboard.js').then(({ loadUserDashboard, updateUserInfo }) => {
                        updateUserInfo();
                        showPage('userDashboard');
                        loadUserDashboard();
                        showNotification('Email vérifié avec succès!', 'success');
                    });
                });
            }
        } else {
            showNotification('Code de vérification invalide', 'error');
        }
        if (spinner) spinner.style.display = 'none';
    }, 1000);
}

export function resendVerificationCode() {
    showNotification('Code de vérification renvoyé!', 'info');
}

export async function handleForgotPassword(event) {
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

export function logout() {
    if (currentUser) {
        addNotification('admin', 'Déconnexion', `${currentUser.firstName} ${currentUser.lastName} s'est déconnecté`, 'info');
    }
    
    // Clear user session (this now handles localStorage too)
    clearUserSession();
    clearCart();
    
    import('./ui.js').then(({ showPage }) => {
        showPage('landingPage');
        showNotification('Déconnexion réussie', 'info');
    });
}

// Password toggle functionality
export function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Form validation helpers
export function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function validatePassword(password) {
    return password.length >= 6;
}

export function validateName(name) {
    return name.trim().length >= 2;
}

// Setup auth event handlers
export function setupAuthEventHandlers() {
    // Modal close handlers
    document.addEventListener('click', (event) => {
        // Close modals when clicking outside
        if (event.target.classList.contains('modal')) {
            const modal = event.target;
            modal.style.display = 'none';
        }
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (modal.style.display === 'flex') {
                    modal.style.display = 'none';
                }
            });
        }
    });
    
    // Form validation handlers
    const inputs = document.querySelectorAll('input[type="email"], input[type="password"], input[type="text"]');
    inputs.forEach(input => {
        input.addEventListener('blur', validateInput);
        input.addEventListener('input', clearValidationError);
    });
}

// Validate input field
function validateInput(event) {
    const input = event.target;
    const value = input.value.trim();
    
    // Clear previous errors
    clearValidationError(event);
    
    if (input.type === 'email' && value) {
        if (!validateEmail(value)) {
            showInputError(input, 'Adresse email invalide');
        }
    } else if (input.type === 'password' && value) {
        if (!validatePassword(value)) {
            showInputError(input, 'Le mot de passe doit contenir au moins 6 caractères');
        }
    } else if (input.type === 'text' && input.required && value) {
        if (!validateName(value)) {
            showInputError(input, 'Ce champ doit contenir au moins 2 caractères');
        }
    }
}

// Clear validation error
function clearValidationError(event) {
    const input = event.target;
    const errorElement = input.parentNode.querySelector('.input-error');
    if (errorElement) {
        errorElement.remove();
    }
    input.classList.remove('error');
}

// Show input error
function showInputError(input, message) {
    input.classList.add('error');
    
    // Remove existing error message
    const existingError = input.parentNode.querySelector('.input-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorElement = document.createElement('span');
    errorElement.className = 'input-error';
    errorElement.textContent = message;
    errorElement.style.color = '#e74c3c';
    errorElement.style.fontSize = '0.8rem';
    errorElement.style.marginTop = '0.25rem';
    
    input.parentNode.appendChild(errorElement);
}

// Initialize authentication module
export function initializeAuth() {
    // Add event listeners for forms
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    const emailVerificationForm = document.getElementById('emailVerificationForm');
    if (emailVerificationForm) {
        emailVerificationForm.addEventListener('submit', handleEmailVerification);
    }
    
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }
    
    // Setup additional event handlers
    setupAuthEventHandlers();
    
    // Check if user is already logged in
    checkAuthState();
}

// Export global functions to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.showLoginModal = showLoginModal;
    window.closeLoginModal = closeLoginModal;
    window.showRegisterModal = showRegisterModal;
    window.closeRegisterModal = closeRegisterModal;
    window.showEmailVerificationModal = showEmailVerificationModal;
    window.closeEmailVerificationModal = closeEmailVerificationModal;
    window.showForgotPassword = showForgotPassword;
    window.closeForgotPassword = closeForgotPassword;
    window.resendVerificationCode = resendVerificationCode;
    window.logout = logout;
    window.togglePassword = togglePassword;
}
