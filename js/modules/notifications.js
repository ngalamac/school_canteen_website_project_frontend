/**
 * Notifications Module
 * Handles notification display and management
 */

import { 
    notifications, 
    addNotification as addNotificationToState,
    currentUser 
} from './state.js';

// Show notification to user
export function showNotification(message, type = 'info', duration = 5000) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to notifications container
    let container = document.querySelector('.notifications-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'notifications-container';
        document.body.appendChild(container);
    }
    
    container.appendChild(notification);
    
    // Auto remove after duration
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, duration);
    
    // Add animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
}

// Get icon for notification type
function getNotificationIcon(type) {
    const icons = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'warning': 'fa-exclamation-triangle',
        'info': 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

// Add notification to system
export function addNotification(userId, title, message, type = 'info') {
    const notification = {
        id: notifications.length + 1,
        userId: userId === 'all' ? 'all' : userId,
        title: title,
        message: message,
        type: type,
        read: false,
        date: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    
    addNotificationToState(notification);
    updateNotificationCounts();
    
    // Show real-time notification for current user
    if (currentUser && (userId === 'all' || userId === currentUser.id)) {
        showNotification(`${title}: ${message}`, type);
    }
}

// Update notification counts in UI
export function updateNotificationCounts() {
    const userNotificationCount = document.getElementById('userNotificationCount');
    const adminNotificationCount = document.getElementById('adminNotificationCount');
    
    if (currentUser) {
        const userNotifications = notifications.filter(n => 
            (n.userId === currentUser.id || n.userId === 'all') && !n.read
        );
        
        if (userNotificationCount) {
            userNotificationCount.textContent = userNotifications.length;
            userNotificationCount.style.display = userNotifications.length > 0 ? 'block' : 'none';
        }
    }
    
    // Admin sees all notifications
    const allUnreadNotifications = notifications.filter(n => !n.read);
    if (adminNotificationCount) {
        adminNotificationCount.textContent = allUnreadNotifications.length;
        adminNotificationCount.style.display = allUnreadNotifications.length > 0 ? 'block' : 'none';
    }
}

// Load user notifications
export function loadUserNotifications() {
    const container = document.getElementById('userNotificationsList');
    if (!container || !currentUser) return;
    
    const userNotifications = notifications.filter(n => 
        n.userId === currentUser.id || n.userId === 'all'
    ).sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (userNotifications.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell-slash"></i>
                <p>Aucune notification</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = userNotifications.map(notification => `
        <div class="notification-item ${notification.read ? 'read' : 'unread'}" onclick="markNotificationAsRead(${notification.id})">
            <div class="notification-icon ${notification.type}">
                <i class="fas ${getNotificationIcon(notification.type)}"></i>
            </div>
            <div class="notification-content">
                <h4>${notification.title}</h4>
                <p>${notification.message}</p>
                <small>${notification.date}</small>
            </div>
            ${!notification.read ? '<div class="unread-indicator"></div>' : ''}
        </div>
    `).join('');
}

// Load admin notifications
export function loadAdminNotifications() {
    const container = document.getElementById('adminNotificationsList');
    if (!container) return;
    
    const adminNotifications = notifications.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (adminNotifications.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell-slash"></i>
                <p>Aucune notification</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = adminNotifications.map(notification => `
        <div class="notification-item ${notification.read ? 'read' : 'unread'}" onclick="markNotificationAsRead(${notification.id})">
            <div class="notification-icon ${notification.type}">
                <i class="fas ${getNotificationIcon(notification.type)}"></i>
            </div>
            <div class="notification-content">
                <h4>${notification.title}</h4>
                <p>${notification.message}</p>
                <small>${notification.date} - User ID: ${notification.userId}</small>
            </div>
            ${!notification.read ? '<div class="unread-indicator"></div>' : ''}
        </div>
    `).join('');
}

// Mark notification as read
export function markNotificationAsRead(notificationId) {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.read = true;
        updateNotificationCounts();
        
        // Reload notifications
        if (currentUser) {
            loadUserNotifications();
        }
        loadAdminNotifications();
    }
}

// Mark all notifications as read for current user
export function markAllAsRead() {
    if (!currentUser) return;
    
    notifications.forEach(n => {
        if (n.userId === currentUser.id || n.userId === 'all') {
            n.read = true;
        }
    });
    
    updateNotificationCounts();
    loadUserNotifications();
}

// Clear all notifications for current user
export function clearAllNotifications() {
    if (!currentUser) return;
    
    const userNotificationIds = notifications
        .filter(n => n.userId === currentUser.id || n.userId === 'all')
        .map(n => n.id);
    
    userNotificationIds.forEach(id => {
        const index = notifications.findIndex(n => n.id === id);
        if (index > -1) {
            notifications.splice(index, 1);
        }
    });
    
    updateNotificationCounts();
    loadUserNotifications();
}

// Initialize notification system
export function initializeNotifications() {
    // Create notifications container if it doesn't exist
    if (!document.querySelector('.notifications-container')) {
        const container = document.createElement('div');
        container.className = 'notifications-container';
        document.body.appendChild(container);
    }
    
    // Add CSS for notifications
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notifications-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                max-width: 350px;
            }
            
            .notification {
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                margin-bottom: 10px;
                padding: 16px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                border-left: 4px solid;
            }
            
            .notification.show {
                transform: translateX(0);
            }
            
            .notification-success {
                border-left-color: #28a745;
            }
            
            .notification-error {
                border-left-color: #dc3545;
            }
            
            .notification-warning {
                border-left-color: #ffc107;
            }
            
            .notification-info {
                border-left-color: #17a2b8;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                flex: 1;
            }
            
            .notification-content i {
                margin-right: 10px;
                font-size: 18px;
            }
            
            .notification-success i {
                color: #28a745;
            }
            
            .notification-error i {
                color: #dc3545;
            }
            
            .notification-warning i {
                color: #ffc107;
            }
            
            .notification-info i {
                color: #17a2b8;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: #666;
                cursor: pointer;
                padding: 4px;
                margin-left: 10px;
            }
            
            .notification-close:hover {
                color: #333;
            }
        `;
        document.head.appendChild(style);
    }
    
    updateNotificationCounts();
}

// Export global functions to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.markNotificationAsRead = markNotificationAsRead;
    window.markAllAsRead = markAllAsRead;
    window.clearAllNotifications = clearAllNotifications;
}
