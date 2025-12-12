/**
 * patients-profile.js
 * إدارة ملف المريض التفصيلي
 */

// بيانات تجريبية للمريض
const samplePatientData = {
    id: "P-1001",
    name: "John Smith",
    firstName: "John",
    lastName: "Smith",
    dateOfBirth: "1979-03-15",
    gender: "Male",
    bloodType: "A+",
    maritalStatus: "Married",
    nationality: "American",
    nationalId: "SSN-123-45-6789",
    phone: "+1 (555) 123-4567",
    email: "john.smith@email.com",
    address: "123 Main St, New York, NY 10001",
    emergencyContact: {
        name: "Mary Smith",
        relationship: "Spouse",
        phone: "+1 (555) 987-6543"
    },
    registrationDate: "2023-01-15",
    registeredBy: "Sarah Johnson (Receptionist)",
    lastVisit: "2024-03-10",
    patientCategory: "Regular Patient",
    status: "active",
    
    // المعلومات الطبية
    medicalInfo: {
        allergies: [
            { name: "Penicillin", severity: "Severe" },
            { name: "Peanuts", severity: "Moderate" },
            { name: "Sulfa Drugs", severity: "Mild" }
        ],
        chronicConditions: [
            { name: "Hypertension", diagnosed: "2018", status: "Controlled" },
            { name: "High Cholesterol", diagnosed: "2020", status: "Monitored" }
        ],
        medications: [
            { name: "Lisinopril 10mg", dosage: "Once daily", purpose: "Blood pressure" },
            { name: "Atorvastatin 20mg", dosage: "Once daily", purpose: "Cholesterol" },
            { name: "Aspirin 81mg", dosage: "Once daily", purpose: "Blood thinner" }
        ],
        familyHistory: "Father: Heart disease (Age 65)\nMother: Diabetes Type 2 (Age 62)\nPaternal Grandfather: Hypertension",
        medicalNotes: "Patient has regular checkups every 6 months. Blood pressure monitoring required. No surgical history. Advised to reduce sodium intake and exercise regularly.",
        height: "175 cm",
        weight: "82 kg",
        bmi: "26.8"
    },
    
    // سجل الاختبارات
    testHistory: [
        {
            orderId: "ORD-2024-001",
            testName: "Complete Blood Count (CBC)",
            date: "2024-03-10",
            result: "Normal",
            status: "completed",
            labTech: "Dr. Ahmed Hassan",
            notes: "All parameters within normal range",
            detailedResults: [
                { parameter: "Hemoglobin", value: "14.2 g/dL", range: "13.5-17.5", status: "normal" },
                { parameter: "WBC Count", value: "7.1 ×10³/µL", range: "4.5-11.0", status: "normal" },
                { parameter: "Platelets", value: "250 ×10³/µL", range: "150-450", status: "normal" }
            ]
        },
        {
            orderId: "ORD-2024-002",
            testName: "Lipid Profile",
            date: "2024-02-15",
            result: "Abnormal",
            status: "completed",
            labTech: "Dr. Sarah Lee",
            notes: "High LDL cholesterol detected",
            detailedResults: [
                { parameter: "Total Cholesterol", value: "245 mg/dL", range: "<200", status: "high" },
                { parameter: "LDL Cholesterol", value: "165 mg/dL", range: "<100", status: "high" },
                { parameter: "HDL Cholesterol", value: "45 mg/dL", range: ">40", status: "normal" },
                { parameter: "Triglycerides", value: "180 mg/dL", range: "<150", status: "high" }
            ]
        },
        {
            orderId: "ORD-2024-003",
            testName: "Liver Function Test",
            date: "2024-01-20",
            result: "Normal",
            status: "completed",
            labTech: "Dr. Michael Chen",
            notes: "Liver enzymes within normal limits",
            detailedResults: [
                { parameter: "ALT", value: "35 U/L", range: "7-56", status: "normal" },
                { parameter: "AST", value: "28 U/L", range: "5-40", status: "normal" },
                { parameter: "ALP", value: "85 U/L", range: "44-147", status: "normal" }
            ]
        },
        {
            orderId: "ORD-2024-004",
            testName: "Thyroid Panel",
            date: "2024-03-12",
            result: "Pending",
            status: "pending",
            labTech: "Pending",
            notes: "Sample collected, awaiting analysis"
        },
        {
            orderId: "ORD-2023-015",
            testName: "Diabetes Panel",
            date: "2023-11-05",
            result: "Normal",
            status: "completed",
            labTech: "Dr. Emily White",
            notes: "Blood sugar levels normal",
            detailedResults: [
                { parameter: "Fasting Glucose", value: "92 mg/dL", range: "70-100", status: "normal" },
                { parameter: "HbA1c", value: "5.4%", range: "<5.7%", status: "normal" }
            ]
        }
    ],
    
    // سجل الفواتير
    billingHistory: [
        {
            invoiceId: "INV-2024-001",
            date: "2024-03-10",
            amount: 185.50,
            status: "paid",
            dueDate: "2024-03-24",
            paidDate: "2024-03-12",
            tests: ["Complete Blood Count", "Urinalysis"],
            paymentMethod: "Credit Card"
        },
        {
            invoiceId: "INV-2024-002",
            date: "2024-02-15",
            amount: 320.00,
            status: "paid",
            dueDate: "2024-03-01",
            paidDate: "2024-02-20",
            tests: ["Lipid Profile", "Liver Function Test"],
            paymentMethod: "Insurance"
        },
        {
            invoiceId: "INV-2024-003",
            date: "2024-03-12",
            amount: 150.00,
            status: "pending",
            dueDate: "2024-03-26",
            paidDate: null,
            tests: ["Thyroid Panel"],
            paymentMethod: "Pending"
        },
        {
            invoiceId: "INV-2023-012",
            date: "2023-11-05",
            amount: 595.00,
            status: "paid",
            dueDate: "2023-11-19",
            paidDate: "2023-11-10",
            tests: ["Diabetes Panel", "Kidney Function Test", "Vitamin D Test"],
            paymentMethod: "Insurance"
        }
    ],
    
    // المستندات
    documents: [
        {
            id: "DOC-001",
            name: "Prescription March 2024",
            type: "prescription",
            size: "2.4 MB",
            uploadDate: "2024-03-10",
            uploadedBy: "Dr. James Wilson"
        },
        {
            id: "DOC-002",
            name: "Lab Report - Lipid Profile",
            type: "lab_report",
            size: "1.8 MB",
            uploadDate: "2024-02-18",
            uploadedBy: "Lab System"
        },
        {
            id: "DOC-003",
            name: "Insurance Card Copy",
            type: "insurance",
            size: "3.2 MB",
            uploadDate: "2023-01-20",
            uploadedBy: "Sarah Johnson"
        },
        {
            id: "DOC-004",
            name: "ID Document",
            type: "id",
            size: "2.1 MB",
            uploadDate: "2023-01-15",
            uploadedBy: "Sarah Johnson"
        }
    ]
};

// متغيرات عامة
let currentPatient = {};
let currentTab = 'personal';

/**
 * تهيئة صفحة ملف المريض
 */
function initializePatientProfile() {
    // الحصول على معرف المريض من URL أو التخزين المؤقت
    const patientId = getPatientIdFromURL() || 'P-1001';
    
    // تحميل بيانات المريض
    loadPatientData(patientId);
    
    // توليد الصورة الرمزية
    generateAvatar(samplePatientData.name);
    
    // تحديث الإحصائيات
    updatePatientStats();
    
    // تحميل سجل الاختبارات
    loadTestHistory();
    
    // تحميل سجل الفواتير
    loadBillingHistory();
    
    // تحميل المستندات
    loadDocuments();
    
    // إعداد مستمعي الأحداث
    setupEventListeners();
    
    // إظهار إشعار تحميل
    showNotification('Patient profile loaded successfully', 'success');
}

/**
 * الحصول على معرف المريض من URL
 */
function getPatientIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('patientId');
}

/**
 * تحميل بيانات المريض
 */
function loadPatientData(patientId) {
    // في تطبيق حقيقي، هنا ستكون استدعاء API
    console.log(`Loading patient data for ID: ${patientId}`);
    
    // استخدام البيانات التجريبية
    currentPatient = { ...samplePatientData };
    
    // تحديث واجهة المستخدم
    updatePatientUI();
    
    // تحديث الإحصائيات
    updatePatientStats();
}

/**
 * تحديث واجهة المستخدم ببيانات المريض
 */
function updatePatientUI() {
    if (!currentPatient) return;
    
    // المعلومات الأساسية
    document.getElementById('patientNameDisplay').textContent = currentPatient.name;
    document.getElementById('patientIdDisplay').textContent = currentPatient.id;
    
    // حالة المريض
    const statusElement = document.getElementById('patientStatus');
    statusElement.textContent = currentPatient.status === 'active' ? 'Active Patient' : 'Inactive Patient';
    statusElement.className = currentPatient.status === 'active' ? 'patient-status status-active' : 'patient-status status-inactive';
    
    // المعلومات الشخصية
    document.getElementById('fieldFullName').textContent = currentPatient.name;
    
    // حساب العمر من تاريخ الميلاد
    const age = calculateAge(currentPatient.dateOfBirth);
    document.getElementById('fieldDOB').textContent = 
        `${formatDate(currentPatient.dateOfBirth)} (${age} years)`;
    
    document.getElementById('fieldGender').textContent = currentPatient.gender;
    document.getElementById('fieldBloodType').textContent = currentPatient.bloodType;
    document.getElementById('fieldMaritalStatus').textContent = currentPatient.maritalStatus;
    document.getElementById('fieldNationalId').textContent = currentPatient.nationalId;
    document.getElementById('fieldPhone').textContent = currentPatient.phone;
    document.getElementById('fieldEmail').textContent = currentPatient.email;
    document.getElementById('fieldAddress').textContent = currentPatient.address;
    document.getElementById('fieldEmergencyContact').textContent = 
        `${currentPatient.emergencyContact.name} (${currentPatient.emergencyContact.relationship}) - ${currentPatient.emergencyContact.phone}`;
    document.getElementById('fieldRegistrationDate').textContent = formatDate(currentPatient.registrationDate);
    document.getElementById('fieldRegisteredBy').textContent = currentPatient.registeredBy;
    document.getElementById('fieldLastVisit').textContent = formatDate(currentPatient.lastVisit);
    document.getElementById('fieldCategory').textContent = currentPatient.patientCategory;
    
    // تحديث المعلومات الطبية
    updateMedicalInfoUI();
}

/**
 * تحديث المعلومات الطبية في الواجهة
 */
function updateMedicalInfoUI() {
    if (!currentPatient.medicalInfo) return;
    
    // الحساسية
    const allergiesList = document.getElementById('allergiesList');
    allergiesList.innerHTML = '';
    currentPatient.medicalInfo.allergies.forEach(allergy => {
        const li = document.createElement('li');
        li.innerHTML = `${allergy.name} <span class="medical-tag">${allergy.severity}</span>`;
        allergiesList.appendChild(li);
    });
    
    // الحالات المزمنة
    const conditionsList = document.getElementById('conditionsList');
    conditionsList.innerHTML = '';
    currentPatient.medicalInfo.chronicConditions.forEach(condition => {
        const li = document.createElement('li');
        li.innerHTML = `${condition.name} <span class="medical-tag">Diagnosed ${condition.diagnosed}</span>`;
        conditionsList.appendChild(li);
    });
    
    // الأدوية
    const medicationsList = document.getElementById('medicationsList');
    medicationsList.innerHTML = '';
    currentPatient.medicalInfo.medications.forEach(med => {
        const li = document.createElement('li');
        li.innerHTML = `${med.name} <span class="medical-tag">${med.dosage}</span>`;
        medicationsList.appendChild(li);
    });
    
    // التاريخ العائلي
    document.getElementById('familyHistory').innerHTML = 
        `<div class="field-value" style="min-height: auto; padding: 15px;">${currentPatient.medicalInfo.familyHistory}</div>`;
    
    // الملاحظات الطبية
    document.getElementById('medicalNotes').textContent = currentPatient.medicalInfo.medicalNotes;
}

/**
 * توليد الصورة الرمزية للمريض
 */
function generateAvatar(name) {
    if (!name) return;
    
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const avatarElement = document.getElementById('patientAvatar');
    avatarElement.textContent = initials;
    
    // إضافة لون عشوائي
    const colors = [
        '#667eea', '#764ba2', '#f093fb', '#4facfe', 
        '#00f2fe', '#43e97b', '#38f9d7', '#fa709a',
        '#f6d365', '#fda085', '#a8edea', '#fed6e3'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    avatarElement.style.background = `linear-gradient(135deg, ${randomColor} 0%, ${randomColor}99 100%)`;
}

/**
 * تحديث إحصائيات المريض
 */
function updatePatientStats() {
    if (!currentPatient) return;
    
    // عدد الاختبارات
    const totalTests = currentPatient.testHistory ? currentPatient.testHistory.length : 0;
    document.getElementById('totalTestsCount').textContent = totalTests;
    
    // عدد الزيارات (مبسط - عدد الفواتير)
    const totalVisits = currentPatient.billingHistory ? currentPatient.billingHistory.length : 0;
    document.getElementById('totalVisitsCount').textContent = totalVisits;
    
    // إجمالي المبلغ المنفق
    const totalSpent = currentPatient.billingHistory ? 
        currentPatient.billingHistory.reduce((sum, invoice) => sum + invoice.amount, 0) : 0;
    document.getElementById('totalAmountSpent').textContent = `$${totalSpent.toFixed(2)}`;
    
    // حساب الأيام منذ آخر زيارة
    const lastVisitDays = calculateDaysSince(currentPatient.lastVisit);
    document.getElementById('lastVisitDays').textContent = lastVisitDays;
    
    // تحديث إحصائيات الفواتير
    updateBillingStats();
}

/**
 * تحديث إحصائيات الفواتير
 */
function updateBillingStats() {
    if (!currentPatient.billingHistory) return;
    
    const totalInvoices = currentPatient.billingHistory.length;
    const totalAmount = currentPatient.billingHistory.reduce((sum, inv) => sum + inv.amount, 0);
    const paidInvoices = currentPatient.billingHistory.filter(inv => inv.status === 'paid');
    const paidAmount = paidInvoices.reduce((sum, inv) => sum + inv.amount, 0);
    const pendingAmount = totalAmount - paidAmount;
    
    document.getElementById('totalInvoicesCount').textContent = totalInvoices;
    document.getElementById('totalInvoicesAmount').textContent = `$${totalAmount.toFixed(2)}`;
    document.getElementById('paidAmount').textContent = `$${paidAmount.toFixed(2)}`;
    document.getElementById('pendingAmount').textContent = `$${pendingAmount.toFixed(2)}`;
}

/**
 * تحميل سجل الاختبارات
 */
function loadTestHistory() {
    const tbody = document.getElementById('testHistoryBody');
    const emptyState = document.getElementById('emptyTests');
    
    if (!currentPatient.testHistory || currentPatient.testHistory.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = '';
    
    currentPatient.testHistory.forEach(test => {
        const row = document.createElement('tr');
        
        // تحديد لون النتيجة
        let resultClass = '';
        switch(test.result.toLowerCase()) {
            case 'normal': resultClass = 'result-normal'; break;
            case 'abnormal': resultClass = 'result-abnormal'; break;
            case 'pending': resultClass = 'result-pending'; break;
            default: resultClass = 'result-pending';
        }
        
        row.innerHTML = `
            <td>${test.orderId}</td>
            <td><strong>${test.testName}</strong></td>
            <td>${formatDate(test.date)}</td>
            <td><span class="test-result ${resultClass}">${test.result}</span></td>
            <td>${test.status === 'completed' ? 'Completed' : 'Pending'}</td>
            <td>
                <button class="btn-icon" onclick="viewTestResults('${test.orderId}')" title="View Results">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-icon" onclick="printTest('${test.orderId}')" title="Print Results">
                    <i class="fas fa-print"></i>
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

/**
 * تحميل سجل الفواتير
 */
function loadBillingHistory() {
    const container = document.getElementById('billingHistory');
    const emptyState = document.getElementById('emptyBilling');
    
    if (!currentPatient.billingHistory || currentPatient.billingHistory.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    container.innerHTML = '';
    
    currentPatient.billingHistory.forEach(invoice => {
        const card = document.createElement('div');
        card.className = `invoice-card ${invoice.status}`;
        
        // تحديد حالة الفاتورة
        let statusText = '';
        let statusIcon = '';
        switch(invoice.status) {
            case 'paid':
                statusText = 'Paid';
                statusIcon = '<i class="fas fa-check-circle" style="color: #27ae60;"></i>';
                break;
            case 'pending':
                statusText = 'Pending';
                statusIcon = '<i class="fas fa-clock" style="color: #f39c12;"></i>';
                break;
            case 'overdue':
                statusText = 'Overdue';
                statusIcon = '<i class="fas fa-exclamation-triangle" style="color: #e74c3c;"></i>';
                break;
        }
        
        card.innerHTML = `
            <div class="invoice-header-small">
                <div>
                    <span class="invoice-id">${invoice.invoiceId}</span>
                    <div style="margin-top: 5px;">
                        ${statusIcon} <span style="font-size: 0.9rem;">${statusText}</span>
                    </div>
                </div>
                <div class="invoice-amount">$${invoice.amount.toFixed(2)}</div>
            </div>
            <div class="invoice-details">
                <p><strong>Date:</strong> ${formatDate(invoice.date)}</p>
                <p><strong>Due Date:</strong> ${formatDate(invoice.dueDate)}</p>
                <p><strong>Tests:</strong> ${invoice.tests.join(', ')}</p>
                <p><strong>Payment:</strong> ${invoice.paymentMethod}</p>
                ${invoice.paidDate ? `<p><strong>Paid On:</strong> ${formatDate(invoice.paidDate)}</p>` : ''}
            </div>
            <div style="margin-top: 15px; display: flex; gap: 10px;">
                <button class="btn-icon" onclick="viewInvoice('${invoice.invoiceId}')">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn-icon" onclick="printInvoice('${invoice.invoiceId}')">
                    <i class="fas fa-print"></i> Print
                </button>
                ${invoice.status !== 'paid' ? `
                <button class="btn-icon" onclick="recordPayment('${invoice.invoiceId}')" style="color: #27ae60;">
                    <i class="fas fa-money-bill-wave"></i> Pay
                </button>` : ''}
            </div>
        `;
        
        container.appendChild(card);
    });
}

/**
 * تحميل المستندات
 */
function loadDocuments() {
    const container = document.getElementById('documentsGrid');
    const emptyState = document.getElementById('emptyDocuments');
    
    if (!currentPatient.documents || currentPatient.documents.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    container.innerHTML = '';
    
    currentPatient.documents.forEach(doc => {
        const card = document.createElement('div');
        card.className = 'document-card';
        card.onclick = () => viewDocument(doc.id);
        
        // تحديد الأيقونة حسب نوع المستند
        let icon = 'fa-file-alt';
        switch(doc.type) {
            case 'prescription': icon = 'fa-prescription-bottle-alt'; break;
            case 'lab_report': icon = 'fa-file-medical'; break;
            case 'insurance': icon = 'fa-id-card'; break;
            case 'id': icon = 'fa-id-badge'; break;
        }
        
        card.innerHTML = `
            <div class="document-icon">
                <i class="fas ${icon}"></i>
            </div>
            <div class="document-name">${doc.name}</div>
            <div class="document-size">${doc.size}</div>
            <div style="font-size: 0.8rem; color: #95a5a6; margin-top: 5px;">
                Uploaded: ${formatDate(doc.uploadDate)}
            </div>
        `;
        
        container.appendChild(card);
    });
}

/**
 * تبديل التبات
 */
function showTab(tabId) {
    // تحديث أزرار التبويب
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // إخفاء جميع المحتويات
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // إظهار المحتوى المحدد
    document.getElementById(`${tabId}Tab`).classList.add('active');
    
    // إضافة active للزر
    const activeBtn = Array.from(document.querySelectorAll('.tab-btn')).find(
        btn => btn.textContent.includes(getTabName(tabId))
    );
    if (activeBtn) activeBtn.classList.add('active');
    
    currentTab = tabId;
}

/**
 * الحصول على اسم التبويب
 */
function getTabName(tabId) {
    const names = {
        'personal': 'Personal Info',
        'medical': 'Medical Info',
        'tests': 'Test History',
        'billing': 'Billing',
        'documents': 'Documents'
    };
    return names[tabId] || tabId;
}

/**
 * تصفية الاختبارات
 */
function filterTests() {
    // في تطبيق حقيقي، هنا سيتم تصفية البيانات
    showNotification('Applying filters...', 'info');
    setTimeout(() => showNotification('Filters applied successfully', 'success'), 500);
}

/**
 * تصفية الفواتير
 */
function filterInvoices() {
    showNotification('Filtering invoices...', 'info');
    setTimeout(() => showNotification('Invoices filtered successfully', 'success'), 500);
}

/**
 * تصدير سجل الاختبارات
 */
function exportTestHistory() {
    showNotification('Preparing export file...', 'info');
    
    // محاكاة التصدير
    setTimeout(() => {
        const link = document.createElement('a');
        link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(generateTestCSV());
        link.download = `Test_History_${currentPatient.id}_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        showNotification('Test history exported successfully', 'success');
    }, 1000);
}

/**
 * إنشاء CSV لسجل الاختبارات
 */
function generateTestCSV() {
    let csv = 'Order ID,Test Name,Date,Result,Status,Lab Technician\n';
    
    currentPatient.testHistory.forEach(test => {
        csv += `"${test.orderId}","${test.testName}","${test.date}","${test.result}","${test.status}","${test.labTech}"\n`;
    });
    
    return csv;
}

/**
 * عرض نتائج الاختبار
 */
function viewTestResults(orderId) {
    const test = currentPatient.testHistory.find(t => t.orderId === orderId);
    if (!test) {
        showNotification('Test not found', 'error');
        return;
    }
    
    const modalContent = document.getElementById('testResultContent');
    let resultsHTML = `
        <div style="margin-bottom: 20px;">
            <h3 style="color: #2c3e50; margin-bottom: 5px;">${test.testName}</h3>
            <p style="color: #7f8c8d; margin-bottom: 15px;">Order ID: ${test.orderId} | Date: ${formatDate(test.date)}</p>
            <p><strong>Status:</strong> <span class="test-result ${test.result === 'Normal' ? 'result-normal' : test.result === 'Abnormal' ? 'result-abnormal' : 'result-pending'}">${test.result}</span></p>
            <p><strong>Lab Technician:</strong> ${test.labTech}</p>
            <p><strong>Notes:</strong> ${test.notes}</p>
        </div>
    `;
    
    if (test.detailedResults && test.detailedResults.length > 0) {
        resultsHTML += `
            <div style="margin-top: 20px;">
                <h4>Detailed Results</h4>
                <div class="table-responsive">
                    <table class="test-table">
                        <thead>
                            <tr>
                                <th>Parameter</th>
                                <th>Value</th>
                                <th>Normal Range</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        test.detailedResults.forEach(result => {
            let statusClass = '';
            let statusText = '';
            
            if (result.status === 'normal') {
                statusClass = 'result-normal';
                statusText = 'Normal';
            } else if (result.status === 'high') {
                statusClass = 'result-abnormal';
                statusText = 'High';
            } else if (result.status === 'low') {
                statusClass = 'result-abnormal';
                statusText = 'Low';
            }
            
            resultsHTML += `
                <tr>
                    <td><strong>${result.parameter}</strong></td>
                    <td>${result.value}</td>
                    <td>${result.range}</td>
                    <td><span class="test-result ${statusClass}">${statusText}</span></td>
                </tr>
            `;
        });
        
        resultsHTML += `
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }
    
    modalContent.innerHTML = resultsHTML;
    document.getElementById('testResultModal').style.display = 'block';
}

/**
 * طباعة نتيجة الاختبار
 */
function printTest(orderId) {
    showNotification('Preparing test result for printing...', 'info');
    // محاكاة الطباعة
    setTimeout(() => {
        window.open('../reports/test-result.html', '_blank');
        showNotification('Print dialog opened', 'success');
    }, 500);
}

/**
 * عرض الفاتورة
 */
function viewInvoice(invoiceId) {
    showNotification(`Opening invoice ${invoiceId}...`, 'info');
    // توجيه إلى صفحة الفاتورة
    setTimeout(() => {
        window.location.href = `../billing/create.html?invoiceId=${invoiceId}`;
    }, 500);
}

/**
 * طباعة الفاتورة
 */
function printInvoice(invoiceId) {
    showNotification(`Preparing invoice ${invoiceId} for printing...`, 'info');
    // محاكاة الطباعة
    setTimeout(() => {
        window.open('../reports/invoice.html', '_blank');
        showNotification('Print dialog opened', 'success');
    }, 500);
}

/**
 * تسجيل دفعة
 */
function recordPayment(invoiceId) {
    showNotification(`Recording payment for ${invoiceId}...`, 'info');
    // في تطبيق حقيقي، هنا ستكون نافذة لإدخال بيانات الدفع
    setTimeout(() => {
        const amount = prompt('Enter payment amount:');
        if (amount) {
            showNotification(`Payment of $${amount} recorded successfully`, 'success');
            // تحديث البيانات
            const invoice = currentPatient.billingHistory.find(inv => inv.invoiceId === invoiceId);
            if (invoice) {
                invoice.status = 'paid';
                invoice.paidDate = new Date().toISOString().split('T')[0];
                loadBillingHistory();
                updateBillingStats();
            }
        }
    }, 500);
}

/**
 * عرض المستند
 */
function viewDocument(docId) {
    const doc = currentPatient.documents.find(d => d.id === docId);
    if (!doc) {
        showNotification('Document not found', 'error');
        return;
    }
    
    // محاكاة فتح المستند
    showNotification(`Opening ${doc.name}...`, 'info');
    setTimeout(() => {
        // في تطبيق حقيقي، هنا سيتم فتح المستند في نافذة جديدة
        alert(`Opening document: ${doc.name}\nType: ${doc.type}\nSize: ${doc.size}`);
    }, 500);
}

/**
 * فتح نافذة رفع المستند
 */
function uploadDocument() {
    document.getElementById('documentModal').style.display = 'block';
}

/**
 * إغلاق نافذة رفع المستند
 */
function closeDocumentModal() {
    document.getElementById('documentModal').style.display = 'none';
    // إعادة تعيين الحقول
    document.getElementById('documentType').value = '';
    document.getElementById('documentDescription').value = '';
    document.getElementById('selectedFileName').textContent = '';
}

/**
 * التعامل مع اختيار الملف
 */
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        const fileName = file.name;
        const fileSize = (file.size / (1024*1024)).toFixed(2); // تحويل إلى MB
        document.getElementById('selectedFileName').innerHTML = 
            `<i class="fas fa-file"></i> ${fileName} (${fileSize} MB)`;
    }
}

/**
 * حفظ المستند
 */
function saveDocument() {
    const type = document.getElementById('documentType').value;
    const description = document.getElementById('documentDescription').value;
    const fileInput = document.getElementById('fileInput');
    
    if (!type) {
        showNotification('Please select document type', 'error');
        return;
    }
    
    if (!fileInput.files[0]) {
        showNotification('Please select a file to upload', 'error');
        return;
    }
    
    // محاكاة رفع المستند
    showNotification('Uploading document...', 'info');
    
    setTimeout(() => {
        // إضافة مستند جديد
        const newDoc = {
            id: `DOC-${Date.now().toString().slice(-4)}`,
            name: description || fileInput.files[0].name,
            type: type,
            size: `${(fileInput.files[0].size / (1024*1024)).toFixed(1)} MB`,
            uploadDate: new Date().toISOString().split('T')[0],
            uploadedBy: 'Current User'
        };
        
        if (!currentPatient.documents) {
            currentPatient.documents = [];
        }
        
        currentPatient.documents.unshift(newDoc);
        loadDocuments();
        closeDocumentModal();
        
        showNotification('Document uploaded successfully', 'success');
    }, 1500);
}

/**
 * تعديل ملف المريض
 */
function editPatient() {
    showNotification('Opening edit mode...', 'info');
    // في تطبيق حقيقي، هنا ستتحول الحقول إلى نمط التعديل
    setTimeout(() => {
        const editMode = confirm('Switch to edit mode? All fields will become editable.');
        if (editMode) {
            enableEditMode();
        }
    }, 500);
}

/**
 * تفعيل وضع التعديل
 */
function enableEditMode() {
    // جعل جميع الحقول قابلة للتحرير
    document.querySelectorAll('.field-value').forEach(field => {
        const currentValue = field.textContent;
        field.innerHTML = `<input type="text" class="form-control" value="${currentValue}">`;
    });
    
    // تغيير زر التعديل إلى حفظ
    const editBtn = document.querySelector('button[onclick="editPatient()"]');
    editBtn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
    editBtn.setAttribute('onclick', 'savePatientChanges()');
    
    showNotification('Edit mode activated. Make your changes and click Save.', 'info');
}

/**
 * حفظ تغييرات المريض
 */
function savePatientChanges() {
    showNotification('Saving changes...', 'info');
    
    // في تطبيق حقيقي، هنا سيتم حفظ البيانات إلى الخادم
    setTimeout(() => {
        // تحديث بيانات المريض من الحقول
        currentPatient.name = document.querySelector('#fieldFullName input').value;
        // ... تحديث باقي الحقول
        
        // استعادة الحقول إلى وضع العرض
        document.querySelectorAll('.field-value').forEach(field => {
            const input = field.querySelector('input');
            if (input) {
                field.textContent = input.value;
            }
        });
        
        // استعادة زر التعديل
        const saveBtn = document.querySelector('button[onclick="savePatientChanges()"]');
        saveBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Profile';
        saveBtn.setAttribute('onclick', 'editPatient()');
        
        // تحديث الصورة الرمزية إذا تغير الاسم
        generateAvatar(currentPatient.name);
        
        showNotification('Patient profile updated successfully', 'success');
    }, 1000);
}

/**
 * إنشاء طلب جديد
 */
function createNewOrder() {
    showNotification('Redirecting to new order form...', 'info');
    setTimeout(() => {
        window.location.href = '../orders/create.html?patientId=' + currentPatient.id;
    }, 500);
}

/**
 * إنشاء فاتورة جديدة
 */
function createInvoice() {
    showNotification('Creating new invoice...', 'info');
    setTimeout(() => {
        window.location.href = '../billing/create.html?patientId=' + currentPatient.id;
    }, 500);
}

/**
 * طباعة ملخص المريض
 */
function printPatientSummary() {
    showNotification('Generating patient summary...', 'info');
    setTimeout(() => {
        window.open('../reports/patient-summary.html', '_blank');
        showNotification('Print dialog opened', 'success');
    }, 1000);
}

/**
 * إرسال تذكير
 */
function sendReminder() {
    const reminderType = prompt('Reminder type:\n1. Appointment\n2. Payment\n3. Test Results\n4. General');
    
    if (reminderType) {
        const message = prompt('Enter reminder message:');
        if (message) {
            showNotification('Sending reminder...', 'info');
            setTimeout(() => {
                showNotification(`Reminder sent to ${currentPatient.name}`, 'success');
                // هنا سيتم إرسال الإيميل أو الرسالة النصية
            }, 1000);
        }
    }
}

/**
 * جدولة موعد
 */
function scheduleAppointment() {
    const date = prompt('Enter appointment date (YYYY-MM-DD):', new Date().toISOString().split('T')[0]);
    if (date) {
        const time = prompt('Enter appointment time (HH:MM):', '10:00');
        if (time) {
            showNotification('Scheduling appointment...', 'info');
            setTimeout(() => {
                showNotification(`Appointment scheduled for ${date} at ${time}`, 'success');
                // هنا سيتم حفظ الموعد في قاعدة البيانات
            }, 1000);
        }
    }
}

/**
 * تعطيل المريض
 */
function markAsInactive() {
    if (confirm('Are you sure you want to mark this patient as inactive?')) {
        currentPatient.status = 'inactive';
        document.getElementById('patientStatus').textContent = 'Inactive Patient';
        document.getElementById('patientStatus').className = 'patient-status status-inactive';
        showNotification('Patient marked as inactive', 'warning');
    }
}

/**
 * إغلاق نافذة نتائج الاختبار
 */
function closeTestResultModal() {
    document.getElementById('testResultModal').style.display = 'none';
}

/**
 * طباعة نتيجة الاختبار
 */
function printTestResult() {
    window.print();
}

/**
 * إعداد مستمعي الأحداث
 */
function setupEventListeners() {
    // إغلاق النوافذ المنبثقة عند النقر خارجها
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // أزرار إغلاق النوافذ
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // التنقل بين التبويبات بالأسهم
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key >= '1' && e.key <= '5') {
            const tabIndex = parseInt(e.key) - 1;
            const tabIds = ['personal', 'medical', 'tests', 'billing', 'documents'];
            if (tabIds[tabIndex]) {
                showTab(tabIds[tabIndex]);
            }
        }
    });
}

/**
 * تنسيق التاريخ
 */
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * حساب العمر
 */
function calculateAge(birthDate) {
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

/**
 * حساب الأيام منذ تاريخ معين
 */
function calculateDaysSince(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

/**
 * عرض إشعار
 */
function showNotification(message, type = 'info') {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // إضافة الإشعار إلى الصفحة
    document.body.appendChild(notification);
    
    // إزالة الإشعار تلقائياً بعد 5 ثوان
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

/**
 * إضافة أنماط الإشعارات إذا لم تكن موجودة
 */
function addNotificationStyles() {
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                max-width: 400px;
                z-index: 9999;
                animation: slideIn 0.3s ease;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            }
            
            .notification-info {
                background: linear-gradient(135deg, #3498db, #2980b9);
                border-left: 4px solid #2980b9;
            }
            
            .notification-success {
                background: linear-gradient(135deg, #27ae60, #219653);
                border-left: 4px solid #219653;
            }
            
            .notification-warning {
                background: linear-gradient(135deg, #f39c12, #e67e22);
                border-left: 4px solid #e67e22;
            }
            
            .notification-error {
                background: linear-gradient(135deg, #e74c3c, #c0392b);
                border-left: 4px solid #c0392b;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                margin-left: 15px;
                opacity: 0.8;
            }
            
            .notification-close:hover {
                opacity: 1;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// تهيئة الأنماط عند التحميل
document.addEventListener('DOMContentLoaded', addNotificationStyles);

// جعل الدوال متاحة عالمياً
window.loadPatientData = loadPatientData;
window.generateAvatar = generateAvatar;
window.showTab = showTab;
window.filterTests = filterTests;
window.filterInvoices = filterInvoices;
window.exportTestHistory = exportTestHistory;
window.viewTestResults = viewTestResults;
window.printTest = printTest;
window.viewInvoice = viewInvoice;
window.printInvoice = printInvoice;
window.recordPayment = recordPayment;
window.viewDocument = viewDocument;
window.uploadDocument = uploadDocument;
window.closeDocumentModal = closeDocumentModal;
window.handleFileSelect = handleFileSelect;
window.saveDocument = saveDocument;
window.editPatient = editPatient;
window.savePatientChanges = savePatientChanges;
window.createNewOrder = createNewOrder;
window.createInvoice = createInvoice;
window.printPatientSummary = printPatientSummary;
window.sendReminder = sendReminder;
window.scheduleAppointment = scheduleAppointment;
window.markAsInactive = markAsInactive;
window.closeTestResultModal = closeTestResultModal;
window.printTestResult = printTestResult;