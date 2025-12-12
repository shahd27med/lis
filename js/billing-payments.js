/**
 * billing-payments.js
 * إدارة المدفوعات وسجل الدفعات
 */

// بيانات تجريبية للمدفوعات
const paymentsData = {
    stats: {
        today: 2450.00,
        week: 12850.00,
        month: 38750.00,
        total: 245820.50,
        average: 185.75
    },
    
    paymentMethods: [
        { method: 'credit_card', name: 'Credit Card', amount: 125400.50, percentage: 51, count: 675, icon: 'fa-credit-card', color: '#3498db' },
        { method: 'insurance', name: 'Insurance', amount: 75420.00, percentage: 30.7, count: 420, icon: 'fa-file-medical', color: '#1abc9c' },
        { method: 'cash', name: 'Cash', amount: 28450.00, percentage: 11.6, count: 153, icon: 'fa-money-bill-wave', color: '#27ae60' },
        { method: 'bank_transfer', name: 'Bank Transfer', amount: 12500.00, percentage: 5.1, count: 68, icon: 'fa-university', color: '#9b59b6' },
        { method: 'online', name: 'Online Payment', amount: 3050.00, percentage: 1.2, count: 42, icon: 'fa-globe', color: '#f39c12' },
        { method: 'check', name: 'Check', amount: 1000.00, percentage: 0.4, count: 5, icon: 'fa-file-invoice-dollar', color: '#e74c3c' }
    ],
    
    payments: [
        {
            id: "PAY-2024-001",
            paymentNumber: "PAY-2024-001",
            invoiceId: "INV-2024-001",
            invoiceNumber: "INV-2024-001",
            patient: {
                id: "P-1001",
                name: "John Smith",
                phone: "+1 (555) 123-4567",
                email: "john.smith@email.com"
            },
            date: "2024-03-12",
            time: "14:30",
            amount: 185.50,
            method: "credit_card",
            reference: "CC-789012",
            status: "success",
            recordedBy: "Sarah Johnson",
            recordedAt: "2024-03-12 14:35",
            notes: "Payment received via Visa card",
            receiptSent: true,
            receiptSentAt: "2024-03-12 14:40",
            items: [
                { description: "Complete Blood Count", amount: 45.00 },
                { description: "Urinalysis", amount: 25.00 },
                { description: "Service Fee", amount: 15.50 },
                { description: "Tax", amount: 100.00 }
            ]
        },
        {
            id: "PAY-2024-002",
            paymentNumber: "PAY-2024-002",
            invoiceId: "INV-2024-004",
            invoiceNumber: "INV-2024-004",
            patient: {
                id: "P-1004",
                name: "Emily Wilson",
                phone: "+1 (555) 321-6547",
                email: "emily.w@email.com"
            },
            date: "2024-03-15",
            time: "11:15",
            amount: 300.00,
            method: "bank_transfer",
            reference: "BT-456789",
            status: "success",
            recordedBy: "Dr. Ahmed",
            recordedAt: "2024-03-15 11:20",
            notes: "Bank transfer received, partial payment",
            receiptSent: true,
            receiptSentAt: "2024-03-15 11:25",
            items: [
                { description: "Partial payment for invoice", amount: 300.00 }
            ]
        },
        {
            id: "PAY-2024-003",
            paymentNumber: "PAY-2024-003",
            invoiceId: "INV-2024-005",
            invoiceNumber: "INV-2024-005",
            patient: {
                id: "P-1005",
                name: "Michael Brown",
                phone: "+1 (555) 789-0123",
                email: "m.brown@email.com"
            },
            date: "2024-03-18",
            time: "09:00",
            amount: 85.00,
            method: "cash",
            reference: "CASH-001",
            status: "success",
            recordedBy: "Reception",
            recordedAt: "2024-03-18 09:05",
            notes: "Paid in cash at reception desk",
            receiptSent: true,
            receiptSentAt: "2024-03-18 09:10",
            items: [
                { description: "Basic Metabolic Panel", amount: 65.00 },
                { description: "Service Fee", amount: 20.00 }
            ]
        },
        {
            id: "PAY-2024-004",
            paymentNumber: "PAY-2024-004",
            invoiceId: "INV-2024-008",
            invoiceNumber: "INV-2024-008",
            patient: {
                id: "P-1008",
                name: "Anna Garcia",
                phone: "+1 (555) 345-6789",
                email: "a.garcia@email.com"
            },
            date: "2024-03-22",
            time: "14:45",
            amount: 100.00,
            method: "debit_card",
            reference: "DC-123456",
            status: "success",
            recordedBy: "Reception",
            recordedAt: "2024-03-22 14:50",
            notes: "First installment of payment plan",
            receiptSent: true,
            receiptSentAt: "2024-03-22 14:55",
            items: [
                { description: "Payment plan installment", amount: 100.00 }
            ]
        },
        {
            id: "PAY-2024-005",
            paymentNumber: "PAY-2024-005",
            invoiceId: "INV-2024-010",
            invoiceNumber: "INV-2024-010",
            patient: {
                id: "P-1010",
                name: "Thomas Lee",
                phone: "+1 (555) 567-8901",
                email: "t.lee@email.com"
            },
            date: "2024-03-20",
            time: "16:20",
            amount: 450.00,
            method: "online",
            reference: "ONL-789012",
            status: "pending",
            recordedBy: "System",
            recordedAt: "2024-03-20 16:25",
            notes: "Online payment pending verification",
            receiptSent: false,
            receiptSentAt: null,
            items: [
                { description: "Comprehensive Blood Test", amount: 300.00 },
                { description: "Consultation Fee", amount: 150.00 }
            ]
        },
        {
            id: "PAY-2024-006",
            paymentNumber: "PAY-2024-006",
            invoiceId: "INV-2024-012",
            invoiceNumber: "INV-2024-012",
            patient: {
                id: "P-1012",
                name: "Jennifer Park",
                phone: "+1 (555) 678-9012",
                email: "j.park@email.com"
            },
            date: "2024-03-19",
            time: "13:10",
            amount: 320.00,
            method: "credit_card",
            reference: "CC-345678",
            status: "failed",
            recordedBy: "System",
            recordedAt: "2024-03-19 13:15",
            notes: "Credit card declined - insufficient funds",
            receiptSent: false,
            receiptSentAt: null,
            items: [
                { description: "Thyroid Panel", amount: 150.00 },
                { description: "Hormone Tests", amount: 170.00 }
            ]
        },
        {
            id: "PAY-2024-007",
            paymentNumber: "PAY-2024-007",
            invoiceId: "INV-2024-003",
            invoiceNumber: "INV-2024-003",
            patient: {
                id: "P-1003",
                name: "Robert Chen",
                phone: "+1 (555) 456-7890",
                email: "r.chen@email.com"
            },
            date: "2024-02-10",
            time: "10:30",
            amount: 150.00,
            method: "check",
            reference: "CHK-123456",
            status: "refunded",
            recordedBy: "Sarah Johnson",
            recordedAt: "2024-02-10 10:35",
            notes: "Check payment refunded - service cancelled",
            receiptSent: true,
            receiptSentAt: "2024-02-15 09:20",
            items: [
                { description: "Urinalysis", amount: 25.00 },
                { description: "Culture Test", amount: 125.00 }
            ]
        },
        {
            id: "PAY-2024-008",
            paymentNumber: "PAY-2024-008",
            invoiceId: "INV-2024-015",
            invoiceNumber: "INV-2024-015",
            patient: {
                id: "P-1015",
                name: "David Kim",
                phone: "+1 (555) 789-1234",
                email: "d.kim@email.com"
            },
            date: "2024-03-25",
            time: "11:45",
            amount: 625.00,
            method: "insurance",
            reference: "INS-789012",
            status: "success",
            recordedBy: "Insurance Dept",
            recordedAt: "2024-03-25 11:50",
            notes: "Insurance claim approved and paid",
            receiptSent: true,
            receiptSentAt: "2024-03-25 12:00",
            items: [
                { description: "MRI Scan", amount: 500.00 },
                { description: "Radiology Fee", amount: 125.00 }
            ]
        }
    ],
    
    // الفواتير المعلقة (لنافذة تسجيل الدفعات الجديدة)
    pendingInvoices: [
        {
            id: "INV-2024-002",
            invoiceNumber: "INV-2024-002",
            patient: { name: "Sarah Johnson", id: "P-1002" },
            amount: 320.00,
            balance: 320.00,
            dueDate: "2024-03-29"
        },
        {
            id: "INV-2024-003",
            invoiceNumber: "INV-2024-003",
            patient: { name: "Robert Chen", id: "P-1003" },
            amount: 150.00,
            balance: 150.00,
            dueDate: "2024-03-13"
        },
        {
            id: "INV-2024-006",
            invoiceNumber: "INV-2024-006",
            patient: { name: "Lisa Taylor", id: "P-1006" },
            amount: 420.00,
            balance: 420.00,
            dueDate: "2024-04-03"
        },
        {
            id: "INV-2024-007",
            invoiceNumber: "INV-2024-007",
            patient: { name: "David Miller", id: "P-1007" },
            amount: 750.00,
            balance: 750.00,
            dueDate: "2024-03-01"
        }
    ]
};

// متغيرات عامة
let currentPaymentPage = 1;
const paymentPageSize = 10;
let filteredPayments = [];
let currentPaymentForRefund = null;

/**
 * تهيئة صفحة المدفوعات
 */
function initializePayments() {
    // تحديث الإحصائيات
    updatePaymentStats();
    
    // تحميل طرق الدفع
    loadPaymentMethods();
    
    // تحميل المدفوعات
    loadPayments();
    
    // إعداد مستمعي الأحداث
    setupPaymentEventListeners();
    
    // إظهار إشعار
    showNotification('Payments system loaded successfully', 'success');
}

/**
 * تحديث إحصائيات المدفوعات
 */
function updatePaymentStats() {
    const stats = paymentsData.stats;
    
    document.getElementById('todayPayments').textContent = `$${stats.today.toFixed(2)}`;
    document.getElementById('weekPayments').textContent = `$${stats.week.toFixed(2)}`;
    document.getElementById('monthPayments').textContent = `$${stats.month.toFixed(2)}`;
    document.getElementById('totalPayments').textContent = `$${stats.total.toFixed(2)}`;
    document.getElementById('averagePayment').textContent = `$${stats.average.toFixed(2)}`;
}

/**
 * تحميل طرق الدفع
 */
function loadPaymentMethods() {
    const container = document.getElementById('methodsGrid');
    container.innerHTML = '';
    
    paymentsData.paymentMethods.forEach(method => {
        const methodCard = createMethodCard(method);
        container.appendChild(methodCard);
    });
}

/**
 * إنشاء بطاقة طريقة الدفع
 */
function createMethodCard(method) {
    const card = document.createElement('div');
    card.className = 'method-card';
    card.onclick = () => filterByMethod(method.method);
    
    card.innerHTML = `
        <div class="method-icon" style="background: ${method.color}; color: white;">
            <i class="fas ${method.icon}"></i>
        </div>
        <div style="font-weight: 600; color: #2c3e50; margin-bottom: 5px;">${method.name}</div>
        <div style="color: #7f8c8d; font-size: 0.9rem; margin-bottom: 5px;">
            $${method.amount.toLocaleString('en-US', {minimumFractionDigits: 2})}
        </div>
        <div style="background: #eee; height: 6px; border-radius: 3px; margin-top: 10px;">
            <div style="width: ${method.percentage}%; height: 100%; background: ${method.color}; border-radius: 3px;"></div>
        </div>
        <div style="font-size: 0.8rem; color: #7f8c8d; margin-top: 5px;">${method.percentage}% • ${method.count} payments</div>
    `;
    
    return card;
}

/**
 * تحميل المدفوعات
 */
function loadPayments() {
    filteredPayments = [...paymentsData.payments];
    renderPaymentsTable();
    updatePaymentPagination();
}

/**
 * عرض جدول المدفوعات
 */
function renderPaymentsTable() {
    const tbody = document.getElementById('paymentsTableBody');
    const emptyState = document.getElementById('emptyPayments');
    
    if (filteredPayments.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = '';
    
    // حساب المؤشرات للصفحة الحالية
    const startIndex = (currentPaymentPage - 1) * paymentPageSize;
    const endIndex = Math.min(startIndex + paymentPageSize, filteredPayments.length);
    const pagePayments = filteredPayments.slice(startIndex, endIndex);
    
    pagePayments.forEach(payment => {
        const row = createPaymentTableRow(payment);
        tbody.appendChild(row);
    });
    
    // تحديث العداد
    document.getElementById('showingPaymentsCount').textContent = 
        `Showing ${filteredPayments.length} payments`;
    document.getElementById('paymentPageStart').textContent = startIndex + 1;
    document.getElementById('paymentPageEnd').textContent = endIndex;
    document.getElementById('paymentTotalCount').textContent = filteredPayments.length;
}

/**
 * إنشاء صف جدول للدفعة
 */
function createPaymentTableRow(payment) {
    const row = document.createElement('tr');
    
    // تحديد حالة الدفعة
    let statusClass = '';
    let statusText = '';
    
    switch(payment.status) {
        case 'success':
            statusClass = 'status-success';
            statusText = 'Success';
            break;
        case 'pending':
            statusClass = 'status-pending';
            statusText = 'Pending';
            break;
        case 'failed':
            statusClass = 'status-failed';
            statusText = 'Failed';
            break;
        case 'refunded':
            statusClass = 'status-refunded';
            statusText = 'Refunded';
            break;
    }
    
    // تحديد لون طريقة الدفع
    let methodClass = '';
    let methodIcon = '';
    
    switch(payment.method) {
        case 'cash':
            methodClass = 'method-cash';
            methodIcon = 'fa-money-bill-wave';
            break;
        case 'credit_card':
        case 'debit_card':
            methodClass = 'method-card';
            methodIcon = 'fa-credit-card';
            break;
        case 'bank_transfer':
            methodClass = 'method-bank';
            methodIcon = 'fa-university';
            break;
        case 'check':
            methodClass = 'method-check';
            methodIcon = 'fa-file-invoice-dollar';
            break;
        case 'insurance':
            methodClass = 'method-insurance';
            methodIcon = 'fa-file-medical';
            break;
        case 'online':
            methodClass = 'method-online';
            methodIcon = 'fa-globe';
            break;
    }
    
    row.innerHTML = `
        <td>
            <strong>${payment.paymentNumber}</strong><br>
            <small style="color: #7f8c8d;">${payment.reference}</small>
        </td>
        <td>${payment.invoiceNumber}</td>
        <td>
            <strong>${payment.patient.name}</strong><br>
            <small style="color: #7f8c8d;">${payment.patient.id}</small>
        </td>
        <td>
            ${formatDate(payment.date)}<br>
            <small style="color: #7f8c8d;">${payment.time}</small>
        </td>
        <td>
            <span style="font-weight: 700; color: ${payment.status === 'success' ? '#27ae60' : payment.status === 'refunded' ? '#3498db' : '#f39c12'}">
                $${payment.amount.toFixed(2)}
            </span>
        </td>
        <td>
            <span class="payment-method-badge ${methodClass}">
                <i class="fas ${methodIcon}"></i>
                ${getPaymentMethodText(payment.method)}
            </span>
        </td>
        <td>
            <span class="payment-status ${statusClass}">
                <i class="fas fa-circle" style="font-size: 8px;"></i>
                ${statusText}
            </span>
        </td>
        <td>${payment.recordedBy}</td>
        <td>
            <button class="btn-icon" onclick="viewPaymentDetails('${payment.id}')" title="View Details">
                <i class="fas fa-eye"></i>
            </button>
            <button class="btn-icon" onclick="printPayment('${payment.id}')" title="Print Receipt">
                <i class="fas fa-print"></i>
            </button>
            ${payment.status === 'success' ? `
                <button class="btn-icon" onclick="initiateRefund('${payment.id}')" title="Refund" style="color: #f39c12;">
                    <i class="fas fa-exchange-alt"></i>
                </button>
            ` : ''}
        </td>
    `;
    
    return row;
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
        'online': 'Online'
    };
    return methods[method] || method;
}

/**
 * تحديث ترقيم المدفوعات
 */
function updatePaymentPagination() {
    const totalPages = Math.ceil(filteredPayments.length / paymentPageSize);
    const prevBtn = document.getElementById('prevPaymentBtn');
    const nextBtn = document.getElementById('nextPaymentBtn');
    
    prevBtn.disabled = currentPaymentPage === 1;
    nextBtn.disabled = currentPaymentPage === totalPages || totalPages === 0;
}

/**
 * الصفحة التالية للمدفوعات
 */
function nextPaymentPage() {
    const totalPages = Math.ceil(filteredPayments.length / paymentPageSize);
    if (currentPaymentPage < totalPages) {
        currentPaymentPage++;
        renderPaymentsTable();
        updatePaymentPagination();
    }
}

/**
 * الصفحة السابقة للمدفوعات
 */
function previousPaymentPage() {
    if (currentPaymentPage > 1) {
        currentPaymentPage--;
        renderPaymentsTable();
        updatePaymentPagination();
    }
}

/**
 * تطبيق فلاتر المدفوعات
 */
function applyPaymentFilters() {
    const dateRange = document.getElementById('filterPaymentDate').value;
    const method = document.getElementById('filterPaymentMethod').value;
    const status = document.getElementById('filterPaymentStatus').value;
    const patient = document.getElementById('filterPaymentPatient').value.toLowerCase();
    
    filteredPayments = paymentsData.payments.filter(payment => {
        // فلترة حسب النطاق الزمني
        if (dateRange !== 'all') {
            const paymentDate = new Date(payment.date);
            const today = new Date();
            
            switch(dateRange) {
                case 'today':
                    if (!isSameDay(paymentDate, today)) return false;
                    break;
                case 'week':
                    const weekAgo = new Date(today);
                    weekAgo.setDate(today.getDate() - 7);
                    if (paymentDate < weekAgo) return false;
                    break;
                case 'month':
                    const monthAgo = new Date(today);
                    monthAgo.setMonth(today.getMonth() - 1);
                    if (paymentDate < monthAgo) return false;
                    break;
                case 'quarter':
                    const quarterAgo = new Date(today);
                    quarterAgo.setMonth(today.getMonth() - 3);
                    if (paymentDate < quarterAgo) return false;
                    break;
                case 'year':
                    const yearAgo = new Date(today);
                    yearAgo.setFullYear(today.getFullYear() - 1);
                    if (paymentDate < yearAgo) return false;
                    break;
            }
        }
        
        // فلترة حسب طريقة الدفع
        if (method !== 'all' && payment.method !== method) {
            return false;
        }
        
        // فلترة حسب الحالة
        if (status !== 'all' && payment.status !== status) {
            return false;
        }
        
        // فلترة حسب المريض
        if (patient && !payment.patient.name.toLowerCase().includes(patient) && 
            !payment.patient.id.toLowerCase().includes(patient)) {
            return false;
        }
        
        return true;
    });
    
    currentPaymentPage = 1;
    renderPaymentsTable();
    updatePaymentPagination();
    
    showNotification(`Found ${filteredPayments.length} payments`, 'success');
}

/**
 * مسح فلاتر المدفوعات
 */
function clearPaymentFilters() {
    document.getElementById('filterPaymentDate').value = 'all';
    document.getElementById('filterPaymentMethod').value = 'all';
    document.getElementById('filterPaymentStatus').value = 'all';
    document.getElementById('filterPaymentPatient').value = '';
    
    filteredPayments = [...paymentsData.payments];
    currentPaymentPage = 1;
    renderPaymentsTable();
    updatePaymentPagination();
    
    showNotification('Filters cleared', 'info');
}

/**
 * فلترة حسب التاريخ
 */
function filterByDate(range) {
    document.getElementById('filterPaymentDate').value = range;
    applyPaymentFilters();
}

/**
 * فلترة حسب طريقة الدفع
 */
function filterByMethod(method) {
    document.getElementById('filterPaymentMethod').value = method;
    applyPaymentFilters();
}

/**
 * مسح فلترة التاريخ
 */
function clearDateFilter() {
    document.getElementById('filterPaymentDate').value = 'all';
    applyPaymentFilters();
}

/**
 * تغيير طريقة عرض المدفوعات
 */
function changePaymentView() {
    const view = document.querySelector('select[onchange="changePaymentView()"]').value;
    
    switch(view) {
        case 'recent':
            document.getElementById('filterPaymentDate').value = 'month';
            break;
        case 'large':
            filteredPayments = paymentsData.payments.filter(p => p.amount > 500);
            currentPaymentPage = 1;
            renderPaymentsTable();
            updatePaymentPagination();
            return;
        case 'failed':
            document.getElementById('filterPaymentStatus').value = 'failed';
            break;
        default:
            clearPaymentFilters();
            return;
    }
    
    applyPaymentFilters();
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
 * عرض تفاصيل الدفعة
 */
function viewPaymentDetails(paymentId) {
    const payment = paymentsData.payments.find(p => p.id === paymentId);
    if (!payment) {
        showNotification('Payment not found', 'error');
        return;
    }
    
    const modalContent = document.getElementById('paymentDetailsContent');
    
    // تحديد أيقونة طريقة الدفع
    let methodIcon = '';
    let methodColor = '';
    
    switch(payment.method) {
        case 'cash':
            methodIcon = 'fa-money-bill-wave';
            methodColor = '#27ae60';
            break;
        case 'credit_card':
        case 'debit_card':
            methodIcon = 'fa-credit-card';
            methodColor = '#3498db';
            break;
        case 'bank_transfer':
            methodIcon = 'fa-university';
            methodColor = '#9b59b6';
            break;
        case 'check':
            methodIcon = 'fa-file-invoice-dollar';
            methodColor = '#e74c3c';
            break;
        case 'insurance':
            methodIcon = 'fa-file-medical';
            methodColor = '#1abc9c';
            break;
        case 'online':
            methodIcon = 'fa-globe';
            methodColor = '#f39c12';
            break;
    }
    
    let detailsHTML = `
        <div style="margin-bottom: 25px;">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 20px;">
                <div>
                    <h3 style="color: #2c3e50; margin-bottom: 5px;">${payment.paymentNumber}</h3>
                    <p style="color: #7f8c8d; margin-bottom: 15px;">Reference: ${payment.reference}</p>
                </div>
                <div style="text-align: right;">
                    <span class="payment-status status-${payment.status}" style="font-size: 1rem;">
                        ${payment.status.toUpperCase()}
                    </span>
                </div>
            </div>
            
            <div class="payment-info-grid">
                <div>
                    <strong>Patient Information</strong><br>
                    ${payment.patient.name}<br>
                    ID: ${payment.patient.id}<br>
                    ${payment.patient.phone}<br>
                    ${payment.patient.email}
                </div>
                
                <div>
                    <strong>Invoice Details</strong><br>
                    Invoice: ${payment.invoiceNumber}<br>
                    Date: ${formatDate(payment.date)} ${payment.time}<br>
                    Recorded By: ${payment.recordedBy}<br>
                    Recorded: ${formatDateTime(payment.recordedAt)}
                </div>
                
                <div>
                    <strong>Payment Details</strong><br>
                    Amount: <span style="font-weight: 700; color: #27ae60;">$${payment.amount.toFixed(2)}</span><br>
                    Method: <span style="color: ${methodColor};">
                        <i class="fas ${methodIcon}"></i> ${getPaymentMethodText(payment.method)}
                    </span><br>
                    Reference: ${payment.reference}<br>
                    Receipt: ${payment.receiptSent ? 'Sent' : 'Not Sent'}
                </div>
            </div>
            
            <div style="margin-bottom: 25px;">
                <h4 style="color: #2c3e50; margin-bottom: 15px;">Payment Items</h4>
                <div style="background: #f8f9fa; border-radius: 8px; padding: 15px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="border-bottom: 2px solid #dee2e6;">
                                <th style="text-align: left; padding: 10px; color: #2c3e50;">Description</th>
                                <th style="text-align: right; padding: 10px; color: #2c3e50;">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
    `;
    
    // إضافة العناصر
    payment.items.forEach(item => {
        detailsHTML += `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px;">${item.description}</td>
                <td style="text-align: right; padding: 10px;">$${item.amount.toFixed(2)}</td>
            </tr>
        `;
    });
    
    detailsHTML += `
                        </tbody>
                        <tfoot>
                            <tr>
                                <td style="text-align: right; padding: 10px; font-weight: bold;">Total Amount:</td>
                                <td style="text-align: right; padding: 10px; font-weight: bold; color: #2c3e50;">$${payment.amount.toFixed(2)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            
            ${payment.notes ? `
                <div style="padding: 15px; background: #f8f9fa; border-radius: 8px; margin-bottom: 20px;">
                    <strong>Notes:</strong> ${payment.notes}
                </div>
            ` : ''}
            
            ${payment.receiptSent ? `
                <div style="padding: 15px; background: rgba(39, 174, 96, 0.1); border-radius: 8px;">
                    <strong><i class="fas fa-check-circle" style="color: #27ae60;"></i> Receipt Sent</strong><br>
                    Receipt was sent to patient on ${formatDateTime(payment.receiptSentAt)}
                </div>
            ` : ''}
        </div>
    `;
    
    modalContent.innerHTML = detailsHTML;
    
    // إخفاء زر الاسترداد إذا تم استرداد الدفعة بالفعل
    const refundBtn = document.getElementById('refundBtn');
    if (payment.status === 'refunded') {
        refundBtn.style.display = 'none';
    } else {
        refundBtn.style.display = 'inline-block';
        refundBtn.onclick = () => initiateRefund(payment.id);
    }
    
    document.getElementById('paymentDetailsModal').style.display = 'block';
}

/**
 * إغلاق تفاصيل الدفعة
 */
function closePaymentDetails() {
    document.getElementById('paymentDetailsModal').style.display = 'none';
}

/**
 * طباعة إيصال الدفعة
 */
function printPaymentReceipt() {
    showNotification('Preparing receipt for printing...', 'info');
    
    setTimeout(() => {
        window.open('../reports/receipt.html', '_blank');
        showNotification('Receipt sent to printer', 'success');
    }, 500);
}

/**
 * تسجيل دفعة جديدة
 */
function recordNewPayment() {
    const select = document.getElementById('newPaymentInvoice');
    select.innerHTML = '<option value="">Select an invoice...</option>';
    
    // إضافة الفواتير المعلقة
    paymentsData.pendingInvoices.forEach(invoice => {
        const option = document.createElement('option');
        option.value = invoice.id;
        option.textContent = `${invoice.invoiceNumber} - ${invoice.patient.name} - $${invoice.balance.toFixed(2)} due (Due: ${formatDate(invoice.dueDate)})`;
        select.appendChild(option);
    });
    
    // إعادة تعيين الحقول
    document.getElementById('newPaymentAmount').value = '';
    document.getElementById('newPaymentMethod').value = 'cash';
    document.getElementById('newPaymentReference').value = '';
    document.getElementById('newPaymentNotes').value = '';
    document.getElementById('sendPaymentReceipt').checked = true;
    
    document.getElementById('recordPaymentModalPayments').style.display = 'block';
}

/**
 * تحديث مبلغ الدفع عند اختيار الفاتورة
 */
function updatePaymentAmount() {
    const invoiceId = document.getElementById('newPaymentInvoice').value;
    if (!invoiceId) return;
    
    const invoice = paymentsData.pendingInvoices.find(inv => inv.id === invoiceId);
    if (invoice) {
        document.getElementById('newPaymentAmount').value = invoice.balance.toFixed(2);
    }
}

/**
 * إغلاق نافذة تسجيل الدفعة
 */
function closeRecordPaymentModal() {
    document.getElementById('recordPaymentModalPayments').style.display = 'none';
}

/**
 * حفظ الدفعة الجديدة
 */
function saveNewPayment() {
    const invoiceId = document.getElementById('newPaymentInvoice').value;
    const amount = parseFloat(document.getElementById('newPaymentAmount').value);
    const method = document.getElementById('newPaymentMethod').value;
    const date = document.getElementById('newPaymentDate').value;
    const reference = document.getElementById('newPaymentReference').value.trim();
    const notes = document.getElementById('newPaymentNotes').value.trim();
    const sendReceipt = document.getElementById('sendPaymentReceipt').checked;
    
    if (!invoiceId || !amount || amount <= 0 || !reference) {
        showNotification('Please fill all required fields', 'error');
        return;
    }
    
    const invoice = paymentsData.pendingInvoices.find(inv => inv.id === invoiceId);
    if (!invoice) {
        showNotification('Invoice not found', 'error');
        return;
    }
    
    if (amount > invoice.balance) {
        showNotification('Payment amount cannot exceed balance due', 'error');
        return;
    }
    
    showNotification('Recording new payment...', 'info');
    
    // إنشاء دفعة جديدة
    const newPayment = {
        id: `PAY-${new Date().getFullYear()}-${String(paymentsData.payments.length + 1).padStart(3, '0')}`,
        paymentNumber: `PAY-${new Date().getFullYear()}-${String(paymentsData.payments.length + 1).padStart(3, '0')}`,
        invoiceId: invoiceId,
        invoiceNumber: invoice.invoiceNumber,
        patient: {
            id: invoice.patient.id,
            name: invoice.patient.name,
            phone: "N/A",
            email: "N/A"
        },
        date: date,
        time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
        amount: amount,
        method: method,
        reference: reference,
        status: 'success',
        recordedBy: 'Current User',
        recordedAt: new Date().toISOString(),
        notes: notes,
        receiptSent: sendReceipt,
        receiptSentAt: sendReceipt ? new Date().toISOString() : null,
        items: [
            { description: `Payment for invoice ${invoice.invoiceNumber}`, amount: amount }
        ]
    };
    
    // إضافة الدفعة الجديدة
    paymentsData.payments.unshift(newPayment);
    
    // تحديث الإحصائيات
    updatePaymentStats();
    
    // تحديث الجدول
    filteredPayments = [newPayment, ...filteredPayments];
    renderPaymentsTable();
    updatePaymentPagination();
    
    // إرسال إيصال إذا طلب
    if (sendReceipt) {
        showNotification(`Payment recorded and receipt sent`, 'success');
    } else {
        showNotification('Payment recorded successfully', 'success');
    }
    
    closeRecordPaymentModal();
}

/**
 * بدء عملية الاسترداد
 */
function initiateRefund(paymentId) {
    const payment = paymentsData.payments.find(p => p.id === paymentId);
    if (!payment) return;
    
    if (payment.status === 'refunded') {
        showNotification('This payment has already been refunded', 'warning');
        return;
    }
    
    currentPaymentForRefund = payment;
    
    const refundInfo = document.getElementById('refundPaymentInfo');
    refundInfo.innerHTML = `
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <strong>Payment to Refund:</strong><br>
            ${payment.paymentNumber} - ${payment.patient.name}<br>
            Amount: $${payment.amount.toFixed(2)}<br>
            Date: ${formatDate(payment.date)}<br>
            Method: ${getPaymentMethodText(payment.method)}
        </div>
    `;
    
    document.getElementById('refundAmount').value = payment.amount.toFixed(2);
    document.getElementById('refundReason').value = 'patient_request';
    document.getElementById('refundNotes').value = '';
    document.getElementById('sendRefundNotification').checked = true;
    
    document.getElementById('refundModal').style.display = 'block';
}

/**
 * إغلاق نافذة الاسترداد
 */
function closeRefundModal() {
    document.getElementById('refundModal').style.display = 'none';
    currentPaymentForRefund = null;
}

/**
 * معالجة الاسترداد
 */
function processRefundNow() {
    if (!currentPaymentForRefund) return;
    
    const amount = parseFloat(document.getElementById('refundAmount').value);
    const reason = document.getElementById('refundReason').value;
    const notes = document.getElementById('refundNotes').value.trim();
    const sendNotification = document.getElementById('sendRefundNotification').checked;
    
    if (!amount || amount <= 0 || amount > currentPaymentForRefund.amount) {
        showNotification('Please enter a valid refund amount', 'error');
        return;
    }
    
    showNotification('Processing refund...', 'info');
    
    // تحديث حالة الدفعة
    currentPaymentForRefund.status = 'refunded';
    currentPaymentForRefund.notes = (currentPaymentForRefund.notes ? currentPaymentForRefund.notes + '\n' : '') + 
                                   `REFUNDED: ${amount.toFixed(2)} - Reason: ${reason} - ${notes}`;
    
    // تحديث الإحصائيات
    updatePaymentStats();
    
    // تحديث الجدول
    renderPaymentsTable();
    
    // إرسال إشعار إذا طلب
    if (sendNotification) {
        showNotification(`Refund processed and notification sent to patient`, 'success');
    } else {
        showNotification('Refund processed successfully', 'success');
    }
    
    closeRefundModal();
}

/**
 * معالجة استرداد مباشر
 */
function processRefund() {
    if (filteredPayments.length === 0) {
        showNotification('No payments available for refund', 'info');
        return;
    }
    
    // البحث عن دفعة ناجحة لعرضها للاسترداد
    const successfulPayment = paymentsData.payments.find(p => p.status === 'success');
    if (successfulPayment) {
        initiateRefund(successfulPayment.id);
    } else {
        showNotification('No successful payments found for refund', 'warning');
    }
}

/**
 * طباعة دفعة
 */
function printPayment(paymentId) {
    showNotification('Preparing payment receipt...', 'info');
    
    setTimeout(() => {
        // محاكاة الطباعة
        showNotification('Receipt sent to printer', 'success');
    }, 500);
}

/**
 * طباعة الإيصال
 */
function printReceipt() {
    showNotification('Printing receipt...', 'info');
    
    setTimeout(() => {
        window.print();
        showNotification('Receipt printed successfully', 'success');
    }, 500);
}

/**
 * إرسال الإيصال بالبريد الإلكتروني
 */
function emailReceipt() {
    const email = prompt('Enter email address to send receipt:');
    
    if (email) {
        showNotification(`Sending receipt to ${email}...`, 'info');
        
        setTimeout(() => {
            showNotification(`Receipt sent to ${email}`, 'success');
        }, 1500);
    }
}

/**
 * تنزيل الإيصال
 */
function downloadReceipt() {
    showNotification('Downloading receipt...', 'info');
    
    setTimeout(() => {
        const fileName = `receipt-${new Date().toISOString().split('T')[0]}.pdf`;
        const link = document.createElement('a');
        link.href = '#';
        link.download = fileName;
        link.click();
        
        showNotification(`Receipt downloaded as ${fileName}`, 'success');
    }, 1000);
}

/**
 * إنشاء إيصالات الدُفعة
 */
function generateBatchReceipts() {
    const count = prompt('How many receipts do you want to generate?', '10');
    
    if (count) {
        showNotification(`Generating ${count} receipts...`, 'info');
        
        setTimeout(() => {
            showNotification(`${count} receipts generated successfully`, 'success');
        }, 1500);
    }
}

/**
 * تسوية كشف الحساب البنكي
 */
function reconcileBankStatement() {
    showNotification('Reconciling bank statement...', 'info');
    
    setTimeout(() => {
        showNotification('Bank statement reconciled successfully', 'success');
    }, 2000);
}

/**
 * معالجة إيداع البنك
 */
function processBatchDeposit() {
    const totalAmount = filteredPayments
        .filter(p => p.status === 'success' && p.method === 'cash')
        .reduce((sum, p) => sum + p.amount, 0);
    
    if (totalAmount === 0) {
        showNotification('No cash payments found for deposit', 'info');
        return;
    }
    
    if (confirm(`Process bank deposit for $${totalAmount.toFixed(2)}?`)) {
        showNotification(`Processing deposit of $${totalAmount.toFixed(2)}...`, 'info');
        
        setTimeout(() => {
            showNotification('Deposit processed successfully', 'success');
        }, 1500);
    }
}

/**
 * إنشاء تقرير المدفوعات
 */
function generatePaymentReport() {
    showNotification('Generating payment report...', 'info');
    
    setTimeout(() => {
        const fileName = `payment-report-${new Date().toISOString().split('T')[0]}.pdf`;
        const link = document.createElement('a');
        link.href = '#';
        link.download = fileName;
        link.click();
        
        showNotification(`Report generated: ${fileName}`, 'success');
    }, 1500);
}

/**
 * عرض المدفوعات الفاشلة
 */
function viewFailedPayments() {
    document.getElementById('filterPaymentStatus').value = 'failed';
    applyPaymentFilters();
    showNotification('Showing failed payments', 'info');
}

/**
 * تكوين بوابة الدفع
 */
function configurePaymentGateway() {
    showNotification('Opening payment gateway configuration...', 'info');
    
    setTimeout(() => {
        alert('Payment gateway configuration would open here in a real application');
    }, 500);
}

/**
 * إنشاء مخطط يومي
 */
function generateDailyChart() {
    showNotification('Generating daily payment chart...', 'info');
    
    setTimeout(() => {
        const chartContainer = document.querySelectorAll('.chart-container')[0];
        chartContainer.innerHTML = `
            <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                <div style="text-align: center; width: 100%;">
                    <div style="display: flex; align-items: flex-end; justify-content: space-around; height: 200px; margin-bottom: 20px;">
                        <div style="text-align: center;">
                            <div style="width: 20px; background: #3498db; height: 80px; margin: 0 auto;"></div>
                            <div style="font-size: 0.8rem; margin-top: 5px;">Mon</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 20px; background: #2ecc71; height: 120px; margin: 0 auto;"></div>
                            <div style="font-size: 0.8rem; margin-top: 5px;">Tue</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 20px; background: #9b59b6; height: 180px; margin: 0 auto;"></div>
                            <div style="font-size: 0.8rem; margin-top: 5px;">Wed</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 20px; background: #e74c3c; height: 90px; margin: 0 auto;"></div>
                            <div style="font-size: 0.8rem; margin-top: 5px;">Thu</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 20px; background: #f39c12; height: 150px; margin: 0 auto;"></div>
                            <div style="font-size: 0.8rem; margin-top: 5px;">Fri</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 20px; background: #1abc9c; height: 60px; margin: 0 auto;"></div>
                            <div style="font-size: 0.8rem; margin-top: 5px;">Sat</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 20px; background: #34495e; height: 40px; margin: 0 auto;"></div>
                            <div style="font-size: 0.8rem; margin-top: 5px;">Sun</div>
                        </div>
                    </div>
                    <div style="color: #2c3e50; font-weight: bold;">Daily Payment Collections</div>
                    <div style="color: #7f8c8d; font-size: 0.9rem;">Last 7 days</div>
                </div>
            </div>
        `;
        
        showNotification('Daily chart generated', 'success');
    }, 800);
}

/**
 * إنشاء مخطط طرق الدفع
 */
function generateMethodsChart() {
    showNotification('Generating payment methods chart...', 'info');
    
    setTimeout(() => {
        const chartContainer = document.querySelectorAll('.chart-container')[1];
        chartContainer.innerHTML = `
            <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                <div style="text-align: center;">
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; margin-bottom: 20px;">
                        <div style="text-align: center;">
                            <div style="width: 60px; height: 60px; background: #3498db; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
                                <i class="fas fa-credit-card" style="color: white; font-size: 24px;"></i>
                            </div>
                            <div style="font-size: 0.8rem;">Credit Card</div>
                            <div style="font-size: 0.7rem; color: #7f8c8d;">51%</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 60px; height: 60px; background: #1abc9c; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
                                <i class="fas fa-file-medical" style="color: white; font-size: 24px;"></i>
                            </div>
                            <div style="font-size: 0.8rem;">Insurance</div>
                            <div style="font-size: 0.7rem; color: #7f8c8d;">30.7%</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 60px; height: 60px; background: #27ae60; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
                                <i class="fas fa-money-bill-wave" style="color: white; font-size: 24px;"></i>
                            </div>
                            <div style="font-size: 0.8rem;">Cash</div>
                            <div style="font-size: 0.7rem; color: #7f8c8d;">11.6%</div>
                        </div>
                    </div>
                    <div style="color: #2c3e50; font-weight: bold;">Payment Methods Distribution</div>
                    <div style="color: #7f8c8d; font-size: 0.9rem;">By amount collected</div>
                </div>
            </div>
        `;
        
        showNotification('Methods chart generated', 'success');
    }, 800);
}

/**
 * تصدير إلى Excel
 */
function exportPaymentsExcel() {
    showNotification('Exporting payments to Excel...', 'info');
    
    setTimeout(() => {
        const fileName = `payments-${new Date().toISOString().split('T')[0]}.xlsx`;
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
function exportPaymentsPDF() {
    showNotification('Exporting payments to PDF...', 'info');
    
    setTimeout(() => {
        window.open('../reports/payments-pdf.html', '_blank');
        showNotification('PDF generated successfully', 'success');
    }, 1000);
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
function setupPaymentEventListeners() {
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
            if (this.closest('.modal').id === 'refundModal') {
                currentPaymentForRefund = null;
            }
        });
    });
    
    // اختصارات لوحة المفاتيح
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'f':
                    e.preventDefault();
                    document.getElementById('filterPaymentPatient').focus();
                    break;
                case 'n':
                    e.preventDefault();
                    recordNewPayment();
                    break;
                case 'r':
                    e.preventDefault();
                    processRefund();
                    break;
                case 'e':
                    e.preventDefault();
                    exportPaymentsExcel();
                    break;
            }
        }
        
        // التنقل بين الصفحات
        if (e.key === 'ArrowRight') nextPaymentPage();
        if (e.key === 'ArrowLeft') previousPaymentPage();
    });
    
    // البحث عند الضغط على Enter
    document.getElementById('filterPaymentPatient').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') applyPaymentFilters();
    });
}

// جعل الدوال متاحة عالمياً
window.applyPaymentFilters = applyPaymentFilters;
window.clearPaymentFilters = clearPaymentFilters;
window.filterByDate = filterByDate;
window.filterByMethod = filterByMethod;
window.clearDateFilter = clearDateFilter;
window.changePaymentView = changePaymentView;
window.nextPaymentPage = nextPaymentPage;
window.previousPaymentPage = previousPaymentPage;
window.viewPaymentDetails = viewPaymentDetails;
window.closePaymentDetails = closePaymentDetails;
window.printPaymentReceipt = printPaymentReceipt;
window.recordNewPayment = recordNewPayment;
window.updatePaymentAmount = updatePaymentAmount;
window.closeRecordPaymentModal = closeRecordPaymentModal;
window.saveNewPayment = saveNewPayment;
window.initiateRefund = initiateRefund;
window.closeRefundModal = closeRefundModal;
window.processRefundNow = processRefundNow;
window.processRefund = processRefund;
window.printPayment = printPayment;
window.printReceipt = printReceipt;
window.emailReceipt = emailReceipt;
window.downloadReceipt = downloadReceipt;
window.generateBatchReceipts = generateBatchReceipts;
window.reconcileBankStatement = reconcileBankStatement;
window.processBatchDeposit = processBatchDeposit;
window.generatePaymentReport = generatePaymentReport;
window.viewFailedPayments = viewFailedPayments;
window.configurePaymentGateway = configurePaymentGateway;
window.generateDailyChart = generateDailyChart;
window.generateMethodsChart = generateMethodsChart;
window.exportPaymentsExcel = exportPaymentsExcel;
window.exportPaymentsPDF = exportPaymentsPDF;