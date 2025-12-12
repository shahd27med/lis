/**
 * orders-view.js
 * إدارة عرض تفاصيل الطلب
 */

// بيانات تجريبية للطلب
const sampleOrderData = {
    orderId: "ORD-2024-001",
    patient: {
        id: "P-1001",
        name: "John Smith",
        age: 45,
        gender: "Male",
        bloodType: "A+",
        phone: "+1 (555) 123-4567",
        email: "john.smith@email.com",
        insurance: "BlueCross PPO"
    },
    referringDoctor: "Dr. Sarah Wilson",
    clinic: "Main Health Clinic",
    orderDate: "2024-03-10",
    collectionDate: "2024-03-10",
    expectedCompletion: "2024-03-12",
    priority: "medium",
    orderType: "Routine Lab Work",
    status: "processing",
    totalAmount: 185.50,
    createdBy: "Sarah Johnson",
    createdAt: "2024-03-10 09:30:00",
    
    // الاختبارات المطلوبة
    tests: [
        {
            id: "TEST-001",
            name: "Complete Blood Count (CBC)",
            code: "CBC",
            department: "Hematology",
            priority: "medium",
            status: "completed",
            price: 45.00,
            sampleType: "Whole Blood",
            sampleVolume: "3 mL",
            container: "Lavender Top (EDTA)",
            collectionTime: "2024-03-10 10:15",
            collectedBy: "Nurse Jane Doe",
            result: {
                status: "completed",
                approved: true,
                approvedBy: "Dr. Ahmed Hassan",
                approvedDate: "2024-03-10 14:30",
                parameters: [
                    { name: "Hemoglobin", value: "14.2 g/dL", range: "13.5-17.5", unit: "g/dL", flag: "normal" },
                    { name: "WBC Count", value: "7.1", range: "4.5-11.0", unit: "×10³/µL", flag: "normal" },
                    { name: "Platelets", value: "250", range: "150-450", unit: "×10³/µL", flag: "normal" },
                    { name: "RBC Count", value: "4.8", range: "4.5-5.9", unit: "×10⁶/µL", flag: "normal" },
                    { name: "Hematocrit", value: "42%", range: "41-53%", unit: "%", flag: "normal" }
                ],
                notes: "All parameters within normal range."
            }
        },
        {
            id: "TEST-002",
            name: "Basic Metabolic Panel",
            code: "BMP",
            department: "Chemistry",
            priority: "medium",
            status: "completed",
            price: 65.00,
            sampleType: "Serum",
            sampleVolume: "5 mL",
            container: "Red Top",
            collectionTime: "2024-03-10 10:15",
            collectedBy: "Nurse Jane Doe",
            result: {
                status: "completed",
                approved: true,
                approvedBy: "Dr. Ahmed Hassan",
                approvedDate: "2024-03-10 15:45",
                parameters: [
                    { name: "Glucose", value: "92 mg/dL", range: "70-100", unit: "mg/dL", flag: "normal" },
                    { name: "Creatinine", value: "0.9 mg/dL", range: "0.6-1.2", unit: "mg/dL", flag: "normal" },
                    { name: "BUN", value: "14 mg/dL", range: "7-20", unit: "mg/dL", flag: "normal" },
                    { name: "Sodium", value: "140 mEq/L", range: "135-145", unit: "mEq/L", flag: "normal" },
                    { name: "Potassium", value: "4.1 mEq/L", range: "3.5-5.0", unit: "mEq/L", flag: "normal" }
                ],
                notes: "Results within normal limits."
            }
        },
        {
            id: "TEST-003",
            name: "Lipid Profile",
            code: "LIPID",
            department: "Chemistry",
            priority: "high",
            status: "completed",
            price: 55.00,
            sampleType: "Serum",
            sampleVolume: "5 mL",
            container: "Red Top",
            collectionTime: "2024-03-10 10:15",
            collectedBy: "Nurse Jane Doe",
            result: {
                status: "completed",
                approved: false,
                approvedBy: null,
                approvedDate: null,
                parameters: [
                    { name: "Total Cholesterol", value: "245 mg/dL", range: "<200", unit: "mg/dL", flag: "high" },
                    { name: "LDL Cholesterol", value: "165 mg/dL", range: "<100", unit: "mg/dL", flag: "high" },
                    { name: "HDL Cholesterol", value: "45 mg/dL", range: ">40", unit: "mg/dL", flag: "normal" },
                    { name: "Triglycerides", value: "180 mg/dL", range: "<150", unit: "mg/dL", flag: "high" }
                ],
                notes: "High cholesterol levels detected. Recommend lifestyle changes and follow-up."
            }
        },
        {
            id: "TEST-004",
            name: "Liver Function Test",
            code: "LFT",
            department: "Chemistry",
            priority: "medium",
            status: "processing",
            price: 15.50,
            sampleType: "Serum",
            sampleVolume: "3 mL",
            container: "Red Top",
            collectionTime: "2024-03-10 10:15",
            collectedBy: "Nurse Jane Doe",
            result: {
                status: "pending",
                approved: false,
                approvedBy: null,
                approvedDate: null,
                parameters: [
                    { name: "ALT", value: null, range: "7-56", unit: "U/L", flag: "pending" },
                    { name: "AST", value: null, range: "5-40", unit: "U/L", flag: "pending" },
                    { name: "ALP", value: null, range: "44-147", unit: "U/L", flag: "pending" }
                ],
                notes: "Test in progress."
            }
        },
        {
            id: "TEST-005",
            name: "Urinalysis",
            code: "UA",
            department: "Urinalysis",
            priority: "low",
            status: "pending",
            price: 5.00,
            sampleType: "Urine",
            sampleVolume: "10 mL",
            container: "Sterile Cup",
            collectionTime: null,
            collectedBy: null,
            result: {
                status: "pending",
                approved: false,
                approvedBy: null,
                approvedDate: null,
                parameters: [],
                notes: "Awaiting sample collection."
            }
        }
    ],
    
    // العينات
    samples: [
        {
            id: "SAMP-001",
            sampleType: "Whole Blood",
            container: "Lavender Top (EDTA)",
            barcode: "LBC-2024-001-001",
            collectionTime: "2024-03-10 10:15",
            collectedBy: "Nurse Jane Doe",
            status: "processed",
            storage: "Refrigerator A1",
            tests: ["Complete Blood Count (CBC)"]
        },
        {
            id: "SAMP-002",
            sampleType: "Serum",
            container: "Red Top",
            barcode: "LBC-2024-001-002",
            collectionTime: "2024-03-10 10:15",
            collectedBy: "Nurse Jane Doe",
            status: "processing",
            storage: "Centrifuge Station 3",
            tests: ["Basic Metabolic Panel", "Lipid Profile", "Liver Function Test"]
        },
        {
            id: "SAMP-003",
            sampleType: "Urine",
            container: "Sterile Cup",
            barcode: "LBC-2024-001-003",
            collectionTime: null,
            collectedBy: null,
            status: "pending",
            storage: "Awaiting Collection",
            tests: ["Urinalysis"]
        }
    ],
    
    // الجدول الزمني
    timeline: [
        {
            id: "TL-001",
            time: "2024-03-10 09:30",
            title: "Order Created",
            description: "Lab order created by Sarah Johnson (Receptionist)",
            icon: "fas fa-file-medical",
            color: "#3498db"
        },
        {
            id: "TL-002",
            time: "2024-03-10 10:15",
            title: "Samples Collected",
            description: "Blood samples collected by Nurse Jane Doe",
            icon: "fas fa-vial",
            color: "#9b59b6"
        },
        {
            id: "TL-003",
            time: "2024-03-10 11:30",
            title: "Samples Received in Lab",
            description: "Samples received and logged in laboratory",
            icon: "fas fa-clipboard-check",
            color: "#f39c12"
        },
        {
            id: "TL-004",
            time: "2024-03-10 14:30",
            title: "CBC Results Ready",
            description: "Complete Blood Count results completed by Dr. Ahmed Hassan",
            icon: "fas fa-chart-line",
            color: "#27ae60"
        },
        {
            id: "TL-005",
            time: "2024-03-10 15:45",
            title: "BMP Results Ready",
            description: "Basic Metabolic Panel results completed",
            icon: "fas fa-chart-line",
            color: "#27ae60"
        }
    ],
    
    // الملاحظات
    notes: [
        {
            id: "NOTE-001",
            author: "Dr. Sarah Wilson",
            date: "2024-03-10",
            content: "Patient has history of high cholesterol. Please flag any abnormal results.",
            type: "doctor_note"
        },
        {
            id: "NOTE-002",
            author: "Sarah Johnson",
            date: "2024-03-10",
            content: "Patient requested email notification when results are ready.",
            type: "reception_note"
        }
    ]
};

// متغيرات عامة
let currentOrder = {};
let currentTestForResult = null;

/**
 * تهيئة صفحة عرض الطلب
 */
function initializeOrderView() {
    // الحصول على معرف الطلب من URL
    const orderId = getOrderIdFromURL() || 'ORD-2024-001';
    
    // تحميل بيانات الطلب
    loadOrderData(orderId);
    
    // تحديث واجهة المستخدم
    updateOrderUI();
    
    // تحميل الاختبارات
    loadTests();
    
    // تحميل العينات
    loadSamples();
    
    // تحميل الجدول الزمني
    loadTimeline();
    
    // إعداد مستمعي الأحداث
    setupOrderEventListeners();
    
    // إظهار إشعار
    showNotification('Order details loaded successfully', 'success');
}

/**
 * الحصول على معرف الطلب من URL
 */
function getOrderIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('orderId') || urlParams.get('id');
}

/**
 * تحميل بيانات الطلب
 */
function loadOrderData(orderId) {
    console.log(`Loading order data for ID: ${orderId}`);
    
    // استخدام البيانات التجريبية
    currentOrder = { ...sampleOrderData };
    
    // تحديث العنوان
    document.title = `Order ${currentOrder.orderId} - Lab Management`;
}

/**
 * تحديث واجهة المستخدم ببيانات الطلب
 */
function updateOrderUI() {
    if (!currentOrder) return;
    
    // تحديث العنوان
    const titleElement = document.querySelector('.order-header h2');
    titleElement.innerHTML = `
        <i class="fas fa-file-medical-alt"></i> Lab Order #${currentOrder.orderId}
        <span class="order-status-badge status-${currentOrder.status}">${getStatusText(currentOrder.status)}</span>
    `;
    
    // تحديث معلومات المريض
    document.getElementById('patientAvatarSmall').textContent = 
        currentOrder.patient.name.split(' ').map(n => n[0]).join('').toUpperCase();
    document.getElementById('patientName').textContent = currentOrder.patient.name;
    document.getElementById('patientId').textContent = currentOrder.patient.id;
    document.getElementById('patientAgeGender').textContent = 
        `${currentOrder.patient.age} / ${currentOrder.patient.gender}`;
    document.getElementById('patientBloodType').textContent = currentOrder.patient.bloodType;
    document.getElementById('patientInsurance').textContent = currentOrder.patient.insurance;
    document.getElementById('referringDoctor').textContent = currentOrder.referringDoctor;
    
    // تحديث معلومات الطلب
    document.getElementById('orderType').textContent = currentOrder.orderType;
    document.getElementById('collectionDate').textContent = formatDate(currentOrder.collectionDate);
    document.getElementById('expectedCompletion').textContent = formatDate(currentOrder.expectedCompletion);
    document.getElementById('totalTests').textContent = currentOrder.tests.length;
    document.getElementById('totalAmount').textContent = `$${currentOrder.totalAmount.toFixed(2)}`;
    
    // تحديث عداد الاختبارات
    document.getElementById('testsCount').textContent = `${currentOrder.tests.length} Tests`;
    
    // تحديث أزرار الإجراءات بناءً على الحالة
    updateActionButtons();
    
    // تحميل النتائج إذا كانت متاحة
    if (hasResults()) {
        loadResults();
        document.getElementById('resultsSection').style.display = 'block';
    }
}

/**
 * الحصول على نص الحالة
 */
function getStatusText(status) {
    const statusMap = {
        'pending': 'Pending',
        'collected': 'Samples Collected',
        'processing': 'Processing',
        'completed': 'Completed',
        'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
}

/**
 * تحديث أزرار الإجراءات بناءً على حالة الطلب
 */
function updateActionButtons() {
    const collectBtn = document.getElementById('collectBtn');
    const resultsBtn = document.getElementById('resultsBtn');
    const verifyBtn = document.getElementById('verifyBtn');
    
    switch(currentOrder.status) {
        case 'pending':
            collectBtn.disabled = false;
            resultsBtn.disabled = true;
            verifyBtn.disabled = true;
            collectBtn.innerHTML = '<i class="fas fa-vial"></i> Collect Samples';
            break;
            
        case 'collected':
            collectBtn.disabled = true;
            resultsBtn.disabled = false;
            verifyBtn.disabled = true;
            collectBtn.innerHTML = '<i class="fas fa-check"></i> Samples Collected';
            break;
            
        case 'processing':
            collectBtn.disabled = true;
            resultsBtn.disabled = false;
            verifyBtn.disabled = true;
            collectBtn.innerHTML = '<i class="fas fa-check"></i> Samples Collected';
            break;
            
        case 'completed':
            collectBtn.disabled = true;
            resultsBtn.disabled = true;
            verifyBtn.disabled = false;
            collectBtn.innerHTML = '<i class="fas fa-check"></i> Samples Collected';
            verifyBtn.innerHTML = '<i class="fas fa-check-double"></i> Verified';
            break;
            
        case 'cancelled':
            collectBtn.disabled = true;
            resultsBtn.disabled = true;
            verifyBtn.disabled = true;
            break;
    }
}

/**
 * تحميل الاختبارات
 */
function loadTests() {
    const container = document.getElementById('testsGrid');
    container.innerHTML = '';
    
    currentOrder.tests.forEach(test => {
        const testCard = createTestCard(test);
        container.appendChild(testCard);
    });
}

/**
 * إنشاء بطاقة اختبار
 */
function createTestCard(test) {
    const card = document.createElement('div');
    card.className = `test-card priority-${test.priority}`;
    card.onclick = () => showTestDetails(test.id);
    
    // تحديد حالة الاختبار
    let statusClass = '';
    let statusText = '';
    switch(test.status) {
        case 'pending':
            statusClass = 'status-pending';
            statusText = 'Pending';
            break;
        case 'processing':
            statusClass = 'status-processing';
            statusText = 'Processing';
            break;
        case 'completed':
            statusClass = 'status-completed';
            statusText = 'Completed';
            break;
    }
    
    // إنشاء HTML البطاقة
    card.innerHTML = `
        <div class="test-header">
            <div>
                <div class="test-name">${test.name}</div>
                <div class="test-code">${test.code}</div>
            </div>
            <span class="test-status ${statusClass}">${statusText}</span>
        </div>
        <div class="test-details">
            <div><i class="fas fa-hospital"></i> ${test.department}</div>
            <div><i class="fas fa-vial"></i> ${test.sampleType}</div>
            <div><i class="fas fa-dollar-sign"></i> $${test.price.toFixed(2)}</div>
        </div>
        ${test.result && test.result.status === 'completed' ? `
            <div class="test-result">
                <strong>Result:</strong> 
                ${test.result.approved ? 
                    '<span style="color: #27ae60;"><i class="fas fa-check-circle"></i> Approved</span>' : 
                    '<span style="color: #f39c12;"><i class="fas fa-clock"></i> Awaiting Approval</span>'}
            </div>
        ` : ''}
    `;
    
    return card;
}

/**
 * تحميل العينات
 */
function loadSamples() {
    const tbody = document.getElementById('samplesTableBody');
    tbody.innerHTML = '';
    
    currentOrder.samples.forEach(sample => {
        const row = document.createElement('tr');
        
        // تحديد حالة العينة
        let statusClass = '';
        let statusText = '';
        switch(sample.status) {
            case 'pending':
                statusClass = 'status-pending';
                statusText = 'Pending';
                break;
            case 'collected':
                statusClass = 'status-collected';
                statusText = 'Collected';
                break;
            case 'processing':
                statusClass = 'status-processing';
                statusText = 'Processing';
                break;
            case 'processed':
                statusClass = 'status-completed';
                statusText = 'Processed';
                break;
        }
        
        row.innerHTML = `
            <td><span class="sample-barcode">${sample.barcode}</span></td>
            <td>${sample.sampleType}</td>
            <td>${sample.container}</td>
            <td>${sample.collectionTime ? formatDateTime(sample.collectionTime) : 'Not Collected'}</td>
            <td>${sample.collectedBy || 'N/A'}</td>
            <td><span class="test-status ${statusClass}">${statusText}</span></td>
            <td>${sample.storage}</td>
        `;
        
        tbody.appendChild(row);
    });
}

/**
 * تحميل الجدول الزمني
 */
function loadTimeline() {
    const container = document.getElementById('orderTimeline');
    container.innerHTML = '';
    
    currentOrder.timeline.forEach(event => {
        const timelineItem = createTimelineItem(event);
        container.appendChild(timelineItem);
    });
}

/**
 * إنشاء عنصر الجدول الزمني
 */
function createTimelineItem(event) {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    
    item.innerHTML = `
        <div class="timeline-icon" style="background: ${event.color};">
            <i class="${event.icon}"></i>
        </div>
        <div class="timeline-content">
            <div class="timeline-time">${formatDateTime(event.time)}</div>
            <div class="timeline-title">${event.title}</div>
            <div class="timeline-desc">${event.description}</div>
        </div>
    `;
    
    return item;
}

/**
 * تحميل النتائج
 */
function loadResults() {
    const container = document.getElementById('resultsTable');
    
    // إنشاء رأس الجدول
    container.innerHTML = `
        <thead>
            <tr>
                <th>Test</th>
                <th>Result</th>
                <th>Reference Range</th>
                <th>Unit</th>
                <th>Flag</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody id="resultsTableBody">
        </tbody>
    `;
    
    const tbody = document.getElementById('resultsTableBody');
    tbody.innerHTML = '';
    
    // إضافة النتائج
    currentOrder.tests.forEach(test => {
        if (test.result && test.result.parameters) {
            test.result.parameters.forEach(param => {
                const row = document.createElement('tr');
                
                // تحديد لون العلامة
                let flagClass = '';
                let flagText = '';
                switch(param.flag) {
                    case 'normal':
                        flagClass = 'result-normal';
                        flagText = 'Normal';
                        break;
                    case 'high':
                        flagClass = 'result-abnormal';
                        flagText = 'High';
                        break;
                    case 'low':
                        flagClass = 'result-abnormal';
                        flagText = 'Low';
                        break;
                    case 'critical':
                        flagClass = 'result-critical';
                        flagText = 'Critical';
                        break;
                    default:
                        flagClass = 'result-pending';
                        flagText = 'Pending';
                }
                
                row.innerHTML = `
                    <td><strong>${test.name}</strong><br><small>${param.name}</small></td>
                    <td>${param.value || 'Pending'}</td>
                    <td>${param.range}</td>
                    <td>${param.unit}</td>
                    <td><span class="result-value ${flagClass}">${flagText}</span></td>
                    <td>${test.result.approved ? 
                        '<span style="color: #27ae60;"><i class="fas fa-check-circle"></i> Approved</span>' : 
                        '<span style="color: #f39c12;"><i class="fas fa-clock"></i> Pending</span>'}</td>
                `;
                
                tbody.appendChild(row);
            });
        }
    });
}

/**
 * التحقق من وجود نتائج
 */
function hasResults() {
    return currentOrder.tests.some(test => 
        test.result && test.result.parameters && test.result.parameters.length > 0
    );
}

/**
 * عرض تفاصيل الاختبار
 */
function showTestDetails(testId) {
    const test = currentOrder.tests.find(t => t.id === testId);
    if (!test) {
        showNotification('Test not found', 'error');
        return;
    }
    
    const modalContent = document.getElementById('testDetailsContent');
    
    let detailsHTML = `
        <div style="margin-bottom: 20px;">
            <h3 style="color: #2c3e50; margin-bottom: 5px;">${test.name}</h3>
            <p style="color: #7f8c8d; margin-bottom: 15px;">
                Code: ${test.code} | Department: ${test.department} | Priority: ${test.priority}
            </p>
        </div>
        
        <div class="info-row">
            <span class="info-label">Sample Type</span>
            <span class="info-value">${test.sampleType}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Sample Volume</span>
            <span class="info-value">${test.sampleVolume}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Container</span>
            <span class="info-value">${test.container}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Collection Time</span>
            <span class="info-value">${test.collectionTime ? formatDateTime(test.collectionTime) : 'Not Collected'}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Collected By</span>
            <span class="info-value">${test.collectedBy || 'N/A'}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Price</span>
            <span class="info-value" style="color: #27ae60; font-weight: 700;">$${test.price.toFixed(2)}</span>
        </div>
    `;
    
    // إضافة النتائج إذا كانت متاحة
    if (test.result && test.result.parameters.length > 0) {
        detailsHTML += `
            <div class="test-parameters">
                <h4 style="margin: 25px 0 15px 0; color: #2c3e50;">Test Results</h4>
                <div class="parameter-row header">
                    <div>Parameter</div>
                    <div>Result</div>
                    <div>Reference Range</div>
                    <div>Flag</div>
                </div>
        `;
        
        test.result.parameters.forEach(param => {
            let flagClass = '';
            let flagText = '';
            switch(param.flag) {
                case 'normal':
                    flagClass = 'result-normal';
                    flagText = 'Normal';
                    break;
                case 'high':
                    flagClass = 'result-abnormal';
                    flagText = 'High';
                    break;
                case 'low':
                    flagClass = 'result-abnormal';
                    flagText = 'Low';
                    break;
                default:
                    flagClass = 'result-pending';
                    flagText = 'Pending';
            }
            
            detailsHTML += `
                <div class="parameter-row">
                    <div><strong>${param.name}</strong></div>
                    <div>${param.value || 'Pending'}</div>
                    <div>${param.range}</div>
                    <div><span class="result-value ${flagClass}">${flagText}</span></div>
                </div>
            `;
        });
        
        detailsHTML += `
                ${test.result.notes ? `
                    <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                        <strong>Notes:</strong> ${test.result.notes}
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    modalContent.innerHTML = detailsHTML;
    document.getElementById('testDetailsModal').style.display = 'block';
}

/**
 * إغلاق تفاصيل الاختبار
 */
function closeTestDetails() {
    document.getElementById('testDetailsModal').style.display = 'none';
}

/**
 * جمع العينات
 */
function collectSamples() {
    if (currentOrder.status === 'pending') {
        if (confirm('Mark all samples as collected?')) {
            showNotification('Collecting samples...', 'info');
            
            // تحديث حالة الطلب
            currentOrder.status = 'collected';
            currentOrder.timeline.push({
                id: `TL-${Date.now()}`,
                time: new Date().toISOString(),
                title: "Samples Collected",
                description: "Samples marked as collected by current user",
                icon: "fas fa-vial",
                color: "#9b59b6"
            });
            
            // تحديث حالة الاختبارات
            currentOrder.tests.forEach(test => {
                if (test.status === 'pending') {
                    test.status = 'collected';
                    test.collectionTime = new Date().toISOString();
                    test.collectedBy = 'Current User';
                }
            });
            
            // تحديث حالة العينات
            currentOrder.samples.forEach(sample => {
                if (sample.status === 'pending') {
                    sample.status = 'collected';
                    sample.collectionTime = new Date().toISOString();
                    sample.collectedBy = 'Current User';
                }
            });
            
            // تحديث واجهة المستخدم
            updateOrderUI();
            loadTests();
            loadSamples();
            loadTimeline();
            
            showNotification('Samples marked as collected', 'success');
        }
    }
}

/**
 * إدخال النتائج
 */
function enterResults() {
    // عرض قائمة الاختبارات لإدخال النتائج
    const availableTests = currentOrder.tests.filter(t => 
        t.status === 'collected' || t.status === 'processing'
    );
    
    if (availableTests.length === 0) {
        showNotification('No tests available for result entry', 'warning');
        return;
    }
    
    // إنشاء قائمة اختيار
    let testOptions = '<option value="">Select a test...</option>';
    availableTests.forEach(test => {
        testOptions += `<option value="${test.id}">${test.name} (${test.code})</option>`;
    });
    
    const testId = prompt(`Select test to enter results:\n\n${availableTests.map(t => `${t.name}`).join('\n')}`);
    
    if (testId) {
        const test = currentOrder.tests.find(t => t.id === testId);
        if (test) {
            showResultEntryForm(test);
        }
    }
}

/**
 * عرض نموذج إدخال النتائج
 */
function showResultEntryForm(test) {
    currentTestForResult = test;
    
    const formContent = document.getElementById('resultFormContent');
    
    let formHTML = `
        <h3 style="color: #2c3e50; margin-bottom: 20px;">${test.name}</h3>
        <p style="color: #7f8c8d; margin-bottom: 25px;">Enter results for ${test.code}</p>
        
        <div id="resultParameters">
    `;
    
    // إنشاء حقول الإدخال لكل معلمة
    test.result.parameters.forEach((param, index) => {
        formHTML += `
            <div class="form-group">
                <label for="param_${index}">${param.name}</label>
                <div style="display: flex; gap: 15px; align-items: center;">
                    <input type="text" 
                           id="param_${index}" 
                           class="form-control" 
                           placeholder="Enter value"
                           value="${param.value || ''}"
                           style="flex: 1;">
                    <span style="white-space: nowrap;">${param.unit}</span>
                </div>
                <small style="color: #7f8c8d;">Reference Range: ${param.range}</small>
            </div>
        `;
    });
    
    formHTML += `
        </div>
        
        <div class="form-group">
            <label for="resultNotes">Notes</label>
            <textarea id="resultNotes" class="form-control" rows="3" placeholder="Add any notes about the results...">${test.result.notes || ''}</textarea>
        </div>
        
        <div class="form-group">
            <label>
                <input type="checkbox" id="markComplete" ${test.result.status === 'completed' ? 'checked' : ''}>
                Mark test as complete
            </label>
        </div>
    `;
    
    formContent.innerHTML = formHTML;
    document.getElementById('resultModal').style.display = 'block';
}

/**
 * حفظ نتائج الاختبار
 */
function saveTestResult() {
    if (!currentTestForResult) return;
    
    showNotification('Saving test results...', 'info');
    
    // جمع القيم المدخلة
    const parameters = [];
    for (let i = 0; i < currentTestForResult.result.parameters.length; i++) {
        const input = document.getElementById(`param_${i}`);
        const value = input.value.trim();
        
        // تحديد العلامة بناءً على القيمة والنطاق المرجعي
        let flag = 'pending';
        if (value) {
            // هنا يمكن إضافة منطق مقارنة مع النطاق المرجعي
            flag = 'normal'; // مؤقت
        }
        
        parameters.push({
            ...currentTestForResult.result.parameters[i],
            value: value,
            flag: flag
        });
    }
    
    // تحديث نتيجة الاختبار
    currentTestForResult.result = {
        ...currentTestForResult.result,
        parameters: parameters,
        status: document.getElementById('markComplete').checked ? 'completed' : 'processing',
        notes: document.getElementById('resultNotes').value
    };
    
    // تحديث حالة الاختبار
    if (document.getElementById('markComplete').checked) {
        currentTestForResult.status = 'completed';
        
        // إضافة إلى الجدول الزمني
        currentOrder.timeline.push({
            id: `TL-${Date.now()}`,
            time: new Date().toISOString(),
            title: `${currentTestForResult.name} Results Ready`,
            description: `Test results entered by current user`,
            icon: "fas fa-chart-line",
            color: "#27ae60"
        });
    }
    
    // تحديث حالة الطلب العامة
    updateOverallOrderStatus();
    
    // تحديث واجهة المستخدم
    loadTests();
    loadTimeline();
    
    if (hasResults()) {
        loadResults();
        document.getElementById('resultsSection').style.display = 'block';
    }
    
    // إغلاق النافذة
    closeResultModal();
    
    showNotification('Test results saved successfully', 'success');
}

/**
 * تحديث حالة الطلب العامة
 */
function updateOverallOrderStatus() {
    const allTests = currentOrder.tests;
    
    if (allTests.every(t => t.status === 'completed')) {
        currentOrder.status = 'completed';
    } else if (allTests.some(t => t.status === 'processing' || t.status === 'completed')) {
        currentOrder.status = 'processing';
    } else if (allTests.some(t => t.status === 'collected')) {
        currentOrder.status = 'collected';
    }
    
    updateOrderUI();
}

/**
 * إغلاق نافذة النتائج
 */
function closeResultModal() {
    document.getElementById('resultModal').style.display = 'none';
    currentTestForResult = null;
}

/**
 * تحديث حالة الطلب
 */
function updateOrderStatus() {
    document.getElementById('newStatus').value = currentOrder.status;
    document.getElementById('statusModal').style.display = 'block';
}

/**
 * إغلاق نافذة تحديث الحالة
 */
function closeStatusModal() {
    document.getElementById('statusModal').style.display = 'none';
}

/**
 * حفظ تغيير الحالة
 */
function saveStatusChange() {
    const newStatus = document.getElementById('newStatus').value;
    const notes = document.getElementById('statusNotes').value;
    
    if (newStatus === currentOrder.status) {
        showNotification('Status is already set to this value', 'warning');
        return;
    }
    
    showNotification('Updating order status...', 'info');
    
    // تحديث حالة الطلب
    currentOrder.status = newStatus;
    
    // إضافة إلى الجدول الزمني
    currentOrder.timeline.push({
        id: `TL-${Date.now()}`,
        time: new Date().toISOString(),
        title: `Status Changed to ${getStatusText(newStatus)}`,
        description: notes || `Status updated by current user`,
        icon: "fas fa-sync-alt",
        color: "#3498db"
    });
    
    // تحديث واجهة المستخدم
    updateOrderUI();
    loadTimeline();
    
    // إغلاق النافذة
    closeStatusModal();
    
    showNotification('Order status updated successfully', 'success');
}

/**
 * التحقق من الطلب
 */
function verifyOrder() {
    if (currentOrder.status === 'completed') {
        if (confirm('Verify and approve all test results?')) {
            showNotification('Verifying order...', 'info');
            
            // التحقق من جميع النتائج
            currentOrder.tests.forEach(test => {
                if (test.result) {
                    test.result.approved = true;
                    test.result.approvedBy = 'Current User';
                    test.result.approvedDate = new Date().toISOString();
                }
            });
            
            // إضافة إلى الجدول الزمني
            currentOrder.timeline.push({
                id: `TL-${Date.now()}`,
                time: new Date().toISOString(),
                title: "Order Verified",
                description: "All test results verified and approved by current user",
                icon: "fas fa-check-double",
                color: "#27ae60"
            });
            
            // تحديث واجهة المستخدم
            loadTests();
            loadTimeline();
            if (hasResults()) loadResults();
            
            showNotification('Order verified successfully', 'success');
        }
    }
}

/**
 * الموافقة على جميع النتائج
 */
function approveAllResults() {
    if (confirm('Approve all test results?')) {
        showNotification('Approving all results...', 'info');
        
        currentOrder.tests.forEach(test => {
            if (test.result && !test.result.approved) {
                test.result.approved = true;
                test.result.approvedBy = 'Current User';
                test.result.approvedDate = new Date().toISOString();
            }
        });
        
        // تحديث واجهة المستخدم
        loadTests();
        if (hasResults()) loadResults();
        
        showNotification('All results approved successfully', 'success');
    }
}

/**
 * إلغاء الطلب
 */
function cancelOrder() {
    if (confirm('Are you sure you want to cancel this order? This action cannot be undone.')) {
        showNotification('Cancelling order...', 'warning');
        
        currentOrder.status = 'cancelled';
        
        // إضافة إلى الجدول الزمني
        currentOrder.timeline.push({
            id: `TL-${Date.now()}`,
            time: new Date().toISOString(),
            title: "Order Cancelled",
            description: "Order cancelled by current user",
            icon: "fas fa-times-circle",
            color: "#e74c3c"
        });
        
        // تحديث واجهة المستخدم
        updateOrderUI();
        loadTimeline();
        
        showNotification('Order cancelled successfully', 'success');
    }
}

/**
 * طباعة الطلب
 */
function printOrder() {
    showNotification('Preparing order for printing...', 'info');
    setTimeout(() => {
        window.open('../reports/order-print.html', '_blank');
        showNotification('Print dialog opened', 'success');
    }, 500);
}

/**
 * عرض ملف المريض
 */
function viewPatientProfile() {
    showNotification('Opening patient profile...', 'info');
    setTimeout(() => {
        window.location.href = `../patients/profile.html?patientId=${currentOrder.patient.id}`;
    }, 500);
}

/**
 * عرض الفاتورة
 */
function viewInvoice() {
    showNotification('Opening invoice...', 'info');
    setTimeout(() => {
        window.location.href = `../billing/create.html?orderId=${currentOrder.orderId}`;
    }, 500);
}

/**
 * إرسال النتائج بالبريد الإلكتروني
 */
function emailResults() {
    const email = prompt('Enter email address to send results:', currentOrder.patient.email);
    if (email) {
        showNotification('Sending results via email...', 'info');
        setTimeout(() => {
            showNotification(`Results sent to ${email}`, 'success');
        }, 1500);
    }
}

/**
 * إضافة ملاحظات
 */
function addNotes() {
    const note = prompt('Enter your note:');
    if (note) {
        showNotification('Adding note...', 'info');
        
        currentOrder.notes.push({
            id: `NOTE-${Date.now()}`,
            author: 'Current User',
            date: new Date().toISOString().split('T')[0],
            content: note,
            type: 'technician_note'
        });
        
        showNotification('Note added successfully', 'success');
    }
}

/**
 * نسخ الطلب
 */
function duplicateOrder() {
    if (confirm('Create a duplicate of this order?')) {
        showNotification('Duplicating order...', 'info');
        
        const newOrderId = `ORD-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`;
        
        // في تطبيق حقيقي، هنا سيتم إنشاء طلب جديد
        setTimeout(() => {
            showNotification(`Order duplicated. New order ID: ${newOrderId}`, 'success');
            // توجيه إلى صفحة إنشاء طلب جديد مع البيانات المنسوخة
            window.location.href = `../orders/create.html?copyFrom=${currentOrder.orderId}`;
        }, 1000);
    }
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
function setupOrderEventListeners() {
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
                case 'p':
                    e.preventDefault();
                    printOrder();
                    break;
                case 's':
                    e.preventDefault();
                    updateOrderStatus();
                    break;
                case 'e':
                    e.preventDefault();
                    enterResults();
                    break;
            }
        }
    });
}

// جعل الدوال متاحة عالمياً
window.showTestDetails = showTestDetails;
window.closeTestDetails = closeTestDetails;
window.collectSamples = collectSamples;
window.enterResults = enterResults;
window.verifyOrder = verifyOrder;
window.cancelOrder = cancelOrder;
window.updateOrderStatus = updateOrderStatus;
window.closeStatusModal = closeStatusModal;
window.saveStatusChange = saveStatusChange;
window.approveAllResults = approveAllResults;
window.printOrder = printOrder;
window.viewPatientProfile = viewPatientProfile;
window.viewInvoice = viewInvoice;
window.emailResults = emailResults;
window.addNotes = addNotes;
window.duplicateOrder = duplicateOrder;
window.closeResultModal = closeResultModal;
window.saveTestResult = saveTestResult;
window.enterTestResult = enterResults;