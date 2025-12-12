// Billing JavaScript Module

// ===== BILLING INITIALIZATION =====
let invoiceData = {
    id: '',
    date: '',
    dueDate: '',
    customer: null,
    items: [],
    subtotal: 0,
    discount: 0,
    tax: 0,
    total: 0,
    paymentMethod: '',
    paymentStatus: 'pending',
    invoiceStatus: 'draft',
    createdBy: 'Sarah Johnson',
    createdAt: new Date().toISOString()
};

let selectedPaymentMethod = '';
let selectedOrders = new Set();

function initializeBilling() {
    console.log('Billing module initialized');
    
    // Generate invoice number
    generateInvoiceNumber();
    
    // Initialize event listeners
    initializeBillingEventListeners();
    
    // Load sample orders
    loadSampleOrders();
    
    // Set default dates
    setDefaultDates();
    
    // Calculate initial totals
    calculateTotals();
}

function generateInvoiceNumber() {
    const prefix = 'INV';
    const year = new Date().getFullYear();
    const sequence = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const invoiceNumber = `${prefix}-${year}-${sequence}`;
    
    invoiceData.id = invoiceNumber;
    document.getElementById('invoiceNumberDisplay').textContent = invoiceNumber;
    document.getElementById('previewInvoiceNumber').textContent = `INVOICE #${invoiceNumber}`;
}

function setDefaultDates() {
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 7);
    
    // Format dates for input fields
    const formatDate = (date) => date.toISOString().split('T')[0];
    
    document.getElementById('invoiceDate').value = formatDate(today);
    document.getElementById('dueDate').value = formatDate(dueDate);
    
    // Format for display
    const formatDisplay = (date) => date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    invoiceData.date = formatDate(today);
    invoiceData.dueDate = formatDate(dueDate);
    
    document.getElementById('previewInvoiceDate').textContent = `Date: ${formatDisplay(today)}`;
}

// ===== EVENT LISTENERS =====
function initializeBillingEventListeners() {
    // Order search
    const orderSearch = document.getElementById('orderSearchBilling');
    if (orderSearch) {
        orderSearch.addEventListener('input', debounce(searchOrdersForBilling, 300));
    }
    
    // Customer search
    const customerSearch = document.getElementById('customerSearchModal');
    if (customerSearch) {
        customerSearch.addEventListener('input', debounce(searchCustomers, 300));
    }
    
    // Invoice date changes
    const invoiceDate = document.getElementById('invoiceDate');
    const dueDate = document.getElementById('dueDate');
    
    if (invoiceDate) {
        invoiceDate.addEventListener('change', function() {
            invoiceData.date = this.value;
        });
    }
    
    if (dueDate) {
        dueDate.addEventListener('change', function() {
            invoiceData.dueDate = this.value;
        });
    }
    
    // Payment amount
    const paymentAmount = document.getElementById('paymentAmount');
    if (paymentAmount) {
        paymentAmount.addEventListener('input', function() {
            const total = invoiceData.total;
            const paid = parseFloat(this.value) || 0;
            
            if (paid >= total) {
                invoiceData.paymentStatus = 'paid';
            } else if (paid > 0) {
                invoiceData.paymentStatus = 'partial';
            } else {
                invoiceData.paymentStatus = 'pending';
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

// ===== CUSTOMER MANAGEMENT =====
function selectCustomer() {
    const modal = document.getElementById('customerModal');
    if (modal) {
        modal.style.display = 'flex';
        
        // Load customers
        loadCustomers();
    }
}

function loadCustomers() {
    // In real app, this would be an API call
    // For now, use sample patients data if available
    const customers = window.samplePatients || [
        {
            id: 'P-1001',
            name: 'John Smith',
            phone: '+1 (555) 123-4567',
            email: 'john.smith@email.com',
            address: '123 Main St, New York, NY',
            nationalId: 'SSN-123-45-6789'
        },
        {
            id: 'P-1002',
            name: 'Maria Garcia',
            phone: '+1 (555) 234-5678',
            email: 'maria.garcia@email.com',
            address: '456 Oak Ave, Los Angeles, CA',
            nationalId: 'SSN-987-65-4321'
        },
        {
            id: 'P-1003',
            name: 'Robert Kim',
            phone: '+1 (555) 345-6789',
            email: 'robert.kim@email.com',
            address: '789 Pine St, Chicago, IL',
            nationalId: 'SSN-456-78-9012'
        }
    ];
    
    // Display customers
    displayCustomers(customers);
}

function searchCustomers() {
    const searchTerm = document.getElementById('customerSearchModal').value.toLowerCase();
    const resultsContainer = document.getElementById('customerSearchResults');
    
    // In real app, this would be an API call
    const customers = window.samplePatients || [];
    
    const filteredCustomers = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.id.toLowerCase().includes(searchTerm) ||
        customer.phone.includes(searchTerm)
    );
    
    displayCustomers(filteredCustomers);
}

function displayCustomers(customers) {
    const resultsContainer = document.getElementById('customerSearchResults');
    
    if (!customers || customers.length === 0) {
        resultsContainer.innerHTML = `
            <div style="text-align: center; padding: 30px; color: #7f8c8d;">
                <i class="fas fa-user-slash fa-2x" style="margin-bottom: 15px; display: block; color: #bdc3c7;"></i>
                No customers found
            </div>
        `;
        return;
    }
    
    let resultsHTML = '';
    
    customers.forEach(customer => {
        resultsHTML += `
            <div class="search-result-item" style="padding: 15px; border-bottom: 1px solid #eee; cursor: pointer;" onclick="selectCustomerForInvoice(${JSON.stringify(customer).replace(/"/g, '&quot;')})">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${customer.name}</strong> <span style="color: #3498db;">(${customer.id})</span>
                        <div style="color: #7f8c8d; font-size: 0.9rem; margin-top: 5px;">
                            ${customer.phone} | ${customer.email || 'No email'}
                        </div>
                    </div>
                    <i class="fas fa-chevron-right" style="color: #7f8c8d;"></i>
                </div>
            </div>
        `;
    });
    
    resultsContainer.innerHTML = resultsHTML;
}

function selectCustomerForInvoice(customer) {
    invoiceData.customer = customer;
    
    // Update display
    document.getElementById('customerNameDisplay').textContent = customer.name;
    document.getElementById('customerIdDisplay').textContent = customer.id;
    
    // Update customer details
    const customerDetails = document.getElementById('customerDetails');
    customerDetails.innerHTML = `
        <div>
            <span style="font-weight: 600;">Phone:</span>
            <span style="margin-left: 10px;">${customer.phone}</span>
        </div>
        <div>
            <span style="font-weight: 600;">Email:</span>
            <span style="margin-left: 10px;">${customer.email || 'Not provided'}</span>
        </div>
        <div>
            <span style="font-weight: 600;">Address:</span>
            <span style="margin-left: 10px;">${customer.address || 'Not provided'}</span>
        </div>
        <div>
            <span style="font-weight: 600;">ID:</span>
            <span style="margin-left: 10px;">${customer.nationalId || 'Not provided'}</span>
        </div>
    `;
    
    // Close modal
    const modal = document.getElementById('customerModal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    showToast(`Customer ${customer.name} selected`, 'success');
}

// ===== ORDERS MANAGEMENT =====
function loadSampleOrders() {
    // Sample orders data
    const orders = [
        {
            id: 'ORD-2024-001',
            patient: {
                name: 'John Smith',
                id: 'P-1001'
            },
            tests: ['CBC', 'Lipid Profile'],
            amount: 110.00,
            status: 'pending',
            date: '2024-03-15'
        },
        {
            id: 'ORD-2024-002',
            patient: {
                name: 'Maria Garcia',
                id: 'P-1002'
            },
            tests: ['Liver Function', 'Glucose'],
            amount: 110.00,
            status: 'completed',
            date: '2024-03-15'
        },
        {
            id: 'ORD-2024-003',
            patient: {
                name: 'Robert Kim',
                id: 'P-1003'
            },
            tests: ['CBC', 'Thyroid Panel', 'Urinalysis'],
            amount: 200.00,
            status: 'completed',
            date: '2024-03-15'
        },
        {
            id: 'ORD-2024-004',
            patient: {
                name: 'Sarah Johnson',
                id: 'P-1004'
            },
            tests: ['CBC'],
            amount: 45.00,
            status: 'completed',
            date: '2024-03-14'
        },
        {
            id: 'ORD-2024-005',
            patient: {
                name: 'David Wilson',
                id: 'P-1005'
            },
            tests: ['Comprehensive Metabolic Panel'],
            amount: 85.00,
            status: 'cancelled',
            date: '2024-03-14'
        }
    ];
    
    // Add more sample orders
    for (let i = 6; i <= 20; i++) {
        const patients = ['John Smith', 'Maria Garcia', 'Robert Kim', 'Sarah Johnson', 'David Wilson'];
        const testsList = [
            ['CBC'],
            ['Lipid Profile'],
            ['Liver Function'],
            ['Thyroid Panel'],
            ['Urinalysis'],
            ['CBC', 'Lipid Profile']
        ];
        const statuses = ['pending', 'processing', 'completed', 'cancelled'];
        
        const patient = patients[Math.floor(Math.random() * patients.length)];
        const tests = testsList[Math.floor(Math.random() * testsList.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Calculate amount based on tests
        let amount = 0;
        tests.forEach(test => {
            const testData = getTestPrice(test);
            amount += testData.price;
        });
        
        // Add 20% for processing, subtract 10% for cancelled
        if (status === 'processing') amount *= 1.2;
        if (status === 'cancelled') amount *= 0.9;
        
        orders.push({
            id: `ORD-2024-${i.toString().padStart(3, '0')}`,
            patient: {
                name: patient,
                id: `P-${1000 + i}`
            },
            tests: tests,
            amount: parseFloat(amount.toFixed(2)),
            status: status,
            date: '2024-03-15'
        });
    }
    
    window.sampleOrders = orders;
    displayOrders(orders);
}

function searchOrdersForBilling() {
    const searchTerm = document.getElementById('orderSearchBilling').value.toLowerCase();
    
    const orders = window.sampleOrders || [];
    const filteredOrders = orders.filter(order => 
        order.id.toLowerCase().includes(searchTerm) ||
        order.patient.name.toLowerCase().includes(searchTerm) ||
        order.tests.some(test => test.toLowerCase().includes(searchTerm))
    );
    
    displayOrders(filteredOrders);
}

function displayOrders(orders) {
    const ordersList = document.getElementById('ordersList');
    
    if (!orders || orders.length === 0) {
        ordersList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #7f8c8d;">
                <i class="fas fa-search fa-2x" style="margin-bottom: 15px; display: block; color: #bdc3c7;"></i>
                No orders found matching your search
            </div>
        `;
        return;
    }
    
    let ordersHTML = '';
    
    orders.forEach(order => {
        const isSelected = selectedOrders.has(order.id);
        const testsText = order.tests.join(', ');
        
        ordersHTML += `
            <div class="order-item-select ${isSelected ? 'selected' : ''}" onclick="toggleOrderSelection('${order.id}')">
                <div class="order-checkbox-billing">
                    <input type="checkbox" id="order_${order.id}" ${isSelected ? 'checked' : ''} onchange="toggleOrderSelection('${order.id}')">
                </div>
                <div class="order-info-billing">
                    <div class="order-id-billing">${order.id}</div>
                    <div class="order-patient-billing">${order.patient.name} (${order.patient.id})</div>
                    <div class="order-details-billing">
                        <span>${testsText}</span>
                        <span>${order.date}</span>
                        <span class="status-badge-order status-${order.status}">${order.status}</span>
                    </div>
                </div>
                <div class="order-amount-billing">$${order.amount.toFixed(2)}</div>
            </div>
        `;
    });
    
    ordersList.innerHTML = ordersHTML;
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
        'Comprehensive Metabolic Panel': 150.00
    };
    
    return {
        name: testName,
        price: testPrices[testName] || 50.00
    };
}

function toggleOrderSelection(orderId) {
    const order = window.sampleOrders.find(o => o.id === orderId);
    if (!order) return;
    
    if (selectedOrders.has(orderId)) {
        // Remove order
        selectedOrders.delete(orderId);
        
        // Remove from invoice items
        invoiceData.items = invoiceData.items.filter(item => 
            !item.orderId || item.orderId !== orderId
        );
    } else {
        // Add order
        selectedOrders.add(orderId);
        
        // Add to invoice items
        const invoiceItem = {
            id: `ITEM-${Date.now()}`,
            orderId: orderId,
            description: `Lab Test: ${order.tests.join(', ')}`,
            quantity: 1,
            unitPrice: order.amount,
            amount: order.amount,
            type: 'test',
            patientId: order.patient.id,
            patientName: order.patient.name
        };
        
        invoiceData.items.push(invoiceItem);
    }
    
    // Update UI
    displayOrders(window.sampleOrders);
    updateInvoiceItemsTable();
    calculateTotals();
}

// ===== INVOICE ITEMS MANAGEMENT =====
function addManualItem() {
    const modal = document.getElementById('manualItemModal');
    if (modal) {
        modal.style.display = 'flex';
        
        // Reset form
        document.getElementById('itemDescription').value = '';
        document.getElementById('itemQuantity').value = 1;
        document.getElementById('itemPrice').value = '';
        document.getElementById('itemNotes').value = '';
    }
}

function closeManualItemModal() {
    const modal = document.getElementById('manualItemModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function addManualItemToInvoice() {
    const description = document.getElementById('itemDescription').value.trim();
    const quantity = parseInt(document.getElementById('itemQuantity').value) || 1;
    const price = parseFloat(document.getElementById('itemPrice').value) || 0;
    const notes = document.getElementById('itemNotes').value.trim();
    
    if (!description) {
        showToast('Please enter item description', 'warning');
        return;
    }
    
    if (price <= 0) {
        showToast('Please enter valid price', 'warning');
        return;
    }
    
    const amount = quantity * price;
    
    const invoiceItem = {
        id: `ITEM-${Date.now()}`,
        description: description,
        quantity: quantity,
        unitPrice: price,
        amount: amount,
        notes: notes,
        type: 'manual'
    };
    
    invoiceData.items.push(invoiceItem);
    
    // Close modal
    closeManualItemModal();
    
    // Update UI
    updateInvoiceItemsTable();
    calculateTotals();
    
    showToast('Manual item added to invoice', 'success');
}

function updateInvoiceItemsTable() {
    const tableBody = document.getElementById('invoiceItemsBody');
    const emptyMessage = document.getElementById('emptyInvoiceMessage');
    
    if (invoiceData.items.length === 0) {
        if (emptyMessage) {
            emptyMessage.style.display = '';
        }
        return;
    }
    
    if (emptyMessage) {
        emptyMessage.style.display = 'none';
    }
    
    let tableHTML = '';
    
    invoiceData.items.forEach((item, index) => {
        tableHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <div style="font-weight: 500;">${item.description}</div>
                    ${item.patientName ? `
                        <div style="font-size: 0.9rem; color: #7f8c8d;">
                            Patient: ${item.patientName} (${item.patientId})
                        </div>
                    ` : ''}
                    ${item.notes ? `
                        <div style="font-size: 0.85rem; color: #7f8c8d; margin-top: 5px;">
                            ${item.notes}
                        </div>
                    ` : ''}
                </td>
                <td>${item.quantity}</td>
                <td>$${item.unitPrice.toFixed(2)}</td>
                <td style="font-weight: 600; color: #27ae60;">$${item.amount.toFixed(2)}</td>
                <td>
                    <div class="item-actions">
                        <button class="action-btn-table edit" title="Edit Item" onclick="editInvoiceItem(${index})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn-table cancel" title="Remove Item" onclick="removeInvoiceItem(${index})">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = tableHTML;
}

function removeInvoiceItem(index) {
    if (index >= 0 && index < invoiceData.items.length) {
        const item = invoiceData.items[index];
        
        // If it's an order item, remove from selected orders
        if (item.orderId) {
            selectedOrders.delete(item.orderId);
        }
        
        invoiceData.items.splice(index, 1);
        
        // Update UI
        displayOrders(window.sampleOrders);
        updateInvoiceItemsTable();
        calculateTotals();
        
        showToast('Item removed from invoice', 'success');
    }
}

function editInvoiceItem(index) {
    // In real app, this would open an edit modal
    showToast('Edit functionality would open here', 'info');
}

// ===== CALCULATIONS =====
function calculateTotals() {
    // Calculate subtotal
    let subtotal = 0;
    invoiceData.items.forEach(item => {
        subtotal += item.amount;
    });
    
    invoiceData.subtotal = subtotal;
    
    // Calculate tax (10%)
    const tax = subtotal * 0.10;
    invoiceData.tax = tax;
    
    // Calculate total
    const total = subtotal - invoiceData.discount + tax;
    invoiceData.total = total;
    
    // Update UI
    updateTotalsDisplay();
}

function updateTotalsDisplay() {
    document.getElementById('subtotalAmount').textContent = `$${invoiceData.subtotal.toFixed(2)}`;
    document.getElementById('discountAmount').textContent = `-$${invoiceData.discount.toFixed(2)}`;
    document.getElementById('taxAmount').textContent = `$${invoiceData.tax.toFixed(2)}`;
    document.getElementById('totalAmountBilling').textContent = `$${invoiceData.total.toFixed(2)}`;
}

function applyDiscountToInvoice() {
    const discountType = document.getElementById('discountTypeBilling').value;
    const discountValue = parseFloat(document.getElementById('discountValueBilling').value);
    
    if (!discountType || isNaN(discountValue) || discountValue <= 0) {
        showToast('Please enter valid discount values', 'warning');
        return;
    }
    
    let discountAmount = 0;
    
    switch(discountType) {
        case 'percentage':
            if (discountValue > 100) {
                showToast('Percentage cannot exceed 100%', 'error');
                return;
            }
            discountAmount = invoiceData.subtotal * (discountValue / 100);
            break;
            
        case 'fixed':
            if (discountValue > invoiceData.subtotal) {
                showToast('Discount cannot exceed subtotal', 'error');
                return;
            }
            discountAmount = discountValue;
            break;
            
        case 'insurance':
            discountAmount = invoiceData.subtotal * 0.30; // 30% insurance discount
            break;
            
        case 'promo':
            discountAmount = invoiceData.subtotal * 0.10; // 10% promotion discount
            break;
    }
    
    invoiceData.discount = discountAmount;
    
    // Recalculate totals
    calculateTotals();
    
    showToast(`Discount of $${discountAmount.toFixed(2)} applied`, 'success');
    
    // Reset inputs
    document.getElementById('discountValueBilling').value = '';
}

// ===== PAYMENT METHODS =====
function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    invoiceData.paymentMethod = method;
    
    // Update UI
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    
    const selectedElement = document.querySelector(`.payment-method.${method}`);
    if (selectedElement) {
        selectedElement.classList.add('selected');
    }
    
    // Show payment details
    document.getElementById('paymentDetails').style.display = 'block';
    
    // Set payment amount to total
    document.getElementById('paymentAmount').value = invoiceData.total.toFixed(2);
}

// ===== INVOICE ACTIONS =====
function saveAsDraft() {
    invoiceData.invoiceStatus = 'draft';
    
    // Update status display
    document.getElementById('invoiceStatus').textContent = 'DRAFT';
    document.getElementById('invoiceStatus').className = 'invoice-status status-draft';
    
    // In real app, save to backend
    showToast('Invoice saved as draft successfully', 'success');
    
    // Log to console for debugging
    console.log('Draft invoice saved:', invoiceData);
}

function previewInvoice() {
    // Update preview content
    updateInvoicePreview();
    
    // Show preview section
    document.getElementById('invoicePreview').classList.add('active');
    
    // Scroll to preview
    document.getElementById('invoicePreview').scrollIntoView({ behavior: 'smooth' });
}

function closePreview() {
    document.getElementById('invoicePreview').classList.remove('active');
}

function updateInvoicePreview() {
    const previewContent = document.getElementById('previewContent');
    
    if (!invoiceData.customer) {
        previewContent.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #7f8c8d;">
                <i class="fas fa-exclamation-triangle fa-2x" style="margin-bottom: 15px; display: block; color: #f39c12;"></i>
                Please select a customer and add items to preview the invoice
            </div>
        `;
        return;
    }
    
    let previewHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px;">
            <div>
                <h4 style="color: #2c3e50; margin-bottom: 15px;">Bill To:</h4>
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
                    <div style="font-weight: 600; margin-bottom: 10px;">${invoiceData.customer.name}</div>
                    <div style="color: #7f8c8d; font-size: 0.9rem;">
                        ${invoiceData.customer.address || 'Address not provided'}<br>
                        Phone: ${invoiceData.customer.phone}<br>
                        ${invoiceData.customer.email ? `Email: ${invoiceData.customer.email}<br>` : ''}
                        ID: ${invoiceData.customer.nationalId || 'Not provided'}
                    </div>
                </div>
            </div>
            
            <div>
                <h4 style="color: #2c3e50; margin-bottom: 15px;">Invoice Details:</h4>
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>Invoice #:</span>
                        <span style="font-weight: 600;">${invoiceData.id}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>Invoice Date:</span>
                        <span>${new Date(invoiceData.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>Due Date:</span>
                        <span>${new Date(invoiceData.dueDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span>Status:</span>
                        <span class="invoice-status ${invoiceData.invoiceStatus === 'draft' ? 'status-draft' : invoiceData.paymentStatus === 'paid' ? 'status-paid' : 'status-pending'}">
                            ${invoiceData.invoiceStatus === 'draft' ? 'DRAFT' : invoiceData.paymentStatus === 'paid' ? 'PAID' : 'PENDING'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
        
        <div style="margin-bottom: 40px;">
            <h4 style="color: #2c3e50; margin-bottom: 15px;">Invoice Items:</h4>
            <div style="border: 1px solid #dee2e6; border-radius: 8px; overflow: hidden;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead style="background: #f8f9fa;">
                        <tr>
                            <th style="padding: 15px; text-align: left; border-bottom: 2px solid #dee2e6;">Description</th>
                            <th style="padding: 15px; text-align: right; border-bottom: 2px solid #dee2e6;">Qty</th>
                            <th style="padding: 15px; text-align: right; border-bottom: 2px solid #dee2e6;">Unit Price</th>
                            <th style="padding: 15px; text-align: right; border-bottom: 2px solid #dee2e6;">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
    `;
    
    // Add items
    invoiceData.items.forEach((item, index) => {
        previewHTML += `
            <tr style="${index % 2 === 0 ? 'background: #f8f9fa;' : ''}">
                <td style="padding: 15px; border-bottom: 1px solid #dee2e6;">
                    <div style="font-weight: 500;">${item.description}</div>
                    ${item.patientName ? `
                        <div style="font-size: 0.9rem; color: #7f8c8d;">
                            Patient: ${item.patientName}
                        </div>
                    ` : ''}
                </td>
                <td style="padding: 15px; text-align: right; border-bottom: 1px solid #dee2e6;">${item.quantity}</td>
                <td style="padding: 15px; text-align: right; border-bottom: 1px solid #dee2e6;">$${item.unitPrice.toFixed(2)}</td>
                <td style="padding: 15px; text-align: right; border-bottom: 1px solid #dee2e6; font-weight: 600;">$${item.amount.toFixed(2)}</td>
            </tr>
        `;
    });
    
    previewHTML += `
                    </tbody>
                </table>
            </div>
        </div>
        
        <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; max-width: 400px; margin-left: auto;">
            <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #dee2e6;">
                <span>Subtotal:</span>
                <span>$${invoiceData.subtotal.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #dee2e6;">
                <span>Discount:</span>
                <span>-$${invoiceData.discount.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #dee2e6;">
                <span>Tax (10%):</span>
                <span>$${invoiceData.tax.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 15px 0; font-size: 1.2rem; font-weight: 700;">
                <span>Total Amount:</span>
                <span style="color: #27ae60;">$${invoiceData.total.toFixed(2)}</span>
            </div>
        </div>
        
        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #dee2e6;">
            <div style="color: #7f8c8d; font-size: 0.9rem;">
                <p><strong>Payment Method:</strong> ${selectedPaymentMethod ? selectedPaymentMethod.charAt(0).toUpperCase() + selectedPaymentMethod.slice(1) : 'Not selected'}</p>
                <p><strong>Terms & Conditions:</strong></p>
                <p style="margin-top: 10px;">
                    1. Payment is due within ${new Date(invoiceData.dueDate).getDate() - new Date(invoiceData.date).getDate()} days of invoice date.<br>
                    2. Late payments may be subject to a 1.5% monthly service charge.<br>
                    3. All payments should be made to EliteLab Medical Laboratory.<br>
                    4. For any inquiries, please contact our billing department at (555) 123-4567.
                </p>
                <p style="margin-top: 20px; text-align: center;">
                    Thank you for choosing EliteLab Medical Laboratory!
                </p>
            </div>
        </div>
    `;
    
    previewContent.innerHTML = previewHTML;
}

function generateInvoice() {
    // Validate required fields
    if (!invoiceData.customer) {
        showToast('Please select a customer', 'error');
        return;
    }
    
    if (invoiceData.items.length === 0) {
        showToast('Please add items to the invoice', 'error');
        return;
    }
    
    if (!selectedPaymentMethod) {
        showToast('Please select a payment method', 'error');
        return;
    }
    
    // Update invoice status
    const paymentAmount = parseFloat(document.getElementById('paymentAmount').value) || 0;
    
    if (paymentAmount >= invoiceData.total) {
        invoiceData.paymentStatus = 'paid';
        invoiceData.invoiceStatus = 'issued';
    } else if (paymentAmount > 0) {
        invoiceData.paymentStatus = 'partial';
        invoiceData.invoiceStatus = 'issued';
    } else {
        invoiceData.paymentStatus = 'pending';
        invoiceData.invoiceStatus = 'issued';
    }
    
    // Add payment details
    invoiceData.paymentDetails = {
        amount: paymentAmount,
        date: document.getElementById('paymentDate').value,
        notes: document.getElementById('paymentNotes').value,
        method: selectedPaymentMethod
    };
    
    // Show loading
    showToast('Generating invoice...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        // Show success modal
        showInvoiceSuccessModal();
        
        showToast('Invoice generated successfully', 'success');
        
        // Log to console for debugging
        console.log('Invoice generated:', invoiceData);
        
    }, 1500);
}

function printInvoice() {
    if (invoiceData.items.length === 0) {
        showToast('No items to print', 'warning');
        return;
    }
    
    showToast('Preparing invoice for printing...', 'info');
    
    // Generate print-friendly version
    setTimeout(() => {
        // In real app, this would open print dialog
        window.print();
        
        showToast('Invoice sent to printer', 'success');
    }, 1000);
}

function printPreview() {
    printInvoice();
}

// ===== SUCCESS MODAL =====
function showInvoiceSuccessModal() {
    // Update modal content
    document.getElementById('successInvoiceNumber').textContent = invoiceData.id;
    document.getElementById('successInvoiceAmount').textContent = `$${invoiceData.total.toFixed(2)}`;
    document.getElementById('successCustomerName').textContent = `Customer: ${invoiceData.customer.name}`;
    
    // Show modal
    const modal = document.getElementById('invoiceSuccessModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeInvoiceSuccessModal() {
    const modal = document.getElementById('invoiceSuccessModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function printNewInvoice() {
    printInvoice();
    closeInvoiceSuccessModal();
}

function createAnotherInvoice() {
    // Reset invoice data
    invoiceData = {
        id: '',
        date: '',
        dueDate: '',
        customer: null,
        items: [],
        subtotal: 0,
        discount: 0,
        tax: 0,
        total: 0,
        paymentMethod: '',
        paymentStatus: 'pending',
        invoiceStatus: 'draft',
        createdBy: 'Sarah Johnson',
        createdAt: new Date().toISOString()
    };
    
    selectedPaymentMethod = '';
    selectedOrders.clear();
    
    // Generate new invoice number
    generateInvoiceNumber();
    
    // Reset UI
    document.getElementById('customerNameDisplay').textContent = 'Select a customer...';
    document.getElementById('customerIdDisplay').textContent = '';
    document.getElementById('customerDetails').innerHTML = `
        <div style="color: #7f8c8d; font-style: italic; grid-column: 1 / -1;">
            No customer selected. Click "Select Customer" to choose a patient.
        </div>
    `;
    
    document.getElementById('ordersList').innerHTML = `
        <div style="text-align: center; padding: 40px; color: #7f8c8d;">
            <i class="fas fa-clipboard-list fa-2x" style="margin-bottom: 15px; display: block; color: #bdc3c7;"></i>
            Loading orders...
        </div>
    `;
    
    document.getElementById('invoiceItemsBody').innerHTML = `
        <tr id="emptyInvoiceMessage">
            <td colspan="6" style="text-align: center; padding: 40px; color: #7f8c8d;">
                <i class="fas fa-file-invoice-dollar fa-2x" style="margin-bottom: 15px; display: block; color: #bdc3c7;"></i>
                No items added yet. Select orders or add manual items.
            </td>
        </tr>
    `;
    
    document.getElementById('emptyInvoiceMessage').style.display = '';
    
    // Reset payment
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    
    document.getElementById('paymentDetails').style.display = 'none';
    document.getElementById('paymentAmount').value = '';
    document.getElementById('paymentNotes').value = '';
    
    // Reset discount
    document.getElementById('discountTypeBilling').value = '';
    document.getElementById('discountValueBilling').value = '';
    
    // Reset totals
    calculateTotals();
    
    // Close modal
    closeInvoiceSuccessModal();
    
    // Reload orders
    loadSampleOrders();
    
    showToast('New invoice form ready', 'success');
}

// ===== UTILITY FUNCTIONS =====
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
window.BillingModule = {
    initializeBilling,
    generateInvoice,
    printInvoice
};