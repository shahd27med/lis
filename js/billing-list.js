/**
 * billing-list.js
 * إدارة وعرض قائمة الفواتير
 */

// بيانات تجريبية للفواتير
const billingData = {
    stats: {
        total: 245,
        paid: 189,
        pending: 42,
        overdue: 14,
        partial: 9,
        totalAmount: 45820.50,
        collectedAmount: 38750.00,
        outstandingAmount: 7070.50,
        collectionRate: 84.6
    },
    
    invoices: [
        {
            id: "INV-2024-001",
            invoiceNumber: "INV-2024-001",
            patient: {
                id: "P-1001",
                name: "John Smith",
                phone: "+1 (555) 123-4567",
                email: "john.smith@email.com"
            },
            orderId: "ORD-2024-001",
            date: "2024-03-10",
            dueDate: "2024-03-24",
            amount: 185.50,
            paidAmount: 185.50,
            balance: 0,
            status: "paid",
            paymentMethod: "credit_card",
            paymentDate: "2024-03-12",
            tests: ["Complete Blood Count", "Urinalysis"],
            items: [
                { description: "Complete Blood Count", quantity: 1, price: 45.00, total: 45.00 },
                { description: "Urinalysis", quantity: 1, price: 25.00, total: 25.00 },
                { description: "Service Fee", quantity: 1, price: 15.50, total: 15.50 },
                { description: "Tax", quantity: 1, price: 100.00, total: 100.00 }
            ],
            notes: "Payment received via credit card",
            createdBy: "Sarah Johnson",
            createdAt: "2024-03-10 09:30"
        },
        {
            id: "INV-2024-002",
            invoiceNumber: "INV-2024-002",
            patient: {
                id: "P-1002",
                name: "Sarah Johnson",
                phone: "+1 (555) 987-6543",
                email: "sarah.j@email.com"
            },
            orderId: "ORD-2024-002",
            date: "2024-03-15",
            dueDate: "2024-03-29",
            amount: 320.00,
            paidAmount: 0,
            balance: 320.00,
            status: "pending",
            paymentMethod: null,
            paymentDate: null,
            tests: ["Lipid Profile", "Liver Function Test"],
            items: [
                { description: "Lipid Profile", quantity: 1, price: 55.00, total: 55.00 },
                { description: "Liver Function Test", quantity: 1, price: 65.00, total: 65.00 },
                { description: "Consultation Fee", quantity: 1, price: 200.00, total: 200.00 }
            ],
            notes: "Awaiting insurance approval",
            createdBy: "Dr. Ahmed",
            createdAt: "2024-03-15 11:45"
        },
        {
            id: "INV-2024-003",
            invoiceNumber: "INV-2024-003",
            patient: {
                id: "P-1003",
                name: "Robert Chen",
                phone: "+1 (555) 456-7890",
                email: "r.chen@email.com"
            },
            orderId: "ORD-2024-003",
            date: "2024-02-28",
            dueDate: "2024-03-13",
            amount: 150.00,
            paidAmount: 0,
            balance: 150.00,
            status: "overdue",
            paymentMethod: null,
            paymentDate: null,
            tests: ["Urinalysis"],
            items: [
                { description: "Urinalysis", quantity: 1, price: 25.00, total: 25.00 },
                { description: "Culture Test", quantity: 1, price: 125.00, total: 125.00 }
            ],
            notes: "Patient requested payment plan",
            createdBy: "Sarah Johnson",
            createdAt: "2024-02-28 14:20"
        },
        {
            id: "INV-2024-004",
            invoiceNumber: "INV-2024-004",
            patient: {
                id: "P-1004",
                name: "Emily Wilson",
                phone: "+1 (555) 321-6547",
                email: "emily.w@email.com"
            },
            orderId: "ORD-2024-004",
            date: "2024-03-12",
            dueDate: "2024-03-26",
            amount: 595.00,
            paidAmount: 300.00,
            balance: 295.00,
            status: "partial",
            paymentMethod: "bank_transfer",
            paymentDate: "2024-03-15",
            tests: ["Diabetes Panel", "Kidney Function Test"],
            items: [
                { description: "Diabetes Panel", quantity: 1, price: 150.00, total: 150.00 },
                { description: "Kidney Function Test", quantity: 1, price: 120.00, total: 120.00 },
                { description: "Vitamin D Test", quantity: 1, price: 85.00, total: 85.00 },
                { description: "Doctor Consultation", quantity: 1, price: 240.00, total: 240.00 }
            ],
            notes: "Partial payment received, balance pending",
            createdBy: "Dr. Lee",
            createdAt: "2024-03-12 10:15"
        },
        {
            id: "INV-2024-005",
            invoiceNumber: "INV-2024-005",
            patient: {
                id: "P-1005",
                name: "Michael Brown",
                phone: "+1 (555) 789-0123",
                email: "m.brown@email.com"
            },
            orderId: "ORD-2024-005",
            date: "2024-03-18",
            dueDate: "2024-04-01",
            amount: 85.00,
            paidAmount: 85.00,
            balance: 0,
            status: "paid",
            paymentMethod: "cash",
            paymentDate: "2024-03-18",
            tests: ["Basic Metabolic Panel"],
            items: [
                { description: "Basic Metabolic Panel", quantity: 1, price: 65.00, total: 65.00 },
                { description: "Service Fee", quantity: 1, price: 20.00, total: 20.00 }
            ],
            notes: "Paid in cash at reception",
            createdBy: "Reception",
            createdAt: "2024-03-18 09:00"
        },
        {
            id: "INV-2024-006",
            invoiceNumber: "INV-2024-006",
            patient: {
                id: "P-1006",
                name: "Lisa Taylor",
                phone: "+1 (555) 234-5678",
                email: "lisa.t@email.com"
            },
            orderId: "ORD-2024-006",
            date: "2024-03-20",
            dueDate: "2024-04-03",
            amount: 420.00,
            paidAmount: 0,
            balance: 420.00,
            status: "pending",
            paymentMethod: null,
            paymentDate: null,
            tests: ["Thyroid Panel", "Hormone Tests"],
            items: [
                { description: "Thyroid Panel", quantity: 1, price: 150.00, total: 150.00 },
                { description: "Hormone Tests", quantity: 3, price: 90.00, total: 270.00 }
            ],
            notes: "Insurance claim submitted",
            createdBy: "Sarah Johnson",
            createdAt: "2024-03-20 15:30"
        },
        {
            id: "INV-2024-007",
            invoiceNumber: "INV-2024-007",
            patient: {
                id: "P-1007",
                name: "David Miller",
                phone: "+1 (555) 876-5432",
                email: "d.miller@email.com"
            },
            orderId: "ORD-2024-007",
            date: "2024-02-15",
            dueDate: "2024-03-01",
            amount: 750.00,
            paidAmount: 0,
            balance: 750.00,
            status: "overdue",
            paymentMethod: null,
            paymentDate: null,
            tests: ["Comprehensive Panel"],
            items: [
                { description: "Comprehensive Blood Test", quantity: 1, price: 300.00, total: 300.00 },
                { description: "Advanced Screening", quantity: 1, price: 450.00, total: 450.00 }
            ],
            notes: "Follow-up calls made, no response",
            createdBy: "Dr. Ahmed",
            createdAt: "2024-02-15 11:00"
        },
        {
            id: "INV-2024-008",
            invoiceNumber: "INV-2024-008",
            patient: {
                id: "P-1008",
                name: "Anna Garcia",
                phone: "+1 (555) 345-6789",
                email: "a.garcia@email.com"
            },
            orderId: "ORD-2024-008",
            date: "2024-03-22",
            dueDate: "2024-04-05",
            amount: 225.00,
            paidAmount: 100.00,
            balance: 125.00,
            status: "partial",
            paymentMethod: "debit_card",
            paymentDate: "2024-03-22",
            tests: ["Blood Group Test"],
            items: [
                { description: "Blood Group & Rh Test", quantity: 1, price: 50.00, total: 50.00 },
                { description: "Antibody Screening", quantity: 1, price: 175.00, total: 175.00 }
            ],
            notes: "Payment plan arranged",
            createdBy: "Reception",
            createdAt: "2024-03-22 14:45"
        }
    ],
    
    // ملخص مالي
    summary: {
        totalRevenue: 45820.50,
        collectedAmount: 38750.00,
        outstandingAmount: 7070.50,
        collectionRate: 84.6,
        monthInvoices: 42,
        monthAmount: 8450.00,
        monthPaid: 6920.50,
        monthPending: 1529.50,
        agingCurrent: 4250.00,
        aging60: 1820.50,
        aging90: 750.00,
        aging90plus: 250.00
    },
    
    // سجل المدفوعات
    payments: [
        {
            id: "PAY-001",
            invoiceId: "INV-2024-001",
            amount: 185.50,
            date: "2024-03-12",
            method: "credit_card",
            reference: "CC-789012",
            recordedBy: "Sarah Johnson"
        },
        {
            id: "PAY-002",
            invoiceId: "INV-2024-004",
            amount: 300.00,
            date: "2024-03-15",
            method: "bank_transfer",
            reference: "BT-456789",
            recordedBy: "Dr. Ahmed"
        },
        {
            id: "PAY-003",
            invoiceId: "INV-2024-005",
            amount: 85.00,
            date: "2024-03-18",
            method: "cash",
            reference: "CASH-001",
            recordedBy: "Reception"
        },
        {
            id: "PAY-004",
            invoiceId: "INV-2024-008",
            amount: 100.00,
            date: "2024-03-22",
            method: "debit_card",
            reference: "DC-123456",
            recordedBy: "Reception"
        }
    ]
};

// متغيرات عامة
let currentPage = 1;
const pageSize = 10;
let filteredInvoices = [];
let selectedInvoices = new Set();

/**
 * تهيئة صفحة قائمة الفواتير
 */
function initializeBillingList() {
    // تحديث الإحصائيات
    updateStats();
    
    // تحميل الفواتير
    loadInvoices();
    
    // تحديث الملخص المالي
    updateFinancialSummary();
    
    // إعداد مستمعي الأحداث
    setupBillingEventListeners();
    
    // إظهار إشعار
    showNotification('Billing system loaded successfully', 'success');
}

/**
 * تحديث الإحصائيات
 */
function updateStats() {
    const stats = billingData.stats;
    
    document.getElementById('totalInvoices').textContent = stats.total;
    document.getElementById('paidInvoices').textContent = stats.paid;
    document.getElementById('pendingInvoices').textContent = stats.pending;
    document.getElementById('overdueInvoices').textContent = stats.overdue;
    document.getElementById('partialInvoices').textContent = stats.partial;
}

/**
 * تحديث الملخص المالي
 */
function updateFinancialSummary() {
    const summary = billingData.summary;
    
    document.getElementById('totalRevenue').textContent = `$${summary.totalRevenue.toFixed(2)}`;
    document.getElementById('collectedAmount').textContent = `$${summary.collectedAmount.toFixed(2)}`;
    document.getElementById('outstandingAmount').textContent = `$${summary.outstandingAmount.toFixed(2)}`;
    document.getElementById('collectionRate').textContent = `${summary.collectionRate}%`;
    document.getElementById('monthInvoices').textContent = summary.monthInvoices;
    document.getElementById('monthAmount').textContent = `$${summary.monthAmount.toFixed(2)}`;
    document.getElementById('monthPaid').textContent = `$${summary.monthPaid.toFixed(2)}`;
    document.getElementById('monthPending').textContent = `$${summary.monthPending.toFixed(2)}`;
    document.getElementById('agingCurrent').textContent = `$${summary.agingCurrent.toFixed(2)}`;
    document.getElementById('aging60').textContent = `$${summary.aging60.toFixed(2)}`;
    document.getElementById('aging90').textContent = `$${summary.aging90.toFixed(2)}`;
    document.getElementById('aging90plus').textContent = `$${summary.aging90plus.toFixed(2)}`;
}

/**
 * تحميل الفواتير
 */
function loadInvoices() {
    filteredInvoices = [...billingData.invoices];
    renderInvoicesTable();
    updatePagination();
}

/**
 * عرض جدول الفواتير
 */
function renderInvoicesTable() {
    const tbody = document.getElementById('invoicesTableBody');
    const emptyState = document.getElementById('emptyInvoices');
    
    if (filteredInvoices.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = '';
    
    // حساب المؤشرات للصفحة الحالية
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, filteredInvoices.length);
    const pageInvoices = filteredInvoices.slice(startIndex, endIndex);
    
    pageInvoices.forEach(invoice => {
        const row = createInvoiceTableRow(invoice);
        tbody.appendChild(row);
    });
    
    // تحديث العداد
    document.getElementById('showingCount').textContent = 
        `Showing ${filteredInvoices.length} invoices`;
    document.getElementById('pageStart').textContent = startIndex + 1;
    document.getElementById('pageEnd').textContent = endIndex;
    document.getElementById('totalCount').textContent = filteredInvoices.length;
}

/**
 * إنشاء صف جدول للفاتورة
 */
function createInvoiceTableRow(invoice) {
    const row = document.createElement('tr');
    
    // تحديد حالة الفاتورة
    let statusClass = '';
    let statusText = '';
    let amountClass = '';
    
    switch(invoice.status) {
        case 'paid':
            statusClass = 'status-paid';
            statusText = 'Paid';
            amountClass = 'amount-paid';
            break;
        case 'pending':
            statusClass = 'status-pending';
            statusText = 'Pending';
            amountClass = 'amount-pending';
            break;
        case 'overdue':
            statusClass = 'status-overdue';
            statusText = 'Overdue';
            amountClass = 'amount-overdue';
            break;
        case 'partial':
            statusClass = 'status-partial';
            statusText = 'Partial';
            amountClass = 'amount-pending';
            break;
        case 'cancelled':
            statusClass = 'status-cancelled';
            statusText = 'Cancelled';
            amountClass = '';
            break;
    }
    
    // تحديد أيقونة طريقة الدفع
    let paymentIcon = 'fa-money-bill';
    let paymentText = '';
    
    if (invoice.paymentMethod) {
        switch(invoice.paymentMethod) {
            case 'credit_card':
                paymentIcon = 'fa-credit-card';
                paymentText = 'Credit Card';
                break;
            case 'debit_card':
                paymentIcon = 'fa-credit-card';
                paymentText = 'Debit Card';
                break;
            case 'bank_transfer':
                paymentIcon = 'fa-university';
                paymentText = 'Bank Transfer';
                break;
            case 'cash':
                paymentIcon = 'fa-money-bill-wave';
                paymentText = 'Cash';
                break;
            case 'check':
                paymentIcon = 'fa-file-invoice-dollar';
                paymentText = 'Check';
                break;
            case 'insurance':
                paymentIcon = 'fa-file-medical';
                paymentText = 'Insurance';
                break;
            case 'online':
                paymentIcon = 'fa-globe';
                paymentText = 'Online';
                break;
        }
    }
    
    // تحديد إذا كانت الفاتورة مختارة
    const isSelected = selectedInvoices.has(invoice.id);
    
    row.innerHTML = `
        <td>
            <input type="checkbox" class="invoice-checkbox" value="${invoice.id}" 
                   ${isSelected ? 'checked' : ''}
                   onchange="toggleInvoiceSelection('${invoice.id}')">
        </td>
        <td>
            <strong>${invoice.invoiceNumber}</strong><br>
            <small style="color: #7f8c8d;">${invoice.orderId}</small>
        </td>
        <td>
            <strong>${invoice.patient.name}</strong><br>
            <small style="color: #7f8c8d;">${invoice.patient.id}</small>
        </td>
        <td>${formatDate(invoice.date)}</td>
        <td class="invoice-amount ${amountClass}">$${invoice.amount.toFixed(2)}</td>
        <td>
            <span class="invoice-status ${statusClass}">
                <i class="fas fa-circle" style="font-size: 8px;"></i>
                ${statusText}
            </span>
        </td>
        <td>${formatDate(invoice.dueDate)}</td>
        <td>
            ${invoice.paymentMethod ? `
                <span class="payment-method">
                    <i class="fas ${paymentIcon}"></i>
                    ${paymentText}
                </span>
            ` : '<span style="color: #7f8c8d;">N/A</span>'}
        </td>
        <td>
            <button class="btn-icon" onclick="viewInvoiceDetails('${invoice.id}')" title="View Details">
                <i class="fas fa-eye"></i>
            </button>
            <button class="btn-icon" onclick="recordPaymentForInvoice('${invoice.id}')" title="Record Payment">
                <i class="fas fa-money-bill-wave"></i>
            </button>
            <button class="btn-icon" onclick="sendInvoice('${invoice.id}')" title="Send Invoice">
                <i class="fas fa-envelope"></i>
            </button>
        </td>
    `;
    
    // تظليل الصف إذا كان متأخراً
    if (invoice.status === 'overdue') {
        row.style.backgroundColor = 'rgba(231, 76, 60, 0.05)';
    }
    
    return row;
}

/**
 * تحديث الترقيم
 */
function updatePagination() {
    const totalPages = Math.ceil(filteredInvoices.length / pageSize);
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

/**
 * الصفحة التالية
 */
function nextPage() {
    const totalPages = Math.ceil(filteredInvoices.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        renderInvoicesTable();
        updatePagination();
    }
}

/**
 * الصفحة السابقة
 */
function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderInvoicesTable();
        updatePagination();
    }
}

/**
 * تبديل تحديد جميع الفواتير
 */
function toggleSelectAllInvoices() {
    const selectAll = document.getElementById('selectAllInvoices').checked;
    const checkboxes = document.querySelectorAll('.invoice-checkbox');
    
    selectedInvoices.clear();
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = selectAll;
        if (selectAll) {
            selectedInvoices.add(checkbox.value);
        }
    });
}

/**
 * تبديل تحديد فاتورة
 */
function toggleInvoiceSelection(invoiceId) {
    const checkbox = document.querySelector(`.invoice-checkbox[value="${invoiceId}"]`);
    
    if (checkbox.checked) {
        selectedInvoices.add(invoiceId);
    } else {
        selectedInvoices.delete(invoiceId);
    }
    
    // تحديث زر "تحديد الكل"
    const totalCheckboxes = document.querySelectorAll('.invoice-checkbox').length;
    const checkedCount = document.querySelectorAll('.invoice-checkbox:checked').length;
    document.getElementById('selectAllInvoices').checked = checkedCount === totalCheckboxes;
}

/**
 * تطبيق الفلاتر
 */
function applyFilters() {
    const status = document.getElementById('filterStatus').value;
    const dateRange = document.getElementById('filterDate').value;
    const patient = document.getElementById('filterPatient').value.toLowerCase();
    const invoiceNum = document.getElementById('filterInvoice').value.toLowerCase();
    
    filteredInvoices = billingData.invoices.filter(invoice => {
        // فلترة حسب الحالة
        if (status !== 'all' && invoice.status !== status) {
            return false;
        }
        
        // فلترة حسب المريض
        if (patient && !invoice.patient.name.toLowerCase().includes(patient) && 
            !invoice.patient.id.toLowerCase().includes(patient)) {
            return false;
        }
        
        // فلترة حسب رقم الفاتورة
        if (invoiceNum && !invoice.invoiceNumber.toLowerCase().includes(invoiceNum)) {
            return false;
        }
        
        // فلترة حسب النطاق الزمني
        if (dateRange !== 'all') {
            const invoiceDate = new Date(invoice.date);
            const today = new Date();
            
            switch(dateRange) {
                case 'today':
                    if (!isSameDay(invoiceDate, today)) return false;
                    break;
                case 'week':
                    const weekAgo = new Date(today);
                    weekAgo.setDate(today.getDate() - 7);
                    if (invoiceDate < weekAgo) return false;
                    break;
                case 'month':
                    const monthAgo = new Date(today);
                    monthAgo.setMonth(today.getMonth() - 1);
                    if (invoiceDate < monthAgo) return false;
                    break;
                case 'quarter':
                    const quarterAgo = new Date(today);
                    quarterAgo.setMonth(today.getMonth() - 3);
                    if (invoiceDate < quarterAgo) return false;
                    break;
                case 'year':
                    const yearAgo = new Date(today);
                    yearAgo.setFullYear(today.getFullYear() - 1);
                    if (invoiceDate < yearAgo) return false;
                    break;
            }
        }
        
        return true;
    });
    
    currentPage = 1;
    renderInvoicesTable();
    updatePagination();
    
    showNotification(`Found ${filteredInvoices.length} invoices`, 'success');
}

/**
 * التحقق من نفس اليوم
 */
function isSameDay(date1, date2) {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
}

/**
 * مسح الفلاتر
 */
function clearFilters() {
    document.getElementById('filterStatus').value = 'all';
    document.getElementById('filterDate').value = 'all';
    document.getElementById('filterPatient').value = '';
    document.getElementById('filterInvoice').value = '';
    
    filteredInvoices = [...billingData.invoices];
    currentPage = 1;
    renderInvoicesTable();
    updatePagination();
    
    showNotification('Filters cleared', 'info');
}

/**
 * فلترة حسب الحالة
 */
function filterByStatus(status) {
    document.getElementById('filterStatus').value = status;
    applyFilters();
}

/**
 * تغيير وضع العرض
 */
function changeViewMode() {
    const mode = document.querySelector('select[onchange="changeViewMode()"]').value;
    
    switch(mode) {
        case 'unpaid':
            document.getElementById('filterStatus').value = 'pending';
            document.getElementById('filterStatus').value = 'overdue';
            document.getElementById('filterStatus').value = 'partial';
            break;
        case 'recent':
            document.getElementById('filterDate').value = 'month';
            break;
        default:
            clearFilters();
            return;
    }
    
    applyFilters();
}

/**
 * عرض تفاصيل الفاتورة
 */
function viewInvoiceDetails(invoiceId) {
    const invoice = billingData.invoices.find(inv => inv.id === invoiceId);
    if (!invoice) {
        showNotification('Invoice not found', 'error');
        return;
    }
    
    const modalContent = document.getElementById('invoiceDetailsContent');
    
    // حساب الأيام المتأخرة
    const dueDate = new Date(invoice.dueDate);
    const today = new Date();
    const daysLate = Math.max(0, Math.floor((today - dueDate) / (1000 * 60 * 60 * 24)));
    
    let detailsHTML = `
        <div style="margin-bottom: 25px;">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 20px;">
                <div>
                    <h3 style="color: #2c3e50; margin-bottom: 5px;">${invoice.invoiceNumber}</h3>
                    <p style="color: #7f8c8d; margin-bottom: 15px;">Order: ${invoice.orderId}</p>
                </div>
                <div style="text-align: right;">
                    <span class="invoice-status status-${invoice.status}" style="font-size: 1rem;">
                        ${invoice.status.toUpperCase()}
                    </span>
                    ${daysLate > 0 ? `<div style="color: #e74c3c; font-size: 0.9rem; margin-top: 5px;">${daysLate} days overdue</div>` : ''}
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 25px;">
                <div>
                    <strong>Patient Information</strong><br>
                    ${invoice.patient.name}<br>
                    ID: ${invoice.patient.id}<br>
                    ${invoice.patient.phone}<br>
                    ${invoice.patient.email}
                </div>
                
                <div>
                    <strong>Invoice Details</strong><br>
                    Date: ${formatDate(invoice.date)}<br>
                    Due Date: ${formatDate(invoice.dueDate)}<br>
                    Created By: ${invoice.createdBy}<br>
                    Created: ${formatDateTime(invoice.createdAt)}
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <strong>Tests Included:</strong><br>
                ${invoice.tests.map(test => `<span class="badge badge-primary" style="margin: 2px;">${test}</span>`).join('')}
            </div>
            
            <div style="margin-bottom: 25px;">
                <h4 style="color: #2c3e50; margin-bottom: 15px;">Invoice Items</h4>
                <div style="background: #f8f9fa; border-radius: 8px; padding: 15px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="border-bottom: 2px solid #dee2e6;">
                                <th style="text-align: left; padding: 10px; color: #2c3e50;">Description</th>
                                <th style="text-align: right; padding: 10px; color: #2c3e50;">Quantity</th>
                                <th style="text-align: right; padding: 10px; color: #2c3e50;">Price</th>
                                <th style="text-align: right; padding: 10px; color: #2c3e50;">Total</th>
                            </tr>
                        </thead>
                        <tbody>
    `;
    
    // إضافة العناصر
    invoice.items.forEach(item => {
        detailsHTML += `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px;">${item.description}</td>
                <td style="text-align: right; padding: 10px;">${item.quantity}</td>
                <td style="text-align: right; padding: 10px;">$${item.price.toFixed(2)}</td>
                <td style="text-align: right; padding: 10px;">$${item.total.toFixed(2)}</td>
            </tr>
        `;
    });
    
    detailsHTML += `
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colspan="3" style="text-align: right; padding: 10px; font-weight: bold;">Total Amount:</td>
                                <td style="text-align: right; padding: 10px; font-weight: bold; color: #2c3e50;">$${invoice.amount.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td colspan="3" style="text-align: right; padding: 10px; font-weight: bold;">Paid Amount:</td>
                                <td style="text-align: right; padding: 10px; font-weight: bold; color: #27ae60;">$${invoice.paidAmount.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td colspan="3" style="text-align: right; padding: 10px; font-weight: bold;">Balance Due:</td>
                                <td style="text-align: right; padding: 10px; font-weight: bold; color: ${invoice.balance > 0 ? '#e74c3c' : '#27ae60'};">$${invoice.balance.toFixed(2)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            
            ${invoice.paymentMethod ? `
                <div style="margin-bottom: 20px;">
                    <strong>Payment Information:</strong><br>
                    Method: ${getPaymentMethodText(invoice.paymentMethod)}<br>
                    ${invoice.paymentDate ? `Date: ${formatDate(invoice.paymentDate)}` : ''}
                </div>
            ` : ''}
            
            ${invoice.notes ? `
                <div style="padding: 15px; background: #f8f9fa; border-radius: 8px;">
                    <strong>Notes:</strong> ${invoice.notes}
                </div>
            ` : ''}
        </div>
    `;
    
    modalContent.innerHTML = detailsHTML;
    document.getElementById('invoiceDetailsModal').style.display = 'block';
}

/**
 * الحصول على نص طريقة الدفع
 */
function getPaymentMethodText(method) {
    const methods = {
        'cash': 'Cash',
        'credit_card': 'Credit Card',
        'debit_card': 'Debit Card',
        'bank_transfer': 'Bank Transfer',
        'check': 'Check',
        'insurance': 'Insurance',
        'online': 'Online Payment'
    };
    return methods[method] || method;
}

/**
 * إغلاق تفاصيل الفاتورة
 */
function closeInvoiceDetails() {
    document.getElementById('invoiceDetailsModal').style.display = 'none';
}

/**
 * طباعة الفاتورة
 */
function printInvoice() {
    showNotification('Preparing invoice for printing...', 'info');
    
    setTimeout(() => {
        window.open('../reports/invoice.html', '_blank');
        showNotification('Invoice sent to printer', 'success');
    }, 500);
}

/**
 * إنشاء فاتورة جديدة
 */
function createNewInvoice() {
    showNotification('Redirecting to new invoice form...', 'info');
    
    setTimeout(() => {
        window.location.href = '../billing/create.html';
    }, 500);
}

/**
 * تسجيل دفعة
 */
function recordPayment() {
    const select = document.getElementById('paymentInvoice');
    select.innerHTML = '<option value="">Select an invoice...</option>';
    
    // إضافة الفواتير المعلقة
    billingData.invoices
        .filter(inv => inv.balance > 0)
        .forEach(invoice => {
            const option = document.createElement('option');
            option.value = invoice.id;
            option.textContent = `${invoice.invoiceNumber} - ${invoice.patient.name} - $${invoice.balance.toFixed(2)} due`;
            select.appendChild(option);
        });
    
    document.getElementById('recordPaymentModal').style.display = 'block';
}

/**
 * إغلاق نافذة تسجيل الدفعة
 */
function closePaymentModal() {
    document.getElementById('recordPaymentModal').style.display = 'none';
}

/**
 * تسجيل دفعة للفاتورة
 */
function recordPaymentForInvoice(invoiceId) {
    if (invoiceId) {
        const invoice = billingData.invoices.find(inv => inv.id === invoiceId);
        if (invoice) {
            const select = document.getElementById('paymentInvoice');
            select.value = invoiceId;
            document.getElementById('paymentAmount').value = invoice.balance.toFixed(2);
            document.getElementById('recordPaymentModal').style.display = 'block';
        }
    } else {
        recordPayment();
    }
}

/**
 * حفظ الدفعة
 */
function savePayment() {
    const invoiceId = document.getElementById('paymentInvoice').value;
    const amount = parseFloat(document.getElementById('paymentAmount').value);
    const method = document.getElementById('paymentMethod').value;
    const date = document.getElementById('paymentDate').value;
    const notes = document.getElementById('paymentNotes').value;
    const sendReceipt = document.getElementById('sendReceipt').checked;
    
    if (!invoiceId || !amount || amount <= 0) {
        showNotification('Please fill all required fields', 'error');
        return;
    }
    
    const invoice = billingData.invoices.find(inv => inv.id === invoiceId);
    if (!invoice) {
        showNotification('Invoice not found', 'error');
        return;
    }
    
    if (amount > invoice.balance) {
        showNotification('Payment amount cannot exceed balance due', 'error');
        return;
    }
    
    showNotification('Recording payment...', 'info');
    
    // تحديث الفاتورة
    invoice.paidAmount += amount;
    invoice.balance -= amount;
    
    if (invoice.balance === 0) {
        invoice.status = 'paid';
        invoice.paymentMethod = method;
        invoice.paymentDate = date;
    } else {
        invoice.status = 'partial';
        if (!invoice.paymentMethod) invoice.paymentMethod = method;
        if (!invoice.paymentDate) invoice.paymentDate = date;
    }
    
    // إضافة الدفعة إلى السجل
    const payment = {
        id: `PAY-${Date.now().toString().slice(-4)}`,
        invoiceId: invoiceId,
        amount: amount,
        date: date,
        method: method,
        reference: `${method.toUpperCase()}-${Date.now().toString().slice(-6)}`,
        recordedBy: 'Current User',
        notes: notes
    };
    
    billingData.payments.push(payment);
    
    // تحديث الإحصائيات
    updateStats();
    updateFinancialSummary();
    
    // تحديث الجدول
    renderInvoicesTable();
    
    // إرسال إيصال إذا طلب
    if (sendReceipt) {
        showNotification(`Payment recorded and receipt sent to ${invoice.patient.email}`, 'success');
    } else {
        showNotification('Payment recorded successfully', 'success');
    }
    
    closePaymentModal();
}

/**
 * إرسال الفاتورة
 */
function sendInvoice(invoiceId) {
    const invoice = billingData.invoices.find(inv => inv.id === invoiceId);
    if (!invoice) return;
    
    const email = prompt(`Send invoice to ${invoice.patient.email}? (Enter different email or press OK)`, invoice.patient.email);
    
    if (email) {
        showNotification(`Sending invoice to ${email}...`, 'info');
        
        setTimeout(() => {
            showNotification(`Invoice sent to ${email}`, 'success');
        }, 1500);
    }
}

/**
 * إرسال تذكير الدفع
 */
function sendReminders() {
    const overdueInvoices = billingData.invoices.filter(inv => 
        inv.status === 'overdue' || (inv.status === 'pending' && new Date(inv.dueDate) < new Date())
    );
    
    if (overdueInvoices.length === 0) {
        showNotification('No overdue invoices found', 'info');
        return;
    }
    
    if (confirm(`Send payment reminders for ${overdueInvoices.length} overdue invoices?`)) {
        showNotification(`Sending ${overdueInvoices.length} payment reminders...`, 'info');
        
        setTimeout(() => {
            showNotification('Payment reminders sent successfully', 'success');
        }, 2000);
    }
}

/**
 * معالجة دفعات الدُفعة
 */
function processBatchPayments() {
    if (selectedInvoices.size === 0) {
        showNotification('Please select invoices to process', 'warning');
        return;
    }
    
    const totalAmount = Array.from(selectedInvoices).reduce((sum, invoiceId) => {
        const invoice = billingData.invoices.find(inv => inv.id === invoiceId);
        return sum + (invoice ? invoice.balance : 0);
    }, 0);
    
    const method = prompt(`Process batch payment for $${totalAmount.toFixed(2)}?\nEnter payment method (cash/credit/bank/check):`, 'bank');
    
    if (method) {
        showNotification(`Processing batch payment for ${selectedInvoices.size} invoices...`, 'info');
        
        // محاكاة المعالجة
        setTimeout(() => {
            selectedInvoices.clear();
            document.getElementById('selectAllInvoices').checked = false;
            document.querySelectorAll('.invoice-checkbox').forEach(cb => cb.checked = false);
            
            showNotification(`Batch payment processed successfully`, 'success');
        }, 1500);
    }
}

/**
 * إنشاء تقرير مالي
 */
function generateFinancialReport() {
    document.getElementById('reportModal').style.display = 'block';
}

/**
 * إغلاق نافذة التقرير
 */
function closeReportModal() {
    document.getElementById('reportModal').style.display = 'none';
}

/**
 * إنشاء التقرير
 */
function generateReport() {
    const type = document.getElementById('reportType').value;
    const period = document.getElementById('reportPeriod').value;
    const format = document.getElementById('reportFormat').value;
    const includeDetails = document.getElementById('includeDetails').checked;
    
    showNotification(`Generating ${type} report...`, 'info');
    
    setTimeout(() => {
        const fileName = `financial-report-${new Date().toISOString().split('T')[0]}.${format}`;
        
        // محاكاة التصدير
        if (format === 'pdf') {
            window.open('../reports/financial-report.html', '_blank');
        } else {
            // إنشاء رابط تنزيل وهمي
            const link = document.createElement('a');
            link.href = '#';
            link.download = fileName;
            link.click();
        }
        
        showNotification(`Report generated: ${fileName}`, 'success');
        closeReportModal();
    }, 1500);
}

/**
 * تسوية الحسابات
 */
function reconcileAccounts() {
    showNotification('Reconciling accounts...', 'info');
    
    setTimeout(() => {
        showNotification('Accounts reconciled successfully', 'success');
    }, 2000);
}

/**
 * عرض سجل المدفوعات
 */
function viewPaymentHistory() {
    showNotification('Redirecting to payments page...', 'info');
    
    setTimeout(() => {
        window.location.href = '../billing/payments.html';
    }, 500);
}

/**
 * تصدير إلى Excel
 */
function exportToExcel() {
    showNotification('Exporting to Excel...', 'info');
    
    setTimeout(() => {
        const fileName = `invoices-${new Date().toISOString().split('T')[0]}.xlsx`;
        const link = document.createElement('a');
        link.href = '#';
        link.download = fileName;
        link.click();
        
        showNotification(`Exported to ${fileName}`, 'success');
    }, 1000);
}

/**
 * تصدير إلى PDF
 */
function exportToPDF() {
    showNotification('Exporting to PDF...', 'info');
    
    setTimeout(() => {
        window.open('../reports/invoices-pdf.html', '_blank');
        showNotification('PDF generated successfully', 'success');
    }, 1000);
}

/**
 * إنشاء مخطط الإيرادات
 */
function generateRevenueChart() {
    showNotification('Generating revenue chart...', 'info');
    
    setTimeout(() => {
        const chartContainer = document.querySelector('.chart-container');
        chartContainer.innerHTML = `
            <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                <div style="text-align: center;">
                    <div style="display: flex; align-items: flex-end; justify-content: center; height: 200px; gap: 20px; margin-bottom: 20px;">
                        <div style="width: 30px; background: #3498db; height: 180px;" title="Jan: $8,450"></div>
                        <div style="width: 30px; background: #2ecc71; height: 160px;" title="Feb: $7,520"></div>
                        <div style="width: 30px; background: #9b59b6; height: 200px;" title="Mar: $8,450"></div>
                        <div style="width: 30px; background: #e74c3c; height: 140px;" title="Apr: $6,320"></div>
                        <div style="width: 30px; background: #f39c12; height: 175px;" title="May: $7,890"></div>
                    </div>
                    <div style="display: flex; justify-content: center; gap: 20px;">
                        <span style="font-size: 0.8rem; color: #7f8c8d;">Jan</span>
                        <span style="font-size: 0.8rem; color: #7f8c8d;">Feb</span>
                        <span style="font-size: 0.8rem; color: #7f8c8d;">Mar</span>
                        <span style="font-size: 0.8rem; color: #7f8c8d;">Apr</span>
                        <span style="font-size: 0.8rem; color: #7f8c8d;">May</span>
                    </div>
                    <div style="margin-top: 20px; color: #2c3e50; font-weight: bold;">Monthly Revenue Trend</div>
                </div>
            </div>
        `;
        
        showNotification('Revenue chart generated', 'success');
    }, 800);
}

/**
 * إنشاء مخطط الحالة
 */
function generateStatusChart() {
    showNotification('Generating status chart...', 'info');
    
    setTimeout(() => {
        const chartContainer = document.querySelectorAll('.chart-container')[1];
        chartContainer.innerHTML = `
            <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                <div style="text-align: center;">
                    <div style="width: 200px; height: 200px; border-radius: 50%; background: conic-gradient(
                        #27ae60 0% 77%,
                        #f39c12 77% 94%,
                        #e74c3c 94% 100%
                    ); margin: 0 auto 20px; position: relative;">
                        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                             width: 100px; height: 100px; background: white; border-radius: 50%;"></div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
                        <div><span style="display: inline-block; width: 15px; height: 15px; background: #27ae60; margin-right: 10px;"></span> Paid (77%)</div>
                        <div><span style="display: inline-block; width: 15px; height: 15px; background: #f39c12; margin-right: 10px;"></span> Pending (17%)</div>
                        <div><span style="display: inline-block; width: 15px; height: 15px; background: #e74c3c; margin-right: 10px;"></span> Overdue (6%)</div>
                    </div>
                </div>
            </div>
        `;
        
        showNotification('Status chart generated', 'success');
    }, 800);
}

/**
 * تنسيق التاريخ
 */
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

/**
 * تنسيق التاريخ والوقت
 */
function formatDateTime(dateTimeString) {
    if (!dateTimeString) return 'N/A';
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * إعداد مستمعي الأحداث
 */
function setupBillingEventListeners() {
    // إغلاق النوافذ المنبثقة
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // اختصارات لوحة المفاتيح
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'f':
                    e.preventDefault();
                    document.getElementById('filterInvoice').focus();
                    break;
                case 'n':
                    e.preventDefault();
                    createNewInvoice();
                    break;
                case 'p':
                    e.preventDefault();
                    recordPayment();
                    break;
                case 'e':
                    e.preventDefault();
                    exportToExcel();
                    break;
            }
        }
        
        // التنقل بين الصفحات
        if (e.key === 'ArrowRight') nextPage();
        if (e.key === 'ArrowLeft') previousPage();
    });
    
    // تغيير النطاق الزمني المخصص
    document.getElementById('filterDate').addEventListener('change', function() {
        if (this.value === 'custom') {
            // يمكن إضافة مدخلات التواريخ المخصصة هنا
            alert('Please use the advanced filter options for custom date ranges');
            this.value = 'all';
        }
    });
    
    // تغيير نوع التقرير المخصص
    document.getElementById('reportPeriod').addEventListener('change', function() {
        const customRange = document.getElementById('customDateRange');
        customRange.style.display = this.value === 'custom' ? 'block' : 'none';
    });
}

// جعل الدوال متاحة عالمياً
window.applyFilters = applyFilters;
window.clearFilters = clearFilters;
window.filterByStatus = filterByStatus;
window.changeViewMode = changeViewMode;
window.nextPage = nextPage;
window.previousPage = previousPage;
window.toggleSelectAllInvoices = toggleSelectAllInvoices;
window.toggleInvoiceSelection = toggleInvoiceSelection;
window.viewInvoiceDetails = viewInvoiceDetails;
window.closeInvoiceDetails = closeInvoiceDetails;
window.printInvoice = printInvoice;
window.createNewInvoice = createNewInvoice;
window.recordPayment = recordPayment;
window.closePaymentModal = closePaymentModal;
window.recordPaymentForInvoice = recordPaymentForInvoice;
window.savePayment = savePayment;
window.sendInvoice = sendInvoice;
window.sendReminders = sendReminders;
window.processBatchPayments = processBatchPayments;
window.generateFinancialReport = generateFinancialReport;
window.closeReportModal = closeReportModal;
window.generateReport = generateReport;
window.reconcileAccounts = reconcileAccounts;
window.viewPaymentHistory = viewPaymentHistory;
window.exportToExcel = exportToExcel;
window.exportToPDF = exportToPDF;
window.generateRevenueChart = generateRevenueChart;
window.generateStatusChart = generateStatusChart;