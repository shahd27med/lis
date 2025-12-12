// Main JavaScript for Reception System

document.addEventListener('DOMContentLoaded', function() {
    console.log('Reception System loaded');
    
    // Initialize the system
    initializeSystem();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load initial data
    loadInitialData();
});

// ===== SYSTEM INITIALIZATION =====
function initializeSystem() {
    // Update live time
    updateLiveTime();
    
    // Check user session
    checkUserSession();
    
    // Load user preferences
    loadUserPreferences();
    
    // Setup keyboard shortcuts
    setupKeyboardShortcuts();
    
    // Initialize tooltips
    initializeTooltips();
}

// ===== UPDATE LIVE TIME =====
function updateLiveTime() {
    function update() {
        const now = new Date();
        const timeElement = document.getElementById('live-time');
        
        if (timeElement) {
            const timeString = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
            timeElement.textContent = timeString;
        }
    }
    
    // Update immediately and every second
    update();
    setInterval(update, 1000);
}

// ===== SETUP EVENT LISTENERS =====
function setupEventListeners() {
    // Sidebar toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    
    // Logout button
    const logoutBtn = document.querySelector('.btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', confirmLogout);
    }
    
    // Notification icon
    const notificationIcon = document.querySelector('.notification-icon');
    if (notificationIcon) {
        notificationIcon.addEventListener('click', showNotifications);
    }
    
    // User menu dropdown
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.addEventListener('click', toggleUserMenu);
    }
    
    // Quick action cards
    const actionCards = document.querySelectorAll('.action-card');
    actionCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // Task checkboxes
    const taskCheckboxes = document.querySelectorAll('.task-checkbox input[type="checkbox"]');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const taskItem = this.closest('.task-item');
            if (this.checked) {
                taskItem.style.opacity = '0.6';
                setTimeout(() => {
                    taskItem.style.display = 'none';
                }, 300);
            }
        });
    });
    
    // Task action buttons
    const taskActions = document.querySelectorAll('.task-action');
    taskActions.forEach(button => {
        button.addEventListener('click', function() {
            const taskText = this.closest('.task-item').querySelector('.task-content p').textContent;
            showToast(`Navigating to: ${taskText}`, 'info');
        });
    });
    
    // Time filter buttons
    const timeFilterButtons = document.querySelectorAll('.time-filter button');
    timeFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            timeFilterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update statistics based on selected time period
            updateStatistics(this.textContent.toLowerCase());
        });
    });
    
    // Modal close buttons
    const closeModalButtons = document.querySelectorAll('.close-modal');
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Close modal when clicking outside
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
}

// ===== LOAD INITIAL DATA =====
function loadInitialData() {
    // Load today's statistics
    loadTodayStatistics();
    
    // Load pending tasks
    loadPendingTasks();
    
    // Load recent orders
    loadRecentOrders();
}

// ===== SIDEBAR FUNCTIONS =====
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        
        // Update localStorage
        const isCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebarCollapsed', isCollapsed);
        
        // Update button icon
        const toggleBtn = document.querySelector('.sidebar-toggle i');
        if (toggleBtn) {
            toggleBtn.className = isCollapsed ? 'fas fa-bars' : 'fas fa-times';
        }
    }
}

// ===== USER MENU FUNCTIONS =====
function toggleUserMenu() {
    // In a real app, this would show a dropdown menu
    showToast('User menu would open here', 'info');
}

function confirmLogout() {
    if (confirm('Are you sure you want to logout?')) {
        // In real app, this would clear session and redirect
        showToast('Logging out...', 'info');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
}

// ===== NOTIFICATION FUNCTIONS =====
function showNotifications() {
    // In a real app, this would show notifications panel
    showToast('Notifications panel would open here', 'info');
}

// ===== STATISTICS FUNCTIONS =====
function loadTodayStatistics() {
    // In a real app, this would fetch from API
    const stats = {
        patients: 24,
        orders: 18,
        samples: 15,
        revenue: 2450
    };
    
    // Update UI
    updateStatisticsUI(stats);
}

function updateStatistics(period) {
    console.log(`Updating statistics for: ${period}`);
    
    // Simulate loading
    showToast(`Loading ${period} statistics...`, 'info');
    
    // In real app, fetch data based on period
    setTimeout(() => {
        const stats = {
            patients: Math.floor(Math.random() * 50) + 10,
            orders: Math.floor(Math.random() * 40) + 5,
            samples: Math.floor(Math.random() * 30) + 5,
            revenue: Math.floor(Math.random() * 5000) + 1000
        };
        
        updateStatisticsUI(stats);
        showToast(`${period.charAt(0).toUpperCase() + period.slice(1)} statistics loaded`, 'success');
    }, 1000);
}

function updateStatisticsUI(stats) {
    // Update patient count
    const patientElements = document.querySelectorAll('.stat-item .number');
    if (patientElements[0]) {
        animateNumber(patientElements[0], stats.patients);
    }
    
    // Update other stats in the grid
    const statBoxes = document.querySelectorAll('.stat-box .number');
    if (statBoxes[0]) animateNumber(statBoxes[0], stats.patients);
    if (statBoxes[1]) animateNumber(statBoxes[1], stats.orders);
    if (statBoxes[2]) animateNumber(statBoxes[2], stats.samples);
    if (statBoxes[3]) animateNumber(statBoxes[3], '$' + stats.revenue.toLocaleString());
}

function animateNumber(element, targetValue) {
    const currentValue = parseInt(element.textContent) || 0;
    const increment = targetValue > currentValue ? 1 : -1;
    let current = currentValue;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = current;
        
        if (current === targetValue) {
            clearInterval(timer);
        }
    }, 50);
}

// ===== TASKS FUNCTIONS =====
function loadPendingTasks() {
    // In a real app, this would fetch from API
    const tasks = [
        {
            id: 1,
            title: 'Generate invoice for John Smith',
            patient: 'John Smith (P-1001)',
            time: 'Due in 1 hour',
            priority: 'high'
        },
        {
            id: 2,
            title: 'Receive pending samples',
            patient: 'Waiting at reception',
            time: 'Due today',
            priority: 'medium'
        },
        {
            id: 3,
            title: 'Update patient contact information',
            patient: '5 patients need update',
            time: 'Due this week',
            priority: 'normal'
        }
    ];
    
    // Tasks are already hardcoded in HTML for this demo
}

// ===== ORDERS FUNCTIONS =====
function loadRecentOrders() {
    // Orders are already hardcoded in HTML for this demo
    // In real app, this would fetch from API
}

// ===== KEYBOARD SHORTCUTS =====
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Check if focus is not in an input field
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        // Ctrl + P: Register Patient
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            window.location.href = 'patients/register.html';
        }
        
        // Ctrl + T: New Test Order
        if (e.ctrlKey && e.key === 't') {
            e.preventDefault();
            window.location.href = 'orders/create.html';
        }
        
        // Ctrl + S: Receive Sample
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            window.location.href = 'samples/receive.html';
        }
        
        // Ctrl + I: Generate Invoice
        if (e.ctrlKey && e.key === 'i') {
            e.preventDefault();
            window.location.href = 'billing/create.html';
        }
        
        // Ctrl + F: Find Patient
        if (e.ctrlKey && e.key === 'f') {
            e.preventDefault();
            window.location.href = 'patients/search.html';
        }
        
        // Ctrl + O: View All Orders
        if (e.ctrlKey && e.key === 'o') {
            e.preventDefault();
            window.location.href = 'orders/list.html';
        }
        
        // Escape: Close modals
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (modal.style.display === 'flex') {
                    modal.style.display = 'none';
                }
            });
        }
        
        // F1: Help
        if (e.key === 'F1') {
            e.preventDefault();
            showToast('Help documentation would open here', 'info');
        }
    });
}

// ===== TOOLTIPS =====
function initializeTooltips() {
    // Simple tooltip implementation
    const elementsWithTitle = document.querySelectorAll('[title]');
    
    elementsWithTitle.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const title = this.getAttribute('title');
            if (!title) return;
            
            // Remove existing tooltip
            const existingTooltip = document.querySelector('.custom-tooltip');
            if (existingTooltip) {
                existingTooltip.remove();
            }
            
            // Create tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = title;
            
            // Style tooltip
            tooltip.style.cssText = `
                position: fixed;
                background: #2c3e50;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 0.85rem;
                z-index: 10000;
                pointer-events: none;
                max-width: 300px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            `;
            
            document.body.appendChild(tooltip);
            
            // Position tooltip
            const rect = this.getBoundingClientRect();
            const scrollX = window.scrollX || window.pageXOffset;
            const scrollY = window.scrollY || window.pageYOffset;
            
            tooltip.style.left = (rect.left + scrollX + rect.width/2 - tooltip.offsetWidth/2) + 'px';
            tooltip.style.top = (rect.top + scrollY - tooltip.offsetHeight - 10) + 'px';
            
            // Store reference
            this._tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });
}

// ===== UTILITY FUNCTIONS =====
function checkUserSession() {
    const token = localStorage.getItem('reception_token');
    if (!token) {
        console.warn('No user session found');
        // In real app, redirect to login
        // window.location.href = 'login.html';
    }
}

function loadUserPreferences() {
    const preferences = {
        theme: localStorage.getItem('theme') || 'light',
        sidebarCollapsed: localStorage.getItem('sidebarCollapsed') === 'true',
        notifications: localStorage.getItem('notifications') !== 'false'
    };
    
    // Apply preferences
    if (preferences.sidebarCollapsed) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.add('collapsed');
        }
    }
}

function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Set icon based on type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    
    toast.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
        <button class="toast-close">&times;</button>
    `;
    
    // Add styles if not already present
    if (!document.querySelector('#toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-radius: 8px;
                padding: 15px 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: slideIn 0.3s ease;
                min-width: 300px;
                max-width: 400px;
            }
            
            .toast-info {
                border-left: 4px solid #3498db;
            }
            
            .toast-success {
                border-left: 4px solid #27ae60;
            }
            
            .toast-error {
                border-left: 4px solid #e74c3c;
            }
            
            .toast-warning {
                border-left: 4px solid #f39c12;
            }
            
            .toast i {
                font-size: 20px;
            }
            
            .toast-info i { color: #3498db; }
            .toast-success i { color: #27ae60; }
            .toast-error i { color: #e74c3c; }
            .toast-warning i { color: #f39c12; }
            
            .toast span {
                flex: 1;
            }
            
            .toast-close {
                background: none;
                border: none;
                color: #7f8c8d;
                font-size: 20px;
                cursor: pointer;
                padding: 0;
                line-height: 1;
            }
            
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    // Close button
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

function setupDashboardInteractions() {
    // Add any dashboard-specific interactions here
    console.log('Dashboard interactions initialized');
}

// Export for use in other files
window.ReceptionSystem = {
    showToast,
    updateStatistics,
    toggleSidebar
};