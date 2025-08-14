/**
 * Cart Management Module
 * Handles shopping cart operations, display, and checkout process
 */

import { 
    cart,
    addToCartState,
    removeFromCartState,
    updateCartItemQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
    currentUser
} from './state.js';

import { showNotification, addNotification } from './notifications.js';

// Add item to cart
export function addToCart(itemId, itemName, itemPrice) {
    const existingItem = cart.find(item => item.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        addToCartState({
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

// Remove item from cart
export function removeFromCart(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item && currentUser) {
        addNotification('admin', 'Panier', `${currentUser.firstName} ${currentUser.lastName} a retiré ${item.name} du panier`, 'info');
    }
    removeFromCartState(itemId);
    updateCartDisplay();
    showNotification('Plat retiré du panier', 'info');
}

// Update cart item quantity
export function updateCartQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        const newQuantity = Math.max(1, item.quantity + change);
        updateCartItemQuantity(itemId, newQuantity);
        updateCartDisplay();
    }
}

// Update cart display in UI
export function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    const totalItems = getCartItemCount();
    const totalPrice = getCartTotal();
    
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
                    <button class="btn-primary" onclick="showUserContent('menuContent')">
                        <i class="fas fa-utensils"></i>
                        Voir le menu
                    </button>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p class="cart-item-price">${item.price.toLocaleString()} FCFA × ${item.quantity}</p>
                        <p class="cart-item-total">${(item.price * item.quantity).toLocaleString()} FCFA</p>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', -1)" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
                        <button class="action-btn delete" onclick="removeFromCart('${item.id}')" title="Supprimer">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
}

// Proceed to checkout
export function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'warning');
        return;
    }
    
    const totalPrice = getCartTotal();
    
    // Import and use payment module
    import('./payment.js').then(({ showPaymentModal }) => {
        showPaymentModal(totalPrice);
    });
}

// Clear entire cart
export function clearEntireCart() {
    if (cart.length === 0) {
        showNotification('Le panier est déjà vide', 'info');
        return;
    }
    
    const itemCount = getCartItemCount();
    clearCart();
    updateCartDisplay();
    
    if (currentUser) {
        addNotification('admin', 'Panier', `${currentUser.firstName} ${currentUser.lastName} a vidé son panier (${itemCount} articles)`, 'info');
    }
    
    showNotification('Panier vidé avec succès', 'success');
}

// Get cart summary for display
export function getCartSummary() {
    return {
        items: cart.length,
        totalItems: getCartItemCount(),
        totalPrice: getCartTotal(),
        isEmpty: cart.length === 0
    };
}

// Add multiple items to cart (bulk add)
export function addMultipleToCart(items) {
    items.forEach(({ itemId, itemName, itemPrice, quantity = 1 }) => {
        const existingItem = cart.find(item => item.id === itemId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            addToCartState({
                id: itemId,
                name: itemName,
                price: itemPrice,
                quantity: quantity
            });
        }
    });
    
    updateCartDisplay();
    showNotification(`${items.length} plats ajoutés au panier!`, 'success');
}

// Save cart to localStorage
export function saveCartToStorage() {
    localStorage.setItem('canteen_cart', JSON.stringify(cart));
}

// Load cart from localStorage
export function loadCartFromStorage() {
    const savedCart = localStorage.getItem('canteen_cart');
    if (savedCart) {
        try {
            const parsedCart = JSON.parse(savedCart);
            // Clear current cart and add saved items
            clearCart();
            parsedCart.forEach(item => {
                addToCartState(item);
            });
            updateCartDisplay();
        } catch (error) {
            console.error('Error loading cart from storage:', error);
        }
    }
}

// Update cart item details (price, name changes from menu updates)
export function updateCartItemDetails(itemId, newDetails) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        Object.assign(item, newDetails);
        updateCartDisplay();
    }
}

// Get items by category in cart
export function getCartItemsByCategory() {
    const categories = {
        standard: [],
        vip: [],
        boisson: []
    };
    
    // We need to get item details from menu to categorize
    import('./menu.js').then(({ getMenuItemById }) => {
        cart.forEach(cartItem => {
            const menuItem = getMenuItemById(cartItem.id);
            if (menuItem) {
                categories[menuItem.category].push({
                    ...cartItem,
                    category: menuItem.category
                });
            }
        });
    });
    
    return categories;
}

// Calculate cart statistics
export function getCartStatistics() {
    const stats = {
        totalItems: getCartItemCount(),
        totalPrice: getCartTotal(),
        averageItemPrice: 0,
        mostExpensiveItem: null,
        cheapestItem: null
    };
    
    if (cart.length > 0) {
        const prices = cart.map(item => item.price);
        stats.averageItemPrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
        stats.mostExpensiveItem = cart.reduce((max, item) => item.price > max.price ? item : max);
        stats.cheapestItem = cart.reduce((min, item) => item.price < min.price ? item : min);
    }
    
    return stats;
}

// Validate cart before checkout
export function validateCart() {
    const errors = [];
    
    if (cart.length === 0) {
        errors.push('Le panier est vide');
    }
    
    cart.forEach(item => {
        if (!item.id || !item.name || !item.price || !item.quantity) {
            errors.push(`Article invalide: ${item.name || 'Article sans nom'}`);
        }
        
        if (item.quantity <= 0) {
            errors.push(`Quantité invalide pour: ${item.name}`);
        }
        
        if (item.price <= 0) {
            errors.push(`Prix invalide pour: ${item.name}`);
        }
    });
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// Initialize cart module
export function initializeCart() {
    // Load cart from localStorage if available
    loadCartFromStorage();
    
    // Update display
    updateCartDisplay();
    
    // Auto-save cart changes
    const originalAddToCartState = addToCartState;
    const originalRemoveFromCartState = removeFromCartState;
    const originalClearCart = clearCart;
    
    // Override state functions to include auto-save
    window.addToCartState = function(...args) {
        originalAddToCartState(...args);
        saveCartToStorage();
    };
    
    window.removeFromCartState = function(...args) {
        originalRemoveFromCartState(...args);
        saveCartToStorage();
    };
    
    window.clearCart = function(...args) {
        originalClearCart(...args);
        saveCartToStorage();
    };
}

// Export global functions to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    window.updateCartQuantity = updateCartQuantity;
    window.proceedToCheckout = proceedToCheckout;
    window.clearEntireCart = clearEntireCart;
}
