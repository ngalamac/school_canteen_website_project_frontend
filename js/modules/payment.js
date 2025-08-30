/**
 * Payment Management Module
 * Handles Campay payment integration and payment processing
 */

import { 
    campayInitialized, 
    setCampayInitialized, 
    setCurrentPaymentReference,
    addPendingPayment,
    removePendingPayment,
    getPendingPayment,
    addPayment,
    currentUser,
    cart,
    clearCart,
    reservations,
    addReservation,
    addNotification,
    payments
} from './state.js';

import { showNotification } from './notifications.js';

// Initialize Campay when DOM is loaded
export function initializeCampay() {
    if (typeof campay === 'undefined') {
        console.warn('Campay SDK not loaded');
        // Retry after 2 seconds
        setTimeout(() => {
            initializeCampay();
        }, 2000);
        return;
    }

    if (campayInitialized) {
        return;
    }

    try {
        // Attach callbacks but avoid overwriting options if already set by demo script
        if (typeof campay.onSuccess !== 'function') {
            campay.onSuccess = function (data) {
                handleCampaySuccess(data);
            };
        } else {
            // wrap existing handler to also call our handler
            const existing = campay.onSuccess;
            campay.onSuccess = function (data) {
                try { existing(data); } catch (e) { console.warn('existing onSuccess error', e); }
                handleCampaySuccess(data);
            };
        }

        if (typeof campay.onFail !== 'function') {
            campay.onFail = function (data) {
                handleCampayFailure(data);
            };
        } else {
            const existing = campay.onFail;
            campay.onFail = function (data) {
                try { existing(data); } catch (e) { console.warn('existing onFail error', e); }
                handleCampayFailure(data);
            };
        }

        if (typeof campay.onModalClose !== 'function') {
            campay.onModalClose = function (data) {
                handleCampayModalClose(data);
            };
        } else {
            const existing = campay.onModalClose;
            campay.onModalClose = function (data) {
                try { existing(data); } catch (e) { console.warn('existing onModalClose error', e); }
                handleCampayModalClose(data);
            };
        }

        setCampayInitialized(true);
        console.log('Campay initialized and callbacks attached');
    } catch (error) {
        console.error('Campay initialization error:', error);
        showNotification('Service de paiement temporairement indisponible', 'warning');
    }

}
// Handle Campay payment success
export function handleCampaySuccess(data) {
    console.log('Campay payment success:', data);
    
    const paymentInfo = getPendingPayment(data.reference);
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
        addPayment(payment);
        
        if (paymentInfo.type === 'reservation') {
            // Complete reservation
            completeReservationPayment(paymentInfo, data.reference);
        } else if (paymentInfo.type === 'cart') {
            // Complete cart payment
            completeCartPayment(paymentInfo, data.reference);
        }
        
        removePendingPayment(data.reference);
        showNotification(`Paiement réussi! Référence: ${data.reference}`, 'success');
    }
}

// Handle Campay payment failure
export function handleCampayFailure(data) {
    console.error('Campay payment failed:', data);
    const paymentInfo = getPendingPayment(data.reference);
    
    if (paymentInfo) {
        removePendingPayment(data.reference);
    }
    
    showNotification(`Paiement échoué. Référence: ${data.reference}`, 'error');
}

// Handle Campay modal close
export function handleCampayModalClose(data) {
    console.log('Campay modal closed:', data);
    if (data.status === 'close') {
        showNotification('Paiement annulé', 'warning');
    }
}

// Validate Campay integration
export function validateCampayIntegration() {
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
export function updatePaymentStatus() {
    const statusElements = document.querySelectorAll('.payment-status');
    const status = campayInitialized ? 'Disponible' : 'Initialisation...';
    const statusClass = campayInitialized ? 'text-success' : 'text-warning';
    
    statusElements.forEach(element => {
        element.textContent = `Paiement Mobile Money: ${status}`;
        element.className = `payment-status ${statusClass}`;
    });
}

// Check pending payment status
export function checkPendingPaymentStatus(reference) {
    const paymentInfo = getPendingPayment(reference);
    if (paymentInfo) {
        const elapsed = Date.now() - paymentInfo.timestamp;
        const timeout = 10 * 60 * 1000; // 10 minutes timeout
        
        if (elapsed > timeout) {
            removePendingPayment(reference);
            showNotification('Paiement expiré. Veuillez réessayer.', 'warning');
            return false;
        }
    }
    return true;
}

// Enhanced mobile money payment with validation
export function initiateMobileMoneyPayment(amount, description, reference, paymentType = 'cart') {
    if (!validateCampayIntegration()) {
        return false;
    }
    
    try {
        campay.options({
            payButtonId: "payButton",
            description: description,
            amount: amount.toString(),
            currency: "XAF",
            externalReference: reference,
            redirectUrl: window.location.origin
        });

        // Use existing pay button if present, otherwise create a hidden trigger
        let campayButton = document.getElementById('payButton') || document.getElementById('campayPayButton');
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

// Generate unique payment reference
export function generatePaymentReference() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `CU-${timestamp}-${random}`.toUpperCase();
}

// Complete cart payment after successful Campay payment
export function completeCartPayment(paymentInfo, reference) {
    // Import necessary functions from other modules
    import('./cart.js').then(({ updateCartDisplay }) => {
        import('./dashboard.js').then(({ updateUserStats }) => {
            import('./ui.js').then(({ showUserContent }) => {
                import('./history.js').then(({ loadUserHistory }) => {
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
                    clearCart();
                    updateCartDisplay();
                    updateUserStats();
                    
                    // Show success and redirect to history
                    setTimeout(() => {
                        showUserContent('historiqueContent');
                        loadUserHistory();
                    }, 1000);
                });
            });
        });
    });
}

// Complete reservation payment after successful Campay payment
export function completeReservationPayment(paymentInfo, reference) {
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
    
    addReservation(reservation);
    
    if (currentUser) {
        addNotification('all', 'Nouvelle réservation', `${paymentInfo.customerName} a fait une réservation pour ${paymentInfo.dishName}`, 'info');
    }
    
    // Import and call reservation module functions
    import('./reservation.js').then(({ closeReservationModal, loadUserReservations }) => {
        closeReservationModal();
        loadUserReservations();
    });
}

// Payment modal functions
export function showPaymentModal(amount, context = 'cart') {
    window.currentPaymentAmount = amount;
    window.currentPaymentContext = context; // Store payment context (cart, reservation, etc.)
    
    console.log('💳 Showing payment modal - Amount:', amount, 'Context:', context);
    
    const modal = document.getElementById('paymentModal');
    const amountDisplay = document.getElementById('paymentAmount');
    
    if (amountDisplay) {
        amountDisplay.textContent = `${amount.toLocaleString()} FCFA`;
    }
    
    if (modal) {
        modal.style.display = 'flex';
        console.log('✅ Payment modal displayed');
    } else {
        console.error('❌ Payment modal not found');
    }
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

export function processPayment(method) {
    import('./ui.js').then(({ showNotification }) => {
        import('./cart.js').then(({ updateCartDisplay }) => {
            import('./dashboard.js').then(({ updateUserStats }) => {
                // Simulate payment processing
                setTimeout(() => {
                    const payment = {
                        id: payments.length + 1,
                        userId: currentUser?.id || 1,
                        userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Utilisateur',
                        amount: window.currentPaymentAmount,
                        method: method,
                        status: 'confirmed',
                        date: new Date().toISOString().slice(0, 16).replace('T', ' ')
                    };
                    addPayment(payment);
                    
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
                            paymentMethod: method,
                            date: new Date().toISOString().slice(0, 16).replace('T', ' ')
                        });
                    });
                    
                    clearCart();
                    updateCartDisplay();
                    updateUserStats();
                    
                    showNotification('Paiement effectué avec succès!', 'success');
                    
                    import('./ui.js').then(({ showUserContent }) => {
                        setTimeout(() => {
                            showUserContent('historiqueContent');
                        }, 1000);
                    });
                }, 2000);
            });
        });
    });
}

// Handle mobile money form submission
export function handleMobileMoneyPayment(event) {
    event.preventDefault();
    console.log('📱 Mobile money payment submitted');
    
    const mobileNumber = document.getElementById('mobileNumber').value;
    const provider = window.currentPaymentProvider;
    const amount = window.currentPaymentAmount;
    const context = window.currentPaymentContext || 'cart';
    
    console.log('💳 Payment details:', { mobileNumber, provider, amount, context });
    
    if (!mobileNumber) {
        showNotification('Veuillez saisir votre numéro de téléphone', 'warning');
        return;
    }
    
    if (!validateCampayIntegration()) {
        showNotification('Service de paiement non disponible. Veuillez réessayer.', 'error');
        return;
    }
    
    try {
        // Generate unique reference based on context
        const reference = generatePaymentReference();
        console.log('🔑 Generated reference:', reference);
        
        let paymentInfo;
        if (context === 'reservation') {
            // Use pending reservation data
            if (!window.pendingReservation) {
                showNotification('Erreur: Informations de réservation manquantes', 'error');
                return;
            }
            
            paymentInfo = {
                type: 'reservation',
                amount: amount,
                customerName: window.pendingReservation.userName,
                customerEmail: window.pendingReservation.email,
                dishName: window.pendingReservation.dishName,
                dishPrice: window.pendingReservation.dishPrice,
                quantity: window.pendingReservation.quantity,
                date: window.pendingReservation.date,
                time: window.pendingReservation.time,
                message: window.pendingReservation.message,
                timestamp: Date.now()
            };
        } else {
            // Default cart payment
            paymentInfo = {
                type: 'cart',
                amount: amount,
                customerName: currentUser?.firstName + ' ' + currentUser?.lastName,
                customerEmail: currentUser?.email,
                timestamp: Date.now()
            };
        }
        
        // Store payment info for tracking
        addPendingPayment(reference, paymentInfo);
        setCurrentPaymentReference(reference);
        
        // Initiate Campay payment
        const description = context === 'reservation' 
            ? `Réservation ${paymentInfo.dishName} - ${paymentInfo.customerName}`
            : `Commande Cantine - ${paymentInfo.customerName}`;
            
        const success = initiateMobileMoneyPayment(amount, description, reference, context);
        
        if (success) {
            closeMobileMoneyModal();
            showNotification('Redirection vers le paiement sécurisé...', 'info');
        } else {
            showNotification('Échec de l\'initialisation du paiement', 'error');
        }
        
    } catch (error) {
        console.error('💥 Mobile money payment error:', error);
        showNotification(`Erreur lors du paiement: ${error.message}`, 'error');
    }
}

// Handle bank transfer form submission
export function handleBankPayment(event) {
    event.preventDefault();
    console.log('🏦 Bank payment submitted');
    
    const accountName = document.getElementById('accountName').value;
    const accountNumber = document.getElementById('accountNumber').value;
    const bank = window.currentPaymentProvider;
    const amount = window.currentPaymentAmount;
    
    if (!accountName || !accountNumber) {
        showNotification('Veuillez remplir tous les champs', 'warning');
        return;
    }
    
    // For now, simulate bank transfer
    showNotification('Instructions de virement envoyées par email', 'info');
    closeBankModal();
    
    // You can add actual bank transfer integration here
}

// Initialize payment form handlers
export function initializePaymentForms() {
    console.log('🔧 Initializing payment form handlers');
    
    const mobileMoneyForm = document.getElementById('mobileMoneyForm');
    if (mobileMoneyForm) {
        mobileMoneyForm.addEventListener('submit', handleMobileMoneyPayment);
        console.log('✅ Mobile money form handler added');
    }
    
    const bankForm = document.getElementById('bankForm');
    if (bankForm) {
        bankForm.addEventListener('submit', handleBankPayment);
        console.log('✅ Bank form handler added');
    }
}

// Export payment form handlers to window for HTML access
if (typeof window !== 'undefined') {
    window.showPaymentModal = showPaymentModal;
    window.closePaymentModal = closePaymentModal;
    window.showMobileMoneyModal = showMobileMoneyModal;
    window.closeMobileMoneyModal = closeMobileMoneyModal;
    window.showBankModal = showBankModal;
    window.closeBankModal = closeBankModal;
    window.handleMobileMoneyPayment = handleMobileMoneyPayment;
    window.handleBankPayment = handleBankPayment;
}
