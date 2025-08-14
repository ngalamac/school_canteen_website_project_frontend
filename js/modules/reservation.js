/**
 * Reservation Management Module
 * Handles reservation creation, modification, display, and payment processing
 */

import { 
    currentUser,
    reservations,
    addReservation,
    currentReservationQuantity,
    setCurrentReservationQuantity,
    currentEditReservationQuantity,
    setCurrentEditReservationQuantity
} from './state.js';

import { showNotification, addNotification } from './notifications.js';

// Global variables for current reservation
window.currentReservationItem = null;
window.pendingReservation = null;

// Show reservation modal
export function showReservationModal(itemId, itemName, itemPrice) {
    const modal = document.getElementById('reservationModal');
    const dishName = document.getElementById('reservationDishName');
    const price = document.getElementById('reservationPrice');
    const total = document.getElementById('reservationTotal');
    
    // Store current item info
    window.currentReservationItem = {
        id: itemId,
        name: itemName,
        price: itemPrice
    };
    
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
    setCurrentReservationQuantity(1);
    document.getElementById('reservationQuantity').textContent = currentReservationQuantity;
    
    modal.style.display = 'flex';
}

// Close reservation modal
export function closeReservationModal() {
    console.log('🔴 closeReservationModal called');
    
    const modal = document.getElementById('reservationModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        console.log('✅ Modal hidden successfully');
    } else {
        console.error('❌ reservationModal element not found');
    }
    
    // Reset form
    const form = document.getElementById('reservationForm');
    if (form) {
        form.reset();
        console.log('✅ Form reset successfully');
    } else {
        console.error('❌ reservationForm element not found');
    }
    
    // Clear current item
    window.currentReservationItem = null;
    console.log('✅ currentReservationItem cleared');
    
    // Reset quantity if elements exist
    setCurrentReservationQuantity(1);
    const quantityEl = document.getElementById('reservationQuantity');
    if (quantityEl) {
        quantityEl.textContent = 1;
    }
    
    const minusBtn = document.getElementById('updateQuantityMinus');
    if (minusBtn) {
        minusBtn.disabled = true;
    }
    
    console.log('✅ closeReservationModal completed successfully');
}

// Update reservation quantity
export function updateReservationQuantity(change) {
    const newQuantity = Math.max(1, currentReservationQuantity + change);
    setCurrentReservationQuantity(newQuantity);
    
    const quantityElement = document.getElementById('reservationQuantity');
    const totalElement = document.getElementById('reservationTotal');
    
    if (quantityElement) {
        quantityElement.textContent = newQuantity;
    }
    
    if (totalElement && window.currentReservationItem) {
        const total = window.currentReservationItem.price * newQuantity;
        totalElement.textContent = `Total: ${total.toLocaleString()} FCFA`;
    }
}

// Pay for reservation - show payment gateway selection
export function payForReservation() {
    console.log('🔄 payForReservation called');
    
    const name = document.getElementById('reservationName').value;
    const email = document.getElementById('reservationEmail').value;
    const date = document.getElementById('reservationDate').value;
    const time = document.getElementById('reservationTime').value;
    const message = document.getElementById('reservationMessage').value;
    
    console.log('📝 Form data:', { name, email, date, time, message });
    
    if (!name || !email || !date || !time) {
        console.log('⚠️ Missing required fields');
        showNotification('Veuillez remplir tous les champs obligatoires', 'warning');
        return;
    }
    
    if (!window.currentReservationItem) {
        console.log('❌ Missing currentReservationItem');
        showNotification('Erreur: Informations du plat manquantes', 'error');
        return;
    }
    
    console.log('💰 Current item:', window.currentReservationItem);
    const totalAmount = window.currentReservationItem.price * currentReservationQuantity;
    console.log('💳 Total amount:', totalAmount);
    
    // Create pending reservation for payment processing
    const pendingReservation = {
        id: Date.now(), // Temporary ID
        userId: currentUser?.id,
        userName: name,
        email: email,
        dishName: window.currentReservationItem.name,
        dishPrice: window.currentReservationItem.price,
        quantity: currentReservationQuantity,
        totalPrice: totalAmount,
        date: date,
        time: time,
        message: message,
        paymentMethod: 'En attente de sélection',
        status: 'pending_payment',
        eaten: false,
        createdAt: new Date().toISOString()
    };
    
    // Store pending reservation for completion after payment
    window.pendingReservation = pendingReservation;
    console.log('� Pending reservation stored:', pendingReservation);
    
    // Close reservation modal and show payment gateway selection
    closeReservationModal();
    
    // Show payment gateway selection modal
    showPaymentForReservation();
}

// Show payment gateway selection for reservation
export function showPaymentForReservation() {
    console.log('🎯 showPaymentForReservation called');
    
    if (!window.pendingReservation) {
        console.error('❌ No pending reservation found');
        showNotification('Erreur: Aucune réservation en attente', 'error');
        return;
    }
    
    const totalAmount = window.pendingReservation.totalPrice;
    console.log('💰 Showing payment gateway for amount:', totalAmount);
    
    // Import payment module and show payment modal
    import('./payment.js').then(({ showPaymentModal }) => {
        console.log('✅ Payment module loaded, showing payment modal');
        showPaymentModal(totalAmount, 'reservation');
        showNotification('Choisissez votre mode de paiement', 'info');
    }).catch(error => {
        console.error('❌ Failed to load payment module:', error);
        showNotification('Erreur de chargement du module de paiement', 'error');
    });
}

// Handle reservation form submission
export async function handleReservation(event) {
    console.log('🟡 handleReservation called - this should only happen on form submission!');
    console.log('🟡 Event type:', event.type);
    console.log('🟡 Event target:', event.target);
    
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    const name = document.getElementById('reservationName').value;
    const email = document.getElementById('reservationEmail').value;
    const date = document.getElementById('reservationDate').value;
    const time = document.getElementById('reservationTime').value;
    const message = document.getElementById('reservationMessage').value;
    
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
        
        // Store pending reservation for completion after payment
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

// Load user reservations
export function loadUserReservations() {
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
                <button class="btn-primary" onclick="showUserContent('menuContent')">
                    <i class="fas fa-utensils"></i>
                    Voir le menu
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = userReservations.map(reservation => `
        <div class="reservation-item ${reservation.status}">
            <div class="reservation-header">
                <div class="reservation-dish">
                    <h4>${reservation.dishName}</h4>
                    <span class="dish-price">${reservation.dishPrice.toLocaleString()} FCFA</span>
                </div>
                <div class="reservation-status">
                    <span class="status-badge ${reservation.status}">${getStatusText(reservation.status)}</span>
                    ${reservation.eaten ? '<span class="status-badge consumed">Consommé</span>' : '<span class="status-badge pending">Non consommé</span>'}
                </div>
            </div>
            <div class="reservation-details">
                <div class="reservation-info">
                    <p><i class="fas fa-calendar"></i> ${formatDate(reservation.date)} à ${reservation.time}</p>
                    <p><i class="fas fa-sort-numeric-up"></i> Quantité: ${reservation.quantity}</p>
                    <p><i class="fas fa-money-bill"></i> Total: ${reservation.totalPrice.toLocaleString()} FCFA</p>
                    <p><i class="fas fa-user"></i> ${reservation.userName}</p>
                    ${reservation.message ? `<p><i class="fas fa-comment"></i> ${reservation.message}</p>` : ''}
                    ${reservation.paymentReference ? `<p><i class="fas fa-receipt"></i> Réf: ${reservation.paymentReference}</p>` : ''}
                </div>
            </div>
            <div class="reservation-actions">
                ${reservation.status === 'confirmed' && !reservation.eaten ? `
                    <button class="btn-secondary" onclick="showEditReservationModal(${reservation.id})">
                        <i class="fas fa-edit"></i> Modifier
                    </button>
                ` : ''}
                <button class="btn-primary" onclick="exportReservationPDF(${reservation.id})">
                    <i class="fas fa-file-pdf"></i> Exporter PDF
                </button>
                ${reservation.status === 'confirmed' && !reservation.eaten ? `
                    <button class="btn-success" onclick="markReservationAsEaten(${reservation.id})">
                        <i class="fas fa-check"></i> Marquer comme consommé
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Show edit reservation modal
export function showEditReservationModal(reservationId) {
    const reservation = reservations.find(r => r.id === reservationId);
    if (!reservation) {
        showNotification('Réservation introuvable', 'error');
        return;
    }
    
    const modal = document.getElementById('editReservationModal');
    
    // Fill form with current data
    document.getElementById('editReservationDate').value = reservation.date;
    document.getElementById('editReservationTime').value = reservation.time;
    document.getElementById('editReservationMessage').value = reservation.message || '';
    
    setCurrentEditReservationQuantity(reservation.quantity);
    document.getElementById('editReservationQuantity').textContent = currentEditReservationQuantity;
    
    // Store reservation ID for update
    window.currentEditReservationId = reservationId;
    
    modal.style.display = 'flex';
}

// Close edit reservation modal
export function closeEditReservationModal() {
    document.getElementById('editReservationModal').style.display = 'none';
    window.currentEditReservationId = null;
}

// Update edit reservation quantity
export function updateEditReservationQuantity(change) {
    const newQuantity = Math.max(1, currentEditReservationQuantity + change);
    setCurrentEditReservationQuantity(newQuantity);
    
    const quantityElement = document.getElementById('editReservationQuantity');
    if (quantityElement) {
        quantityElement.textContent = newQuantity;
    }
}

// Handle edit reservation form submission
export async function handleEditReservation(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    
    if (!window.currentEditReservationId) {
        showNotification('Erreur: Aucune réservation sélectionnée', 'error');
        return;
    }
    
    const date = document.getElementById('editReservationDate').value;
    const time = document.getElementById('editReservationTime').value;
    const message = document.getElementById('editReservationMessage').value;
    
    if (!date || !time) {
        showNotification('Veuillez remplir tous les champs obligatoires', 'warning');
        return;
    }
    
    if (spinner) spinner.style.display = 'inline-block';
    
    try {
        const reservation = reservations.find(r => r.id === window.currentEditReservationId);
        if (reservation) {
            reservation.date = date;
            reservation.time = time;
            reservation.message = message;
            reservation.quantity = currentEditReservationQuantity;
            reservation.totalPrice = reservation.dishPrice * currentEditReservationQuantity;
            
            closeEditReservationModal();
            loadUserReservations();
            
            addNotification('admin', 'Réservation modifiée', `${reservation.userName} a modifié sa réservation pour ${reservation.dishName}`, 'info');
            showNotification('Réservation modifiée avec succès', 'success');
        }
    } catch (error) {
        console.error('Edit reservation error:', error);
        showNotification('Erreur lors de la modification', 'error');
    } finally {
        if (spinner) spinner.style.display = 'none';
    }
}

// Mark reservation as eaten
export function markReservationAsEaten(reservationId) {
    const reservation = reservations.find(r => r.id === reservationId);
    if (reservation) {
        reservation.eaten = true;
        loadUserReservations();
        
        addNotification('admin', 'Repas consommé', `${reservation.userName} a marqué ${reservation.dishName} comme consommé`, 'success');
        showNotification('Repas marqué comme consommé', 'success');
    }
}

// Export reservation to PDF
export function exportReservationPDF(reservationId) {
    const reservation = reservations.find(r => r.id === reservationId);
    if (!reservation) {
        showNotification('Réservation introuvable', 'error');
        return;
    }
    
    // Import jsPDF library usage
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Add content to PDF
        doc.setFontSize(20);
        doc.text('Réservation - Cantine Universitaire', 20, 20);
        
        doc.setFontSize(12);
        doc.text(`Plat: ${reservation.dishName}`, 20, 40);
        doc.text(`Client: ${reservation.userName}`, 20, 50);
        doc.text(`Email: ${reservation.email}`, 20, 60);
        doc.text(`Date: ${formatDate(reservation.date)} à ${reservation.time}`, 20, 70);
        doc.text(`Quantité: ${reservation.quantity}`, 20, 80);
        doc.text(`Prix total: ${reservation.totalPrice.toLocaleString()} FCFA`, 20, 90);
        doc.text(`Statut: ${getStatusText(reservation.status)}`, 20, 100);
        
        if (reservation.message) {
            doc.text(`Message: ${reservation.message}`, 20, 110);
        }
        
        if (reservation.paymentReference) {
            doc.text(`Référence paiement: ${reservation.paymentReference}`, 20, 120);
        }
        
        doc.text(`Créé le: ${formatDate(reservation.createdAt)}`, 20, 140);
        
        // Save PDF
        doc.save(`reservation-${reservation.id}.pdf`);
        showNotification('PDF exporté avec succès', 'success');
        
    } catch (error) {
        console.error('PDF export error:', error);
        showNotification('Erreur lors de l\'export PDF', 'error');
    }
}

// Export all user reservations to PDF
export function exportUserReservations() {
    const userReservations = reservations.filter(reservation => 
        reservation.userId === currentUser?.id || reservation.email === currentUser?.email
    );
    
    if (userReservations.length === 0) {
        showNotification('Aucune réservation à exporter', 'warning');
        return;
    }
    
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        doc.setFontSize(20);
        doc.text('Mes Réservations - Cantine Universitaire', 20, 20);
        
        let yPos = 40;
        userReservations.forEach((reservation, index) => {
            if (yPos > 250) {
                doc.addPage();
                yPos = 20;
            }
            
            doc.setFontSize(14);
            doc.text(`${index + 1}. ${reservation.dishName}`, 20, yPos);
            yPos += 10;
            
            doc.setFontSize(10);
            doc.text(`Date: ${formatDate(reservation.date)} à ${reservation.time}`, 25, yPos);
            yPos += 8;
            doc.text(`Quantité: ${reservation.quantity} - Total: ${reservation.totalPrice.toLocaleString()} FCFA`, 25, yPos);
            yPos += 8;
            doc.text(`Statut: ${getStatusText(reservation.status)}`, 25, yPos);
            yPos += 15;
        });
        
        doc.save('mes-reservations.pdf');
        showNotification('PDF exporté avec succès', 'success');
        
    } catch (error) {
        console.error('PDF export error:', error);
        showNotification('Erreur lors de l\'export PDF', 'error');
    }
}

// Helper functions
function getStatusText(status) {
    const statusTexts = {
        'pending': 'En attente',
        'confirmed': 'Confirmé',
        'pending_payment': 'Paiement en attente',
        'cancelled': 'Annulé',
        'completed': 'Terminé'
    };
    return statusTexts[status] || status;
}

function formatDate(dateString) {
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR');
    } catch {
        return dateString;
    }
}

// Review Modal Functions
export function showReviewModal(dishName) {
    const modal = document.getElementById('userReviewModal');
    if (modal) {
        document.getElementById('reviewDishName').textContent = dishName;
        modal.classList.add('active');
        window.currentReviewDish = dishName;
        initializeReviewRating();
    }
}

export function closeReviewModal() {
    const modal = document.getElementById('userReviewModal');
    if (modal) {
        modal.classList.remove('active');
    }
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
    
    const ratingInput = document.querySelector('#userReviewModal .rating-input');
    if (ratingInput) {
        ratingInput.addEventListener('mouseleave', function() {
            const selectedRating = parseInt(this.getAttribute('data-selected') || 0);
            highlightReviewStars(selectedRating);
        });
    }
}

function updateReviewRating(rating) {
    const ratingInput = document.querySelector('#userReviewModal .rating-input');
    if (ratingInput) {
        ratingInput.setAttribute('data-selected', rating);
        highlightReviewStars(rating);
    }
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

// Handle user review submission
export async function handleUserReview(event) {
    event.preventDefault();
    const spinner = event.target.querySelector('.fa-spinner');
    const rating = parseInt(document.querySelector('#userReviewModal .rating-input').getAttribute('data-selected') || 0);
    const comment = document.getElementById('reviewComment').value;
    const dishName = window.currentReviewDish;

    if (!rating) {
        import('./notifications.js').then(({ showNotification }) => {
            showNotification('Veuillez sélectionner une note', 'warning');
        });
        return;
    }

    if (spinner) spinner.style.display = 'inline-block';

    setTimeout(() => {
        import('./state.js').then(({ getCurrentUser, reviews, addReview }) => {
            import('./notifications.js').then(({ showNotification, addNotification }) => {
                const currentUser = getCurrentUser();
                if (currentUser && rating && comment && dishName) {
                    const newReview = {
                        id: reviews.length + 1,
                        userId: currentUser.id,
                        userName: `${currentUser.firstName} ${currentUser.lastName}`,
                        dishName: dishName,
                        rating: rating,
                        comment: comment,
                        reply: null,
                        timestamp: new Date().toLocaleString('fr-FR')
                    };
                    
                    addReview(newReview);
                    closeReviewModal();
                    addNotification('all', 'Nouvel avis', `${currentUser.firstName} ${currentUser.lastName} a laissé un avis sur ${dishName}`, 'info');
                    showNotification('Votre avis a été enregistré !', 'success');
                    
                    // Reset form
                    document.getElementById('userReviewForm').reset();
                    document.querySelector('#userReviewModal .rating-input').setAttribute('data-selected', '0');
                    
                    // Reset stars
                    const stars = document.querySelectorAll('#userReviewModal .rating-input .star');
                    stars.forEach(star => {
                        star.style.color = '#D1D5DB';
                    });
                }
                if (spinner) spinner.style.display = 'none';
            });
        });
    }, 1000);
}

// Initialize reservation module
export function initializeReservations() {
    // Add event listeners for forms
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', handleReservation);
    }
    
    const editReservationForm = document.getElementById('editReservationForm');
    if (editReservationForm) {
        editReservationForm.addEventListener('submit', handleEditReservation);
    }
}

// Export global functions to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.showReservationModal = showReservationModal;
    window.closeReservationModal = closeReservationModal;
    window.updateReservationQuantity = updateReservationQuantity;
    window.payForReservation = payForReservation;
    window.showPaymentForReservation = showPaymentForReservation;
    window.showEditReservationModal = showEditReservationModal;
    window.closeEditReservationModal = closeEditReservationModal;
    window.updateEditReservationQuantity = updateEditReservationQuantity;
    window.markReservationAsEaten = markReservationAsEaten;
    window.exportReservationPDF = exportReservationPDF;
    window.exportUserReservations = exportUserReservations;
    window.handleUserReview = handleUserReview;
    window.showReviewModal = showReviewModal;
    window.closeReviewModal = closeReviewModal;
}
