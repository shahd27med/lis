// Orders List JavaScript Module

// ===== ORDERS LIST INITIALIZATION =====
let ordersData = [];
let filteredOrders = [];
let currentPage = 1;
let pageSize = 25;
let totalOrders = 0;
let selectedOrders = new Set();
let currentStatusFilter = 'all';

function initializeOrdersList() {
    console.log('Orders List initialized');
    
    // Load sample orders data
    loadOrdersData();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize filters
    initializeFilters();
    
    // Initialize table
    renderOrdersTable();
    
    // Update statistics
    updateStatistics();
    
    // Set today's date as default
    setDefaultDates();
}

function loadOrdersData() {
    // Sample orders data
    ordersData = [
        {
            id: 'ORD-2024-001',
            patient: {
                id: 'P-1001',
                name: 'John Smith',
                initials: 'JS'
            },
            tests: ['CBC', 'Lipid Profile'],
            status: 'pending',
            priority: 'normal',
            physician: 'Dr. John Smith',
            orderDate: '2024-03-15T09:30:00',
            amount: 110.00,
            sampleType: 'Blood',
            collectionTime: '2024-03-15T10:00:00',
            clinicalNotes: 'Routine checkup',
            createdBy: 'Sarah Johnson'
        },
        {
            id: 'ORD-2024-002',
            patient: {
                id: 'P-1002',
                name: 'Maria Garcia',
                initials: 'MG'
            },
            tests: ['Liver Function', 'Glucose'],
            status: 'processing',
            priority: 'urgent',
            physician: 'Dr. Sarah Johnson',
            orderDate: '2024-03-15T10:15:00',
            amount: 110.00,
            sampleType: 'Blood',
            collectionTime: '2024-03-15T10:30:00',
            clinicalNotes: 'Follow-up for elevated enzymes',
            createdBy: 'Sarah Johnson'
        },
        {
            id: 'ORD-2024-003',
            patient: {
                id: 'P-1003',
                name: 'Robert Kim',
                initials: 'RK'
            },
            tests: ['CBC', 'Thyroid Panel', 'Urinalysis'],
            status: 'collected',
            priority: 'normal',
            physician: 'Dr. Michael Williams',
            orderDate: '2024-03-15T08:45:00',
            amount: 200.00,
            sampleType: 'Blood & Urine',
            collectionTime: '2024-03-15T09:15:00',
            clinicalNotes: 'Annual physical exam',
            createdBy: 'Sarah Johnson'
        },
        {
            id: 'ORD-2024-004',
            patient: {
                id: 'P-1004',
                name: 'Sarah Johnson',
                initials: 'SJ'
            },
            tests: ['CBC'],
            status: 'completed',
            priority: 'normal',
            physician: 'Dr. John Smith',
            orderDate: '2024-03-14T14:30:00',
            amount: 45.00,
            sampleType: 'Blood',
            collectionTime: '2024-03-14T15:00:00',
            clinicalNotes: 'Pre-employment screening',
            createdBy: 'Sarah Johnson',
            completedDate: '2024-03-15T09:00:00'
        },
        {
            id: 'ORD-2024-005',
            patient: {
                id: 'P-1005',
                name: 'David Wilson',
                initials: 'DW'
            },
            tests: ['Comprehensive Metabolic Panel'],
            status: 'cancelled',
            priority: 'stat',
            physician: 'Self',
            orderDate: '2024-03-14T16:45:00',
            amount: 85.00,
            sampleType: 'Blood',
            collectionTime: null,
            clinicalNotes: 'Patient requested cancellation',
            createdBy: 'Sarah Johnson',
            cancelledDate: '2024-03-14T17:30:00',
            cancellationReason: 'Patient decision'
        },
        {
            id: 'ORD-2024-006',
            patient: {
                id: 'P-1006',
                name: 'Lisa Wang',
                initials: 'LW'
            },
            tests: ['Culture & Sensitivity'],
            status: 'processing',
            priority: 'urgent',
            physician: 'Dr. Sarah Johnson',
            orderDate: '2024-03-15T11:30:00',
            amount: 95.00,
            sampleType: 'Urine',
            collectionTime: '2024-03-15T12:00:00',
            clinicalNotes: 'UTI symptoms',
            createdBy: 'Sarah Johnson'
        },
        {
            id: 'ORD-2024-007',
            patient: {
                id: 'P-1001',
                name: 'John Smith',
                initials: 'JS'
            },
            tests: ['Hemoglobin A1c'],
            status: 'pending',
            priority: 'normal',
            physician: 'Dr. John Smith',
            orderDate: '2024-03-15T13:15:00',
            amount: 55.00,
            sampleType: 'Blood',
            collectionTime: null,
            clinicalNotes: 'Diabetes monitoring',
            createdBy: 'Sarah Johnson'
        },
        {
            id: 'ORD-2024-008',
            patient: {
                id: 'P-1007',
                name: 'Michael Chen',
                initials: 'MC'
            },
            tests: ['Lipid Profile', 'Liver Function', 'Glucose'],
            status: 'completed',
            priority: 'normal',
            physician: 'Dr. Michael Williams',
            orderDate: '2024-03-14T10:00:00',
            amount: 175.00,
            sampleType: 'Blood',
            collectionTime: '2024-03-14T10:30:00',
            clinicalNotes: 'Cardiac risk assessment',
            createdBy: 'Sarah Johnson',
            completedDate: '2024-03-15T08:30:00'
        }
    ];
    
    // Add more sample orders
    for (let i = 9; i <= 65; i++) {
        const statuses = ['pending', 'processing', 'collected', 'completed', 'cancelled'];
        const priorities = ['normal', 'urgent', 'stat'];
        const physicians = ['Dr. John Smith', 'Dr. Sarah Johnson', 'Dr. Michael Williams', 'Self'];
        const testsList = [
            ['CBC'],
            ['Lipid Profile'],
            ['Liver Function'],
            ['Thyroid Panel'],
            ['Urinalysis'],
            ['CBC', 'Lipid Profile'],
            ['Liver Function', 'Glucose'],
            ['Comprehensive Metabolic Panel']
        ];
        
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const priority = priorities[Math.floor(Math.random() * priorities.length)];
        const physician = physicians[Math.floor(Math.random() * physicians.length)];
        const tests = testsList[Math.floor(Math.random() * testsList.length)];
        
        // Generate random date within last 30 days
        const orderDate = new Date();
        orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 30));
        orderDate.setHours(Math.floor(Math.random() * 8) + 8, Math.floor(Math.random() * 60));
        
        // Calculate amount based on tests
        let amount = 0;
        tests.forEach(test => {
            const testData = getTestPrice(test);
            amount += testData.price;
        });
        
        // Add priority surcharge
        if (priority === 'urgent') amount *= 1.2;
        if (priority === 'stat') amount *= 1.5;
        
        ordersData.push({
            id: `ORD-2024-${i.toString().padStart(3, '0')}`,
            patient: {
                id: `P-${1000 + i}`,
                name: `Patient ${i}`,
                initials: `P${i}`
            },
            tests: tests,
            status: status,
            priority: priority,
            physician: physician,
            orderDate: orderDate.toISOString(),
            amount: parseFloat(amount.toFixed(2)),
            sampleType: 'Blood',
            collectionTime: status !== 'pending' ? new Date(orderDate.getTime() + 30 * 60000).toISOString() : null,
            clinicalNotes: 'Routine testing',
            createdBy: 'Sarah Johnson'
        });
    }
    
    // Sort by date (newest first)
    ordersData.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    
    // Initialize filtered orders
    filteredOrders = [...ordersData];
    totalOrders = ordersData.length;
}

function getTestPrice(testName) {
    const testPrices = {
        'CBC': 45.00,
        'Lipid Profile': 65.00,
        'Liver Function': 85.00,
        'Thyroid Panel': 120.00,
        'Urinalysis': 35.00,
        'Glucose': 25.00,
        'Hemoglobin A1c': 55.00,
        'Comprehensive Metabolic Panel': 150.00,
        'Culture & Sensitivity': 95.00
    };
    
    return {
        name: testName,
        price: testPrices[testName] || 50.00
    };
}

// ===== EVENT LISTENERS =====
function initializeEventListeners() {
    // Search input
    const searchInput = document.getElementById('orderSearch');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(searchOrders, 300));
    }
    
    // Filter selects
    const filterSelects = ['statusFilter', 'priorityFilter', 'physicianFilter', 'categoryFilter'];
    filterSelects.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', applyFilters);
        }
    });
    
    // Date inputs
    const dateInputs = ['dateFrom', 'dateTo'];
    dateInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', applyFilters);
        }
    });
    
    // View mode
    const viewMode = document.getElementById('viewMode');
    if (viewMode) {
        viewMode.addEventListener('change', applyFilters);
    }
    
    // Select all checkboxes
    const selectAllHeader = document.getElementById('selectAllHeader');
    const selectAllOrders = document.getElementById('selectAllOrders');
    
    if (selectAllHeader) {
        selectAllHeader.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.order-checkbox');
            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
                updateSelectedOrder(checkbox.value, checkbox.checked);
            });
            updateSelectAllState();
        });
    }
    
    if (selectAllOrders) {
        selectAllOrders.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.order-checkbox');
            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
                updateSelectedOrder(checkbox.value, checkbox.checked);
            });
            updateSelectAllState();
        });
    }
    
    // Bulk action
    const bulkAction = document.getElementById('bulkAction');
    if (bulkAction) {
        bulkAction.addEventListener('change', function() {
            if (this.value && selectedOrders.size > 0) {
                applyBulkAction();
            }
        });
    }
    
    // Modal close buttons
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Click outside modal to close
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
}

// ===== FILTERS =====
function initializeFilters() {
    // Set default dates (last 30 days)
    const today = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(today.getDate() - 30);
    
    document.getElementById('dateFrom').value = thirtyDaysAgo.toISOString().split('T')[0];
    document.getElementById('dateTo').value = today.toISOString().split('T')[0];
}

function setDefaultDates() {
    const today = new Date();
    const dateTo = document.getElementById('dateTo');
    if (dateTo) {
        dateTo.value = today.toISOString().split('T')[0];
        dateTo.max = today.toISOString().split('T')[0];
    }
}

function filterByStatus(status) {
    currentStatusFilter = status;
    
    // Update active tab
    document.querySelectorAll('.status-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`.status-tab[onclick*="${status}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Apply status filter
    applyFilters();
}

function applyFilters() {
    let filtered = [...ordersData];
    
    // Apply status filter from tabs
    if (currentStatusFilter !== 'all') {
        if (currentStatusFilter === 'today') {
            const today = new Date().toISOString().split('T')[0];
            filtered = filtered.filter(order => 
                order.orderDate.split('T')[0] === today
            );
        } else {
            filtered = filtered.filter(order => order.status === currentStatusFilter);
        }
    }
    
    // Apply search filter
    const searchTerm = document.getElementById('orderSearch').value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(order => 
            order.id.toLowerCase().includes(searchTerm) ||
            order.patient.name.toLowerCase().includes(searchTerm) ||
            order.tests.some(test => test.toLowerCase().includes(searchTerm)) ||
            order.patient.id.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply status filter from dropdown
    const statusFilter = document.getElementById('statusFilter').value;
    if (statusFilter) {
        filtered = filtered.filter(order => order.status === statusFilter);
    }
    
    // Apply priority filter
    const priorityFilter = document.getElementById('priorityFilter').value;
    if (priorityFilter) {
        filtered = filtered.filter(order => order.priority === priorityFilter);
    }
    
    // Apply physician filter
    const physicianFilter = document.getElementById('physicianFilter').value;
    if (physicianFilter) {
        filtered = filtered.filter(order => {
            if (physicianFilter === 'dr_smith') return order.physician === 'Dr. John Smith';
            if (physicianFilter === 'dr_johnson') return order.physician === 'Dr. Sarah Johnson';
            if (physicianFilter === 'dr_williams') return order.physician === 'Dr. Michael Williams';
            return true;
        });
    }
    
    // Apply date range filter
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;
    
    if (dateFrom) {
        const fromDate = new Date(dateFrom);
        filtered = filtered.filter(order => new Date(order.orderDate) >= fromDate);
    }
    
    if (dateTo) {
        const toDate = new Date(dateTo + 'T23:59:59');
        filtered = filtered.filter(order => new Date(order.orderDate) <= toDate);
    }
    
    // Apply view mode filter
    const viewMode = document.getElementById('viewMode').value;
    if (viewMode === 'my') {
        filtered = filtered.filter(order => order.createdBy === 'Sarah Johnson');
    } else if (viewMode === 'today') {
        const today = new Date().toISOString().split('T')[0];
        filtered = filtered.filter(order => order.orderDate.split('T')[0] === today);
    } else if (viewMode === 'week') {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        filtered = filtered.filter(order => new Date(order.orderDate) >= oneWeekAgo);
    }
    
    // Apply category filter
    const categoryFilter = document.getElementById('categoryFilter').value;
    if (categoryFilter) {
        filtered = filtered.filter(order => {
            // Simplified category matching
            if (categoryFilter === 'hematology') {
                return order.tests.some(test => 
                    test.includes('CBC') || test.includes('Hemoglobin')
                );
            }
            if (categoryFilter === 'chemistry') {
                return order.tests.some(test => 
                    test.includes('Lipid') || test.includes('Liver') || test.includes('Glucose')
                );
            }
            if (categoryFilter === 'microbiology') {
                return order.tests.some(test => 
                    test.includes('Culture')
                );
            }
            if (categoryFilter === 'hormones') {
                return order.tests.some(test => 
                    test.includes('Thyroid')
                );
            }
            return true;
        });
    }
    
    // Update filtered orders
    filteredOrders = filtered;
    totalOrders = filtered.length;
    currentPage = 1;
    
    // Render table
    renderOrdersTable();
    
    // Update statistics
    updateStatistics();
    
    // Update pagination info
    updatePaginationInfo();
}

function resetFilters() {
    // Reset all filter inputs
    document.getElementById('orderSearch').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('priorityFilter').value = '';
    document.getElementById('physicianFilter').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('viewMode').value = 'all';
    
    // Reset date range to default
    const today = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(today.getDate() - 30);
    
    document.getElementById('dateFrom').value = thirtyDaysAgo.toISOString().split('T')[0];
    document.getElementById('dateTo').value = today.toISOString().split('T')[0];
    
    // Reset status tabs
    currentStatusFilter = 'all';
    document.querySelectorAll('.status-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector('.status-tab[onclick*="all"]').classList.add('active');
    
    // Apply filters
    applyFilters();
    
    showToast('Filters reset successfully', 'success');
}

function searchOrders() {
    applyFilters();
}

// ===== TABLE RENDERING =====
function renderOrdersTable() {
    const tableBody = document.getElementById('ordersTableBody');
    const emptyState = document.getElementById('emptyState');
    
    if (!tableBody) return;
    
    // Clear table
    tableBody.innerHTML = '';
    
    if (filteredOrders.length === 0) {
        // Show empty state
        tableBody.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    // Hide empty state
    tableBody.style.display = 'table-row-group';
    emptyState.style.display = 'none';
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, filteredOrders.length);
    const pageOrders = filteredOrders.slice(startIndex, endIndex);
    
    // Render orders
    pageOrders.forEach(order => {
        const row = document.createElement('tr');
        row.dataset.orderId = order.id;
        
        // Format order date
        const orderDate = new Date(order.orderDate);
        const formattedDate = orderDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
        const formattedTime = orderDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // Format tests as tags
        const testsHTML = order.tests.map(test => 
            `<span class="test-tag">${test}</span>`
        ).join('');
        
        // Get status badge
        const statusText = getStatusText(order.status);
        const statusClass = `status-${order.status}`;
        
        // Get priority badge
        const priorityText = getPriorityText(order.priority);
        const priorityClass = `priority-${order.priority}`;
        
        // Check if order is selected
        const isSelected = selectedOrders.has(order.id);
        
        row.innerHTML = `
            <td>
                <input type="checkbox" class="order-checkbox" value="${order.id}" ${isSelected ? 'checked' : ''} onchange="updateSelectedOrder('${order.id}', this.checked)">
            </td>
            <td>
                <span class="order-id-cell" onclick="viewOrderDetails('${order.id}')">${order.id}</span>
            </td>
            <td>
                <div class="patient-cell">
                    <div class="patient-avatar-table">${order.patient.initials}</div>
                    <div class="patient-info">
                        <span class="patient-name">${order.patient.name}</span>
                        <span class="patient-id">${order.patient.id}</span>
                    </div>
                </div>
            </td>
            <td class="tests-cell">
                <div class="test-tags">${testsHTML}</div>
            </td>
            <td>
                <span class="status-badge-order ${statusClass}">${statusText}</span>
            </td>
            <td>
                <span class="priority-badge-order ${priorityClass}">${priorityText}</span>
            </td>
            <td>${order.physician}</td>
            <td>
                <div>${formattedDate}</div>
                <div style="font-size: 0.85rem; color: #7f8c8d;">${formattedTime}</div>
            </td>
            <td class="amount-cell">$${order.amount.toFixed(2)}</td>
            <td>
                <div class="action-cell">
                    <button class="action-btn-table view" title="View Details" onclick="viewOrderDetails('${order.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn-table edit" title="Edit Order" onclick="editOrder('${order.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn-table print" title="Print Order" onclick="printSingleOrder('${order.id}')">
                        <i class="fas fa-print"></i>
                    </button>
                    ${order.status !== 'cancelled' && order.status !== 'completed' ? `
                        <button class="action-btn-table cancel" title="Cancel Order" onclick="cancelOrder('${order.id}')">
                            <i class="fas fa-times"></i>
                        </button>
                    ` : ''}
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // Update pagination controls
    updatePaginationControls();
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'Pending',
        'processing': 'Processing',
        'collected': 'Sample Collected',
        'completed': 'Completed',
        'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
}

function getPriorityText(priority) {
    const priorityMap = {
        'normal': 'Normal',
        'urgent': 'Urgent',
        'stat': 'STAT'
    };
    return priorityMap[priority] || priority;
}

// ===== SELECTION MANAGEMENT =====
function updateSelectedOrder(orderId, isSelected) {
    if (isSelected) {
        selectedOrders.add(orderId);
    } else {
        selectedOrders.delete(orderId);
    }
    
    updateSelectAllState();
}

function updateSelectAllState() {
    const selectAllHeader = document.getElementById('selectAllHeader');
    const selectAllOrders = document.getElementById('selectAllOrders');
    const checkboxes = document.querySelectorAll('.order-checkbox');
    
    const checkedCount = document.querySelectorAll('.order-checkbox:checked').length;
    const totalCount = checkboxes.length;
    
    if (selectAllHeader) {
        selectAllHeader.checked = checkedCount > 0 && checkedCount === totalCount;
        selectAllHeader.indeterminate = checkedCount > 0 && checkedCount < totalCount;
    }
    
    if (selectAllOrders) {
        selectAllOrders.checked = checkedCount > 0 && checkedCount === totalCount;
        selectAllOrders.indeterminate = checkedCount > 0 && checkedCount < totalCount;
    }
}

// ===== BULK ACTIONS =====
function applyBulkAction() {
    const action = document.getElementById('bulkAction').value;
    
    if (selectedOrders.size === 0) {
        showToast('Please select orders first', 'warning');
        return;
    }
    
    if (!action) {
        showToast('Please select a bulk action', 'warning');
        return;
    }
    
    switch(action) {
        case 'print':
            printSelectedOrders();
            break;
        case 'status':
            showUpdateStatusModal();
            break;
        case 'assign':
            assignToTechnician();
            break;
        case 'cancel':
            cancelSelectedOrders();
            break;
    }
    
    // Reset bulk action dropdown
    document.getElementById('bulkAction').value = '';
}

function printSelectedOrders() {
    const orderIds = Array.from(selectedOrders);
    showToast(`Printing ${orderIds.length} selected orders...`, 'info');
    
    // In real app, generate printable documents
    setTimeout(() => {
        showToast('Orders sent to printer successfully', 'success');
        clearSelection();
    }, 1500);
}

function showUpdateStatusModal() {
    const modal = document.getElementById('updateStatusModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeUpdateStatusModal() {
    const modal = document.getElementById('updateStatusModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function confirmStatusUpdate() {
    const newStatus = document.getElementById('newOrderStatus').value;
    const notes = document.getElementById('statusNotes').value;
    
    if (!newStatus) {
        showToast('Please select a status', 'warning');
        return;
    }
    
    const orderIds = Array.from(selectedOrders);
    
    // Update orders in data
    orderIds.forEach(orderId => {
        const order = ordersData.find(o => o.id === orderId);
        if (order) {
            order.status = newStatus;
            
            // Add status history
            if (!order.statusHistory) {
                order.statusHistory = [];
            }
            
            order.statusHistory.push({
                status: newStatus,
                changedBy: 'Sarah Johnson',
                changedAt: new Date().toISOString(),
                notes: notes
            });
        }
    });
    
    // Update filtered orders
    applyFilters();
    
    // Close modal
    closeUpdateStatusModal();
    
    // Show success message
    showToast(`Updated ${orderIds.length} orders to ${getStatusText(newStatus)}`, 'success');
    
    // Clear selection
    clearSelection();
    
    // Reset form
    document.getElementById('newOrderStatus').value = '';
    document.getElementById('statusNotes').value = '';
}

function assignToTechnician() {
    // In real app, show technician assignment dialog
    const orderIds = Array.from(selectedOrders);
    showToast(`Would assign ${orderIds.length} orders to technician`, 'info');
    
    // Simulate assignment
    setTimeout(() => {
        showToast('Orders assigned successfully', 'success');
        clearSelection();
    }, 1000);
}

function cancelSelectedOrders() {
    const orderIds = Array.from(selectedOrders);
    
    if (confirm(`Are you sure you want to cancel ${orderIds.length} selected orders?`)) {
        // Update orders in data
        orderIds.forEach(orderId => {
            const order = ordersData.find(o => o.id === orderId);
            if (order && order.status !== 'cancelled' && order.status !== 'completed') {
                order.status = 'cancelled';
                order.cancelledDate = new Date().toISOString();
                order.cancellationReason = 'Bulk cancellation by reception';
            }
        });
        
        // Update filtered orders
        applyFilters();
        
        // Show success message
        showToast(`Cancelled ${orderIds.length} orders`, 'success');
        
        // Clear selection
        clearSelection();
    }
}

function clearSelection() {
    selectedOrders.clear();
    
    // Update checkboxes
    document.querySelectorAll('.order-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    updateSelectAllState();
}

// ===== ORDER ACTIONS =====
function viewOrderDetails(orderId) {
    const order = ordersData.find(o => o.id === orderId);
    if (!order) return;
    
    const modal = document.getElementById('orderDetailsModal');
    const content = document.getElementById('orderDetailsContent');
    
    if (!modal || !content) return;
    
    // Format dates
    const orderDate = new Date(order.orderDate);
    const formattedOrderDate = orderDate.toLocaleString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const collectionTime = order.collectionTime ? new Date(order.collectionTime).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }) : 'Not collected yet';
    
    // Build order details HTML
    let detailsHTML = `
        <div class="order-details-view">
            <div class="detail-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 25px; padding-bottom: 15px; border-bottom: 1px solid #eee;">
                <div>
                    <h3 style="color: #2c3e50; margin-bottom: 5px;">${order.id}</h3>
                    <div style="display: flex; gap: 15px; align-items: center;">
                        <span class="status-badge-order status-${order.status}" style="font-size: 1rem;">${getStatusText(order.status)}</span>
                        <span class="priority-badge-order priority-${order.priority}">${getPriorityText(order.priority)}</span>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: #27ae60;">$${order.amount.toFixed(2)}</div>
                    <div style="color: #7f8c8d; font-size: 0.9rem;">Order Date: ${formattedOrderDate}</div>
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px;">
                <div>
                    <h4 style="color: #2c3e50; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-user-injured"></i> Patient Information
                    </h4>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
                        <div style="font-weight: 600; font-size: 1.2rem; margin-bottom: 10px;">${order.patient.name}</div>
                        <div style="color: #3498db; margin-bottom: 15px;">${order.patient.id}</div>
                        <button class="btn btn-sm btn-primary" onclick="window.location.href='../patients/profile.html?id=${order.patient.id}'">
                            <i class="fas fa-external-link-alt"></i> View Patient Profile
                        </button>
                    </div>
                </div>
                
                <div>
                    <h4 style="color: #2c3e50; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-user-md"></i> Order Information
                    </h4>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
                        <div style="margin-bottom: 10px;">
                            <span style="font-weight: 600;">Ordering Physician:</span>
                            <span style="margin-left: 10px;">${order.physician}</span>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <span style="font-weight: 600;">Sample Type:</span>
                            <span style="margin-left: 10px;">${order.sampleType}</span>
                        </div>
                        <div>
                            <span style="font-weight: 600;">Collection Time:</span>
                            <span style="margin-left: 10px;">${collectionTime}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 30px;">
                <h4 style="color: #2c3e50; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-flask"></i> Tests Requested
                </h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">
    `;
    
    // Add tests
    order.tests.forEach(test => {
        const testData = getTestPrice(test);
        detailsHTML += `
            <div style="background: white; border: 1px solid #dee2e6; border-radius: 8px; padding: 15px;">
                <div style="font-weight: 600; margin-bottom: 8px;">${test}</div>
                <div style="color: #7f8c8d; font-size: 0.9rem; margin-bottom: 10px;">${testData.name}</div>
                <div style="font-weight: 600; color: #27ae60;">$${testData.price.toFixed(2)}</div>
            </div>
        `;
    });
    
    detailsHTML += `
                </div>
            </div>
            
            <div style="margin-bottom: 30px;">
                <h4 style="color: #2c3e50; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-sticky-note"></i> Clinical Notes
                </h4>
                <div style="background: white; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px; min-height: 100px;">
                    ${order.clinicalNotes || 'No clinical notes provided.'}
                </div>
            </div>
    `;
    
    // Add status history if available
    if (order.statusHistory && order.statusHistory.length > 0) {
        detailsHTML += `
            <div>
                <h4 style="color: #2c3e50; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-history"></i> Status History
                </h4>
                <div style="background: white; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px;">
                    <div style="display: flex; flex-direction: column; gap: 15px;">
        `;
        
        order.statusHistory.forEach(history => {
            const historyDate = new Date(history.changedAt);
            const formattedHistoryDate = historyDate.toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            detailsHTML += `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div>
                        <span style="font-weight: 600;">${getStatusText(history.status)}</span>
                        <div style="font-size: 0.9rem; color: #7f8c8d; margin-top: 5px;">
                            Changed by ${history.changedBy}
                            ${history.notes ? `<br>Notes: ${history.notes}` : ''}
                        </div>
                    </div>
                    <div style="color: #7f8c8d; font-size: 0.9rem;">
                        ${formattedHistoryDate}
                    </div>
                </div>
            `;
        });
        
        detailsHTML += `
                    </div>
                </div>
            </div>
        `;
    }
    
    detailsHTML += `</div>`;
    
    content.innerHTML = detailsHTML;
    
    // Show modal
    modal.style.display = 'flex';
}

function closeOrderDetails() {
    const modal = document.getElementById('orderDetailsModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function printOrderDetails() {
    showToast('Order details sent to printer', 'info');
    
    // In real app, generate printable order details
    setTimeout(() => {
        showToast('Order details printed successfully', 'success');
    }, 1000);
}

function editOrder(orderId) {
    // In real app, redirect to edit page
    showToast(`Would edit order ${orderId}`, 'info');
    // window.location.href = `edit.html?id=${orderId}`;
}

function printSingleOrder(orderId) {
    const order = ordersData.find(o => o.id === orderId);
    if (!order) return;
    
    showToast(`Printing order ${orderId}...`, 'info');
    
    // In real app, generate printable order
    setTimeout(() => {
        showToast('Order printed successfully', 'success');
    }, 1000);
}

function cancelOrder(orderId) {
    const order = ordersData.find(o => o.id === orderId);
    if (!order) return;
    
    if (order.status === 'cancelled') {
        showToast('Order is already cancelled', 'warning');
        return;
    }
    
    if (order.status === 'completed') {
        showToast('Cannot cancel completed order', 'error');
        return;
    }
    
    if (confirm(`Are you sure you want to cancel order ${orderId}?`)) {
        // Update order status
        order.status = 'cancelled';
        order.cancelledDate = new Date().toISOString();
        order.cancellationReason = 'Cancelled by reception';
        
        // Add to status history
        if (!order.statusHistory) {
            order.statusHistory = [];
        }
        
        order.statusHistory.push({
            status: 'cancelled',
            changedBy: 'Sarah Johnson',
            changedAt: new Date().toISOString(),
            notes: 'Order cancelled by reception'
        });
        
        // Update table
        applyFilters();
        
        showToast(`Order ${orderId} cancelled successfully`, 'success');
    }
}

// ===== PAGINATION =====
function updatePaginationInfo() {
    const showingFrom = document.getElementById('showingFrom');
    const showingTo = document.getElementById('showingTo');
    const totalOrdersSpan = document.getElementById('totalOrders');
    
    if (showingFrom && showingTo && totalOrdersSpan) {
        const startIndex = (currentPage - 1) * pageSize + 1;
        const endIndex = Math.min(currentPage * pageSize, totalOrders);
        
        showingFrom.textContent = startIndex;
        showingTo.textContent = endIndex;
        totalOrdersSpan.textContent = totalOrders;
    }
    
    // Update current page and total pages
    const currentPageSpan = document.getElementById('currentPage');
    const totalPagesSpan = document.getElementById('totalPages');
    
    if (currentPageSpan && totalPagesSpan) {
        const totalPages = Math.ceil(totalOrders / pageSize);
        
        currentPageSpan.textContent = currentPage;
        totalPagesSpan.textContent = totalPages;
    }
}

function updatePaginationControls() {
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    
    const totalPages = Math.ceil(totalOrders / pageSize);
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    }
    
    updatePaginationInfo();
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderOrdersTable();
    }
}

function nextPage() {
    const totalPages = Math.ceil(totalOrders / pageSize);
    
    if (currentPage < totalPages) {
        currentPage++;
        renderOrdersTable();
    }
}

function changePageSize() {
    const pageSizeSelect = document.getElementById('pageSizeSelect');
    if (pageSizeSelect) {
        pageSize = parseInt(pageSizeSelect.value);
        currentPage = 1;
        renderOrdersTable();
    }
}

// ===== STATISTICS =====
function updateStatistics() {
    // Calculate statistics from filtered orders
    const pendingCount = filteredOrders.filter(o => o.status === 'pending').length;
    const processingCount = filteredOrders.filter(o => o.status === 'processing').length;
    const completedCount = filteredOrders.filter(o => o.status === 'completed').length;
    const cancelledCount = filteredOrders.filter(o => o.status === 'cancelled').length;
    
    // Update statistics cards
    updateStatCard('pending', pendingCount);
    updateStatCard('processing', processingCount);
    updateStatCard('completed', completedCount);
    updateStatCard('cancelled', cancelledCount);
}

function updateStatCard(statType, count) {
    const statNumberElements = document.querySelectorAll(`.stat-card-order.${statType} .stat-number`);
    statNumberElements.forEach(element => {
        element.textContent = count;
    });
}

// ===== OTHER FUNCTIONS =====
function refreshOrders() {
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.classList.add('spinning');
        
        // Simulate API call
        setTimeout(() => {
            // In real app, fetch fresh data from server
            // For now, just reapply filters
            applyFilters();
            
            refreshBtn.classList.remove('spinning');
            showToast('Orders list refreshed', 'success');
        }, 1000);
    }
}

function exportOrders() {
    // In real app, generate CSV/Excel file
    showToast('Exporting orders to CSV...', 'info');
    
    // Simulate export
    setTimeout(() => {
        // Create CSV content
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "Order ID,Patient,Status,Priority,Physician,Order Date,Amount\n";
        
        filteredOrders.forEach(order => {
            const orderDate = new Date(order.orderDate).toLocaleDateString();
            csvContent += `${order.id},"${order.patient.name}",${getStatusText(order.status)},${getPriorityText(order.priority)},"${order.physician}",${orderDate},${order.amount}\n`;
        });
        
        // Create download link
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `orders_export_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showToast('Export completed successfully', 'success');
    }, 1500);
}

function printTodayOrders() {
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = ordersData.filter(order => 
        order.orderDate.split('T')[0] === today
    );
    
    if (todayOrders.length === 0) {
        showToast('No orders for today', 'info');
        return;
    }
    
    showToast(`Printing ${todayOrders.length} orders for today...`, 'info');
    
    // In real app, generate printable report
    setTimeout(() => {
        showToast('Today\'s orders printed successfully', 'success');
    }, 2000);
}

function generateDailyReport() {
    showToast('Generating daily report...', 'info');
    
    // In real app, generate comprehensive daily report
    setTimeout(() => {
        // Calculate daily statistics
        const today = new Date().toISOString().split('T')[0];
        const todayOrders = ordersData.filter(order => 
            order.orderDate.split('T')[0] === today
        );
        
        const totalOrders = todayOrders.length;
        const totalRevenue = todayOrders.reduce((sum, order) => sum + order.amount, 0);
        const pendingOrders = todayOrders.filter(o => o.status === 'pending').length;
        
        // Show report summary
        const reportHTML = `
            <div style="padding: 20px;">
                <h3 style="color: #2c3e50; margin-bottom: 20px;">Daily Report Summary</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px;">
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: 700; color: #3498db;">${totalOrders}</div>
                        <div style="color: #7f8c8d;">Total Orders</div>
                    </div>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: 700; color: #27ae60;">$${totalRevenue.toFixed(2)}</div>
                        <div style="color: #7f8c8d;">Total Revenue</div>
                    </div>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: 700; color: #f39c12;">${pendingOrders}</div>
                        <div style="color: #7f8c8d;">Pending Orders</div>
                    </div>
                </div>
                <p>Daily report generated successfully. You can now print or save this report.</p>
            </div>
        `;
        
        // In real app, open report in new window or download PDF
        showToast('Daily report generated successfully', 'success');
        
        // For now, just show alert with summary
        alert(`Daily Report Summary:\n\nTotal Orders: ${totalOrders}\nTotal Revenue: $${totalRevenue.toFixed(2)}\nPending Orders: ${pendingOrders}`);
    }, 2000);
}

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

function showToast(message, type = 'info') {
    if (window.ReceptionSystem && window.ReceptionSystem.showToast) {
        window.ReceptionSystem.showToast(message, type);
    } else {
        alert(message);
    }
}

// Export for use in other files
window.OrdersList = {
    initializeOrdersList,
    applyFilters,
    refreshOrders
};