/**
 * Dashboard Management Module
 * Handles user, admin, and agent dashboard functionality
 */

import { 
    currentUser,
    currentUserType,
    users,
    orders,
    reservations,
    payments,
    notifications,
    getUserOrders,
    getUserReservations
} from './state.js';

import { showNotification } from './notifications.js';

// Update user information in UI
export function updateUserInfo() {
    if (currentUser && currentUserType === 'user') {
        const userNameElements = document.querySelectorAll('#userName, .user-name');
        const userStatusElements = document.querySelectorAll('#userStatusDisplay, .user-status');
        const userAvatarElements = document.querySelectorAll('#userAvatar, .user-avatar');
        const profileElements = {
            name: document.getElementById('profileName'),
            email: document.getElementById('profileEmail'),
            status: document.getElementById('profileStatus'),
            avatarLarge: document.getElementById('profileAvatarLarge')
        };
        
        const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
        const initials = `${currentUser.firstName.charAt(0)}${currentUser.lastName.charAt(0)}`.toUpperCase();
        
        userNameElements.forEach(el => el.textContent = fullName);
        userStatusElements.forEach(el => el.textContent = currentUser.status);
        userAvatarElements.forEach(el => el.textContent = initials);
        
        if (profileElements.name) profileElements.name.textContent = fullName;
        if (profileElements.email) profileElements.email.textContent = currentUser.email;
        if (profileElements.status) profileElements.status.textContent = currentUser.status;
        if (profileElements.avatarLarge) profileElements.avatarLarge.textContent = initials;
    }
}

// Load user dashboard
export function loadUserDashboard() {
    updateUserInfo();
    updateUserStats();
    
    // Load default content
    import('./menu.js').then(({ loadMenuForDay }) => {
        loadMenuForDay('lundi');
    });
    
    import('./cart.js').then(({ updateCartDisplay }) => {
        updateCartDisplay();
    });
    
    import('./notifications.js').then(({ loadUserNotifications, updateNotificationCounts }) => {
        loadUserNotifications();
        updateNotificationCounts();
    });
}

// Load admin dashboard
export function loadAdminDashboard() {
    loadAdminStats();
    loadUsers();
    
    import('./notifications.js').then(({ loadAdminNotifications, updateNotificationCounts }) => {
        loadAdminNotifications();
        updateNotificationCounts();
    });
}

// Load agent dashboard
export function loadAgentDashboard() {
    // Agent dashboard functionality
    loadAgentStats();
}

// Update user statistics
export function updateUserStats() {
    if (!currentUser) return;
    
    const userOrders = getUserOrders();
    const userReservations = getUserReservations();
    
    const totalOrders = userOrders.length;
    const totalSpent = userOrders
        .filter(order => order.status === 'paid')
        .reduce((sum, order) => sum + order.price, 0);
    
    const totalOrdersEl = document.getElementById('totalOrders');
    const totalSpentEl = document.getElementById('totalSpent');
    
    if (totalOrdersEl) totalOrdersEl.textContent = totalOrders;
    if (totalSpentEl) totalSpentEl.textContent = totalSpent.toLocaleString();
    
    // Update progress indicators if they exist
    updateProgressIndicators({
        orders: totalOrders,
        spent: totalSpent,
        reservations: userReservations.length
    });
}

// Load admin statistics
export function loadAdminStats() {
    const stats = {
        totalUsers: users.length,
        totalOrders: orders.length,
        totalReservations: reservations.length,
        totalRevenue: payments
            .filter(p => p.status === 'confirmed')
            .reduce((sum, p) => sum + p.amount, 0),
        pendingOrders: orders.filter(o => o.status === 'pending').length,
        confirmedReservations: reservations.filter(r => r.status === 'confirmed').length
    };
    
    updateAdminStatsDisplay(stats);
    
    // Load charts if available
    loadAdminCharts(stats);
}

// Load agent statistics
export function loadAgentStats() {
    // Similar to admin but with limited scope
    const stats = {
        todayOrders: orders.filter(o => isToday(new Date(o.date))).length,
        todayReservations: reservations.filter(r => isToday(new Date(r.date))).length,
        pendingTasks: orders.filter(o => o.status === 'pending').length + 
                     reservations.filter(r => r.status === 'pending').length
    };
    
    updateAgentStatsDisplay(stats);
}

// Load users for admin
export function loadUsers() {
    const container = document.getElementById('usersTable');
    if (!container) return;
    
    const tableHeader = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Statut</th>
                <th>Date d'inscription</th>
                <th>Vérifié</th>
                <th>Actions</th>
            </tr>
        </thead>
    `;
    
    const tableBody = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName} ${user.lastName}</td>
            <td>${user.email}</td>
            <td><span class="status-badge ${user.status.toLowerCase()}">${user.status}</span></td>
            <td>${user.joinDate}</td>
            <td><span class="status-badge ${user.verified ? 'verified' : 'pending'}">${user.verified ? 'Oui' : 'Non'}</span></td>
            <td>
                <button class="btn-sm btn-primary" onclick="viewUserDetails(${user.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-sm btn-secondary" onclick="editUser(${user.id})">
                    <i class="fas fa-edit"></i>
                </button>
                ${!user.verified ? `<button class="btn-sm btn-success" onclick="verifyUser(${user.id})">
                    <i class="fas fa-check"></i>
                </button>` : ''}
            </td>
        </tr>
    `).join('');
    
    container.innerHTML = tableHeader + '<tbody>' + tableBody + '</tbody>';
}

// Switch between dashboards
export function switchDashboard(dashboardType) {
    const dashboards = {
        'user': 'userDashboard',
        'admin': 'adminDashboard', 
        'agent': 'agentDashboard'
    };
    
    // Hide all dashboards
    Object.values(dashboards).forEach(dashboardId => {
        const dashboard = document.getElementById(dashboardId);
        if (dashboard) {
            dashboard.style.display = 'none';
        }
    });
    
    // Show selected dashboard
    const targetDashboard = document.getElementById(dashboards[dashboardType]);
    if (targetDashboard) {
        targetDashboard.style.display = 'block';
        
        // Load appropriate data
        switch(dashboardType) {
            case 'user':
                loadUserDashboard();
                break;
            case 'admin':
                loadAdminDashboard();
                break;
            case 'agent':
                loadAgentDashboard();
                break;
        }
    }
    
    // Update dashboard switcher buttons
    document.querySelectorAll('.dashboard-switch-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`.dashboard-switch-btn[onclick*="${dashboardType}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// Helper functions
function updateAdminStatsDisplay(stats) {
    const statsContainer = document.querySelector('.stats-grid');
    if (!statsContainer) return;
    
    statsContainer.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-users"></i>
            </div>
            <div class="stat-content">
                <h3>${stats.totalUsers}</h3>
                <p>Utilisateurs</p>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-shopping-bag"></i>
            </div>
            <div class="stat-content">
                <h3>${stats.totalOrders}</h3>
                <p>Commandes</p>
                <small>${stats.pendingOrders} en attente</small>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-calendar-check"></i>
            </div>
            <div class="stat-content">
                <h3>${stats.totalReservations}</h3>
                <p>Réservations</p>
                <small>${stats.confirmedReservations} confirmées</small>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-money-bill-wave"></i>
            </div>
            <div class="stat-content">
                <h3>${stats.totalRevenue.toLocaleString()} FCFA</h3>
                <p>Revenus</p>
            </div>
        </div>
    `;
}

function updateAgentStatsDisplay(stats) {
    const statsContainer = document.querySelector('#agentDashboard .stats-grid');
    if (!statsContainer) return;
    
    statsContainer.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-clipboard-list"></i>
            </div>
            <div class="stat-content">
                <h3>${stats.todayOrders}</h3>
                <p>Commandes aujourd'hui</p>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-calendar"></i>
            </div>
            <div class="stat-content">
                <h3>${stats.todayReservations}</h3>
                <p>Réservations aujourd'hui</p>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-tasks"></i>
            </div>
            <div class="stat-content">
                <h3>${stats.pendingTasks}</h3>
                <p>Tâches en attente</p>
            </div>
        </div>
    `;
}

function updateProgressIndicators(data) {
    // Update progress bars or indicators
    const indicators = {
        ordersProgress: document.getElementById('ordersProgress'),
        spentProgress: document.getElementById('spentProgress'),
        reservationsProgress: document.getElementById('reservationsProgress')
    };
    
    Object.entries(indicators).forEach(([key, element]) => {
        if (element) {
            const value = data[key.replace('Progress', '')];
            const maxValue = getMaxValueForIndicator(key);
            const percentage = Math.min((value / maxValue) * 100, 100);
            element.style.width = `${percentage}%`;
        }
    });
}

function loadAdminCharts(stats) {
    // Load Chart.js charts if available
    const chartContainer = document.querySelector('.charts-grid');
    if (!chartContainer || typeof Chart === 'undefined') return;
    
    // Create revenue chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: getLast7Days(),
                datasets: [{
                    label: 'Revenus (FCFA)',
                    data: getRevenueData(),
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Create orders chart
    const ordersCtx = document.getElementById('ordersChart');
    if (ordersCtx) {
        new Chart(ordersCtx, {
            type: 'bar',
            data: {
                labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
                datasets: [{
                    label: 'Commandes par jour',
                    data: getOrdersByDay(),
                    backgroundColor: '#10B981'
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// User management functions
export function viewUserDetails(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) {
        showNotification('Utilisateur introuvable', 'error');
        return;
    }
    
    const userOrders = orders.filter(o => o.userId === userId);
    const userReservations = reservations.filter(r => r.userId === userId);
    
    showNotification(`Détails: ${user.firstName} ${user.lastName} - ${userOrders.length} commandes, ${userReservations.length} réservations`, 'info');
}

export function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) {
        showNotification('Utilisateur introuvable', 'error');
        return;
    }
    
    // This would open an edit modal
    showNotification(`Édition de ${user.firstName} ${user.lastName} (fonctionnalité à implémenter)`, 'info');
}

export function verifyUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) {
        showNotification('Utilisateur introuvable', 'error');
        return;
    }
    
    user.verified = true;
    loadUsers();
    showNotification(`Utilisateur ${user.firstName} ${user.lastName} vérifié avec succès`, 'success');
}

// Helper utility functions
function isToday(date) {
    const today = new Date();
    return date.toDateString() === today.toDateString();
}

function getMaxValueForIndicator(indicator) {
    // Define maximum values for progress indicators
    const maxValues = {
        ordersProgress: 100,
        spentProgress: 50000,
        reservationsProgress: 50
    };
    return maxValues[indicator] || 100;
}

function getLast7Days() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date.toLocaleDateString('fr-FR', { weekday: 'short' }));
    }
    return days;
}

function getRevenueData() {
    // Mock revenue data for last 7 days
    return [15000, 23000, 18000, 34000, 41000, 29000, 37000];
}

function getOrdersByDay() {
    // Mock orders data by day of week
    return [45, 38, 52, 41, 48, 35, 29];
}

// Initialize dashboard module
export function initializeDashboard() {
    // Set up real-time updates
    setInterval(() => {
        if (currentUser && currentUserType === 'user') {
            updateUserStats();
        }
    }, 30000); // Update every 30 seconds
}

// Export global functions to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.switchDashboard = switchDashboard;
    window.viewUserDetails = viewUserDetails;
    window.editUser = editUser;
    window.verifyUser = verifyUser;
}
