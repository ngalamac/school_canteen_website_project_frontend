/**
 * State Management Module
 * Manages global application state variables
 */

// User State
export let currentUser = null;
export let currentUserType = null; // 'user', 'admin', 'agent'

// Application Data
export let cart = [];
export let users = [];
export let orders = [];
export let agents = [];
export let activities = [];
export let reviews = [];
export let messages = [];
export let reservations = [];
export let testimonials = [];
export let payments = [];
export let notifications = [];

// Reservation State
export let currentReservationQuantity = 1;
export let currentEditReservationQuantity = 1;

// Campay Payment State
export let campayInitialized = false;
export let currentPaymentReference = null;
export let pendingPayments = new Map(); // Track pending payments

// State Setters with persistence
export function setCurrentUser(user) {
    currentUser = user;
    // Persist user to localStorage
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        console.log('👤 User session saved to localStorage');
    } else {
        localStorage.removeItem('currentUser');
        console.log('👤 User session removed from localStorage');
    }
}

export function setCurrentUserType(type) {
    currentUserType = type;
    // Persist user type to localStorage
    if (type) {
        localStorage.setItem('currentUserType', type);
        console.log('🔐 User type saved to localStorage:', type);
    } else {
        localStorage.removeItem('currentUserType');
        console.log('🔐 User type removed from localStorage');
    }
}

export function setCurrentReservationQuantity(quantity) {
    currentReservationQuantity = quantity;
}

export function setCurrentEditReservationQuantity(quantity) {
    currentEditReservationQuantity = quantity;
}

export function setCampayInitialized(status) {
    campayInitialized = status;
}

export function setCurrentPaymentReference(reference) {
    currentPaymentReference = reference;
}

export function addPendingPayment(reference, paymentInfo) {
    pendingPayments.set(reference, paymentInfo);
}

export function removePendingPayment(reference) {
    pendingPayments.delete(reference);
}

export function getPendingPayment(reference) {
    return pendingPayments.get(reference);
}

// Cart State Helpers
export function addToCartState(item) {
    cart.push(item);
}

export function removeFromCartState(itemId) {
    cart = cart.filter(item => item.id !== itemId);
}

export function updateCartItemQuantity(itemId, quantity) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity = quantity;
    }
}

export function clearCart() {
    cart = [];
}

// Data Management Helpers
export function addUser(user) {
    users.push(user);
}

export function addOrder(order) {
    orders.push(order);
}

export function addReservation(reservation) {
    reservations.push(reservation);
}

export function addPayment(payment) {
    payments.push(payment);
}

export function addNotification(notification) {
    notifications.push(notification);
}

export function addTestimonial(testimonial) {
    testimonials.push(testimonial);
}

export function addAgent(agent) {
    agents.push(agent);
}

export function addActivity(activity) {
    activities.push(activity);
}

export function addReview(review) {
    reviews.push(review);
}

export function addMessage(message) {
    messages.push(message);
}

// State Getters
export function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

export function getCartItemCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

export function getUserOrders() {
    return currentUser ? orders.filter(order => order.userId === currentUser.id) : [];
}

export function getUserReservations() {
    return currentUser ? reservations.filter(reservation => reservation.userId === currentUser.id) : [];
}

export function getUserNotifications() {
    return currentUser ? notifications.filter(notification => notification.userId === currentUser.id) : [];
}

// Initialize state management
export function initializeState() {
    // Clear all arrays to ensure clean state
    cart.length = 0;
    users.length = 0;
    orders.length = 0;
    agents.length = 0;
    activities.length = 0;
    reviews.length = 0;
    messages.length = 0;
    reservations.length = 0;
    testimonials.length = 0;
    payments.length = 0;
    notifications.length = 0;
    
    // Reset state variables
    currentUser = null;
    currentUserType = null;
    currentReservationQuantity = 1;
    currentEditReservationQuantity = 1;
    campayInitialized = false;
    currentPaymentReference = null;
    pendingPayments.clear();
    
    console.log('State management initialized');
}

// Get current user (safer accessor)
export function getCurrentUser() {
    return currentUser;
}

// Get current user type (safer accessor)
export function getCurrentUserType() {
    return currentUserType;
}

// Session restoration
export function restoreUserSession() {
    try {
        const savedUser = localStorage.getItem('currentUser');
        const savedUserType = localStorage.getItem('currentUserType');
        
        if (savedUser && savedUserType) {
            currentUser = JSON.parse(savedUser);
            currentUserType = savedUserType;
            console.log('✅ User session restored:', currentUser.firstName, currentUser.lastName, `(${currentUserType})`);
            return { user: currentUser, userType: currentUserType };
        } else {
            console.log('ℹ️ No saved user session found');
            return null;
        }
    } catch (error) {
        console.error('❌ Error restoring user session:', error);
        // Clear corrupted data
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentUserType');
        return null;
    }
}

// Clear user session
export function clearUserSession() {
    currentUser = null;
    currentUserType = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentUserType');
    console.log('🧹 User session cleared');
}
