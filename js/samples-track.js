/**
 * samples-track.js
 * تتبع وإدارة العينات في المختبر
 */

// بيانات تجريبية للعينات
const sampleTrackingData = {
    stats: {
        pending: 12,
        collected: 24,
        received: 18,
        processing: 42,
        completed: 156,
        delayed: 3,
        total: 255
    },
    
    samples: [
        {
            id: "SAMP-2024-001",
            barcode: "LBC-001-2024-A1B2C3",
            patient: {
                id: "P-1001",
                name: "John Smith",
                age: 45,
                gender: "Male"
            },
            orderId: "ORD-2024-001",
            test: "Complete Blood Count",
            department: "Hematology",
            status: "processing",
            priority: "normal",
            collectionTime: "2024-03-10 10:15",
            collectedBy: "Nurse Jane Doe",
            receivedTime: "2024-03-10 11:30",
            receivedBy: "Lab Tech Ahmed",
            currentLocation: "Hematology Analyzer Station 2",
            expectedCompletion: "2024-03-10 14:00",
            actualCompletion: null,
            timeInLab: "2h 45m",
            sampleType: "Whole Blood",
            container: "Lavender Top",
            volume: "3 mL",
            storageTemp: "2-8°C",
            notes: "Sample looks good, no hemolysis",
            timeline: [
                { time: "2024-03-10 10:15", action: "Collected", by: "Nurse Jane Doe", location: "Collection Room 1" },
                { time: "2024-03-10 10:30", action: "Labeled & Logged", by: "Reception", location: "Reception" },
                { time: "2024-03-10 11:30", action: "Received in Lab", by: "Lab Tech Ahmed", location: "Lab Reception" },
                { time: "2024-03-10 12:00", action: "Centrifuged", by: "Auto-centrifuge", location: "Processing Area" },
                { time: "2024-03-10 12:45", action: "Processing Started", by: "Analyzer #2", location: "Hematology Lab" }
            ]
        },
        {
            id: "SAMP-2024-002",
            barcode: "LBC-002-2024-D4E5F6",
            patient: {
                id: "P-1002",
                name: "Sarah Johnson",
                age: 32,
                gender: "Female"
            },
            orderId: "ORD-2024-002",
            test: "Lipid Profile",
            department: "Chemistry",
            status: "completed",
            priority: "high",
            collectionTime: "2024-03-10 09:30",
            collectedBy: "Dr. Wilson",
            receivedTime: "2024-03-10 10:15",
            receivedBy: "Lab Tech Maria",
            currentLocation: "Storage - Refrigerator A1",
            expectedCompletion: "2024-03-10 13:00",
            actualCompletion: "2024-03-10 12:45",
            timeInLab: "3h 15m",
            sampleType: "Serum",
            container: "Red Top",
            volume: "5 mL",
            storageTemp: "2-8°C",
            notes: "Results show high cholesterol",
            timeline: [
                { time: "2024-03-10 09:30", action: "Collected", by: "Dr. Wilson", location: "Clinic" },
                { time: "2024-03-10 10:15", action: "Received in Lab", by: "Lab Tech Maria", location: "Lab Reception" },
                { time: "2024-03-10 10:45", action: "Centrifuged", by: "Auto-centrifuge", location: "Processing Area" },
                { time: "2024-03-10 11:30", action: "Analysis Started", by: "Chemistry Analyzer", location: "Chemistry Lab" },
                { time: "2024-03-10 12:45", action: "Analysis Completed", by: "System", location: "Chemistry Lab" },
                { time: "2024-03-10 13:00", action: "Stored", by: "Lab Tech", location: "Storage" }
            ]
        },
        {
            id: "SAMP-2024-003",
            barcode: "LBC-003-2024-G7H8I9",
            patient: {
                id: "P-1003",
                name: "Robert Chen",
                age: 58,
                gender: "Male"
            },
            orderId: "ORD-2024-003",
            test: "Urinalysis",
            department: "Urinalysis",
            status: "pending",
            priority: "normal",
            collectionTime: null,
            collectedBy: null,
            receivedTime: null,
            receivedBy: null,
            currentLocation: "Awaiting Collection",
            expectedCompletion: "2024-03-10 16:00",
            actualCompletion: null,
            timeInLab: null,
            sampleType: "Urine",
            container: "Sterile Cup",
            volume: "10 mL",
            storageTemp: "Room Temp",
            notes: "Patient to collect sample at home",
            timeline: [
                { time: "2024-03-10 08:00", action: "Order Created", by: "System", location: "Reception" }
            ]
        },
        {
            id: "SAMP-2024-004",
            barcode: "LBC-004-2024-J1K2L3",
            patient: {
                id: "P-1004",
                name: "Emily Wilson",
                age: 28,
                gender: "Female"
            },
            orderId: "ORD-2024-004",
            test: "Culture & Sensitivity",
            department: "Microbiology",
            status: "analyzing",
            priority: "high",
            collectionTime: "2024-03-09 14:30",
            collectedBy: "Nurse Tom",
            receivedTime: "2024-03-09 15:45",
            receivedBy: "Microbiologist Dr. Lee",
            currentLocation: "Incubator Station 3",
            expectedCompletion: "2024-03-11 09:00",
            actualCompletion: null,
            timeInLab: "18h 15m",
            sampleType: "Swab",
            container: "Culture Tube",
            volume: "N/A",
            storageTemp: "37°C",
            notes: "24-hour incubation required",
            timeline: [
                { time: "2024-03-09 14:30", action: "Collected", by: "Nurse Tom", location: "Clinic" },
                { time: "2024-03-09 15:45", action: "Received in Lab", by: "Dr. Lee", location: "Microbiology Lab" },
                { time: "2024-03-09 16:30", action: "Plated & Incubated", by: "Dr. Lee", location: "Incubator Station" },
                { time: "2024-03-10 08:00", action: "Growth Observed", by: "System", location: "Incubator" }
            ]
        },
        {
            id: "SAMP-2024-005",
            barcode: "LBC-005-2024-M4N5O6",
            patient: {
                id: "P-1005",
                name: "Michael Brown",
                age: 65,
                gender: "Male"
            },
            orderId: "ORD-2024-005",
            test: "Liver Function Test",
            department: "Chemistry",
            status: "delayed",
            priority: "normal",
            collectionTime: "2024-03-10 08:45",
            collectedBy: "Nurse Sarah",
            receivedTime: "2024-03-10 09:30",
            receivedBy: "Lab Tech John",
            currentLocation: "Chemistry Lab - Delayed Queue",
            expectedCompletion: "2024-03-10 12:00",
            actualCompletion: null,
            timeInLab: "4h 30m",
            sampleType: "Serum",
            container: "Red Top",
            volume: "3 mL",
            storageTemp: "2-8°C",
            notes: "Analyzer maintenance delay",
            timeline: [
                { time: "2024-03-10 08:45", action: "Collected", by: "Nurse Sarah", location: "Collection Room" },
                { time: "2024-03-10 09:30", action: "Received in Lab", by: "Lab Tech John", location: "Chemistry Lab" },
                { time: "2024-03-10 10:00", action: "Delayed", by: "System", location: "Chemistry Lab" }
            ]
        },
        {
            id: "SAMP-2024-006",
            barcode: "LBC-006-2024-P7Q8R9",
            patient: {
                id: "P-1006",
                name: "Lisa Taylor",
                age: 41,
                gender: "Female"
            },
            orderId: "ORD-2024-006",
            test: "Thyroid Panel",
            department: "Chemistry",
            status: "collected",
            priority: "normal",
            collectionTime: "2024-03-10 11:00",
            collectedBy: "Dr. Gupta",
            receivedTime: null,
            receivedBy: null,
            currentLocation: "Collection Room - Transport Box",
            expectedCompletion: "2024-03-10 15:30",
            actualCompletion: null,
            timeInLab: null,
            sampleType: "Serum",
            container: "Red Top",
            volume: "3 mL",
            storageTemp: "Room Temp",
            notes: "Awaiting transport to main lab",
            timeline: [
                { time: "2024-03-10 11:00", action: "Collected", by: "Dr. Gupta", location: "Clinic" },
                { time: "2024-03-10 11:15", action: "Packaged for Transport", by: "Nurse", location: "Collection Room" }
            ]
        },
        {
            id: "SAMP-2024-007",
            barcode: "LBC-007-2024-S1T2U3",
            patient: {
                id: "P-1007",
                name: "David Miller",
                age: 52,
                gender: "Male"
            },
            orderId: "ORD-2024-007",
            test: "Coagulation Panel",
            department: "Hematology",
            status: "received",
            priority: "urgent",
            collectionTime: "2024-03-10 12:30",
            collectedBy: "Nurse Jane",
            receivedTime: "2024-03-10 13:15",
            receivedBy: "Lab Supervisor",
            currentLocation: "Hematology Lab - Priority Queue",
            expectedCompletion: "2024-03-10 14:30",
            actualCompletion: null,
            timeInLab: "0h 45m",
            sampleType: "Citrated Plasma",
            container: "Blue Top",
            volume: "2.7 mL",
            storageTemp: "2-8°C",
            notes: "STAT priority - process immediately",
            timeline: [
                { time: "2024-03-10 12:30", action: "Collected", by: "Nurse Jane", location: "ER" },
                { time: "2024-03-10 13:15", action: "Received - STAT", by: "Lab Supervisor", location: "Hematology Lab" }
            ]
        },
        {
            id: "SAMP-2024-008",
            barcode: "LBC-008-2024-V4W5X6",
            patient: {
                id: "P-1008",
                name: "Anna Garcia",
                age: 37,
                gender: "Female"
            },
            orderId: "ORD-2024-008",
            test: "Blood Group & Rh",
            department: "Immunohematology",
            status: "completed",
            priority: "normal",
            collectionTime: "2024-03-10 09:00",
            collectedBy: "Phlebotomist",
            receivedTime: "2024-03-10 09:30",
            receivedBy: "Lab Tech",
            currentLocation: "Storage - Blood Bank",
            expectedCompletion: "2024-03-10 11:00",
            actualCompletion: "2024-03-10 10:45",
            timeInLab: "1h 45m",
            sampleType: "Whole Blood",
            container: "Pink Top",
            volume: "5 mL",
            storageTemp: "2-8°C",
            notes: "Blood group: A Positive",
            timeline: [
                { time: "2024-03-10 09:00", action: "Collected", by: "Phlebotomist", location: "Blood Bank" },
                { time: "2024-03-10 09:30", action: "Received", by: "Lab Tech", location: "Blood Bank Lab" },
                { time: "2024-03-10 10:00", action: "Testing Started", by: "Technician", location: "Blood Bank" },
                { time: "2024-03-10 10:45", action: "Completed", by: "System", location: "Blood Bank" }
            ]
        }
    ],
    
    // مواقع العينات
    locations: [
        { name: "Collection Room 1", count: 8, type: "collection" },
        { name: "Reception", count: 12, type: "reception" },
        { name: "Hematology Lab", count: 15, type: "lab" },
        { name: "Chemistry Lab", count: 22, type: "lab" },
        { name: "Microbiology Lab", count: 7, type: "lab" },
        { name: "Storage Area", count: 45, type: "storage" },
        { name: "Transport Van", count: 3, type: "transport" }
    ],
    
    // مراحل التتبع
    trackingStages: [
        { id: 1, name: "Order Created", icon: "fa-file-medical" },
        { id: 2, name: "Sample Collection", icon: "fa-syringe" },
        { id: 3, name: "Transport to Lab", icon: "fa-truck" },
        { id: 4, name: "Lab Reception", icon: "fa-clipboard-check" },
        { id: 5, name: "Processing", icon: "fa-cogs" },
        { id: 6, name: "Analysis", icon: "fa-microscope" },
        { id: 7, name: "Results Verification", icon: "fa-check-double" },
        { id: 8, name: "Storage/Disposal", icon: "fa-archive" }
    ]
};

// متغيرات عامة
let currentView = 'table';
let selectedSamples = new Set();
let filteredSamples = [];

/**
 * تهيئة صفحة تتبع العينات
 */
function initializeSampleTracking() {
    // تحديث الإحصائيات
    updateStats();
    
    // تحميل العينات
    loadSamples();
    
    // تحميل الجدول الزمني
    loadTimelineView();
    
    // تحميل الخريطة
    loadMapView();
    
    // إعداد مستمعي الأحداث
    setupTrackingEventListeners();
    
    // إظهار إشعار
    showNotification('Sample tracking system loaded', 'success');
}

/**
 * تحديث الإحصائيات
 */
function updateStats() {
    const stats = sampleTrackingData.stats;
    
    document.getElementById('pendingCount').textContent = stats.pending;
    document.getElementById('collectedCount').textContent = stats.collected;
    document.getElementById('receivedCount').textContent = stats.received;
    document.getElementById('processingCount').textContent = stats.processing;
    document.getElementById('completedCount').textContent = stats.completed;
    document.getElementById('delayedCount').textContent = stats.delayed;
    
    document.getElementById('totalSamplesCount').textContent = `Showing ${stats.total} samples`;
}

/**
 * تحميل العينات في الجدول
 */
function loadSamples() {
    const tbody = document.getElementById('trackingTableBody');
    const emptyState = document.getElementById('emptySamples');
    
    filteredSamples = [...sampleTrackingData.samples];
    
    if (filteredSamples.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = '';
    
    filteredSamples.forEach(sample => {
        const row = createSampleTableRow(sample);
        tbody.appendChild(row);
    });
}

/**
 * إنشاء صف جدول للعينة
 */
function createSampleTableRow(sample) {
    const row = document.createElement('tr');
    
    // تحديد حالة التقدم
    let progressClass = '';
    switch(sample.status) {
        case 'pending': progressClass = 'progress-pending'; break;
        case 'collected': progressClass = 'progress-collected'; break;
        case 'received': progressClass = 'progress-received'; break;
        case 'processing': case 'analyzing': progressClass = 'progress-processing'; break;
        case 'completed': progressClass = 'progress-completed'; break;
        default: progressClass = 'progress-pending';
    }
    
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
        case 'received':
            statusClass = 'status-received';
            statusText = 'Received';
            break;
        case 'processing':
            statusClass = 'status-processing';
            statusText = 'Processing';
            break;
        case 'analyzing':
            statusClass = 'status-analyzing';
            statusText = 'Analyzing';
            break;
        case 'completed':
            statusClass = 'status-completed';
            statusText = 'Completed';
            break;
        case 'delayed':
            statusClass = 'status-delayed';
            statusText = 'Delayed';
            break;
    }
    
    // تحديد لون الأولوية
    let priorityBadge = '';
    if (sample.priority === 'urgent') {
        priorityBadge = '<span class="badge badge-danger" style="margin-left: 5px;">URGENT</span>';
    } else if (sample.priority === 'high') {
        priorityBadge = '<span class="badge badge-warning" style="margin-left: 5px;">HIGH</span>';
    }
    
    row.innerHTML = `
        <td>
            <input type="checkbox" class="sample-checkbox" value="${sample.id}" 
                   onchange="toggleSampleSelection('${sample.id}')">
        </td>
        <td>
            <div class="sample-barcode">${sample.barcode}</div>
            <small style="color: #7f8c8d;">${sample.id}</small>
        </td>
        <td>
            <strong>${sample.patient.name}</strong><br>
            <small>${sample.patient.id} | ${sample.patient.age} ${sample.patient.gender}</small>
        </td>
        <td>
            ${sample.test} ${priorityBadge}<br>
            <small style="color: #7f8c8d;">${sample.department}</small>
        </td>
        <td>
            <span class="sample-status ${statusClass}">
                <i class="fas fa-circle" style="font-size: 8px;"></i>
                ${statusText}
            </span>
        </td>
        <td>
            <div class="sample-progress">
                <div class="progress-bar ${progressClass}"></div>
            </div>
            <small style="color: #7f8c8d;">${getProgressPercentage(sample.status)}%</small>
        </td>
        <td>
            ${sample.currentLocation}<br>
            <small style="color: #7f8c8d;">${sample.storageTemp}</small>
        </td>
        <td>
            ${sample.timeInLab || 'N/A'}<br>
            <small style="color: #7f8c8d;">
                ${sample.expectedCompletion ? 'Due: ' + formatTime(sample.expectedCompletion) : ''}
            </small>
        </td>
        <td>
            <button class="btn-icon" onclick="viewSampleDetails('${sample.id}')" title="View Details">
                <i class="fas fa-eye"></i>
            </button>
            <button class="btn-icon" onclick="updateSampleStatusModal('${sample.id}')" title="Update Status">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn-icon" onclick="printSampleLabel('${sample.id}')" title="Print Label">
                <i class="fas fa-print"></i>
            </button>
        </td>
    `;
    
    return row;
}

/**
 * الحصول على نسبة التقدم
 */
function getProgressPercentage(status) {
    const progressMap = {
        'pending': 20,
        'collected': 40,
        'received': 60,
        'processing': 80,
        'analyzing': 90,
        'completed': 100,
        'delayed': 50
    };
    return progressMap[status] || 0;
}

/**
 * تحميل عرض الجدول الزمني
 */
function loadTimelineView() {
    const container = document.getElementById('timelineTrack');
    container.innerHTML = '';
    
    // أخذ أول 6 عينات للعرض
    const displaySamples = sampleTrackingData.samples.slice(0, 6);
    
    displaySamples.forEach(sample => {
        const timelineItem = createTimelineItem(sample);
        container.appendChild(timelineItem);
    });
}

/**
 * إنشاء عنصر الجدول الزمني
 */
function createTimelineItem(sample) {
    const item = document.createElement('div');
    item.className = `timeline-item-track ${sample.status}`;
    
    // الحصول على آخر حدث
    const lastEvent = sample.timeline[sample.timeline.length - 1];
    
    item.innerHTML = `
        <div class="timeline-header">
            <div>
                <strong>${sample.barcode}</strong><br>
                <small style="color: #7f8c8d;">${sample.patient.name}</small>
            </div>
            <span class="sample-status status-${sample.status}">
                ${sample.status.toUpperCase()}
            </span>
        </div>
        
        <div style="margin: 15px 0;">
            <div><strong>Test:</strong> ${sample.test}</div>
            <div><strong>Location:</strong> ${sample.currentLocation}</div>
            <div><strong>Time in Lab:</strong> ${sample.timeInLab || 'N/A'}</div>
        </div>
        
        <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #dee2e6;">
            <div style="font-size: 0.9rem; color: #7f8c8d;">
                <i class="fas fa-history"></i> Last Event
            </div>
            <div style="margin-top: 5px;">
                <strong>${lastEvent.action}</strong><br>
                <small>${formatTime(lastEvent.time)} by ${lastEvent.by}</small>
            </div>
        </div>
        
        <div style="margin-top: 15px;">
            <button class="btn-icon" onclick="viewSampleDetails('${sample.id}')" style="width: 100%;">
                <i class="fas fa-chart-line"></i> Track Details
            </button>
        </div>
    `;
    
    return item;
}

/**
 * تحميل عرض الخريطة
 */
function loadMapView() {
    const locationList = document.getElementById('locationList');
    locationList.innerHTML = '';
    
    sampleTrackingData.locations.forEach(location => {
        const locationItem = document.createElement('div');
        locationItem.className = 'location-item';
        locationItem.style.cssText = `
            padding: 15px;
            margin-bottom: 10px;
            background: #f8f9fa;
            border-radius: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        `;
        
        let icon = 'fa-map-marker';
        let color = '#3498db';
        
        switch(location.type) {
            case 'collection': icon = 'fa-syringe'; color = '#f39c12'; break;
            case 'reception': icon = 'fa-clipboard-check'; color = '#9b59b6'; break;
            case 'lab': icon = 'fa-flask'; color = '#1abc9c'; break;
            case 'storage': icon = 'fa-archive'; color = '#95a5a6'; break;
            case 'transport': icon = 'fa-truck'; color = '#e74c3c'; break;
        }
        
        locationItem.innerHTML = `
            <div>
                <i class="fas ${icon}" style="color: ${color}; margin-right: 10px;"></i>
                <strong>${location.name}</strong>
                <div style="font-size: 0.9rem; color: #7f8c8d;">
                    ${location.count} samples
                </div>
            </div>
            <button class="btn-icon" onclick="viewLocationSamples('${location.name}')">
                <i class="fas fa-eye"></i> View
            </button>
        `;
        
        locationList.appendChild(locationItem);
    });
}

/**
 * تبديل العرض
 */
function switchView(view) {
    // تحديث أزرار العرض
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelector(`.view-btn[onclick="switchView('${view}')"]`).classList.add('active');
    
    // إخفاء جميع العروض
    document.getElementById('tableView').style.display = 'none';
    document.getElementById('timelineView').style.display = 'none';
    document.getElementById('mapView').style.display = 'none';
    
    // إظهار العرض المحدد
    document.getElementById(`${view}View`).style.display = 'block';
    currentView = view;
    
    // تحديث البيانات إذا لزم الأمر
    if (view === 'timeline') {
        refreshTimeline();
    } else if (view === 'map') {
        refreshMap();
    }
}

/**
 * تحديث الجدول الزمني
 */
function refreshTimeline() {
    loadTimelineView();
    showNotification('Timeline view refreshed', 'success');
}

/**
 * تحديث الخريطة
 */
function refreshMap() {
    loadMapView();
    showNotification('Location map updated', 'success');
}

/**
 * البحث عن العينات
 */
function searchSamples() {
    const barcode = document.getElementById('searchBarcode').value.toLowerCase();
    const patient = document.getElementById('searchPatient').value.toLowerCase();
    const order = document.getElementById('searchOrder').value.toLowerCase();
    const status = document.getElementById('searchStatus').value;
    
    filteredSamples = sampleTrackingData.samples.filter(sample => {
        // فلترة حسب الباركود
        if (barcode && !sample.barcode.toLowerCase().includes(barcode) && 
            !sample.id.toLowerCase().includes(barcode)) {
            return false;
        }
        
        // فلترة حسب المريض
        if (patient && !sample.patient.name.toLowerCase().includes(patient) && 
            !sample.patient.id.toLowerCase().includes(patient)) {
            return false;
        }
        
        // فلترة حسب الطلب
        if (order && !sample.orderId.toLowerCase().includes(order)) {
            return false;
        }
        
        // فلترة حسب الحالة
        if (status && sample.status !== status) {
            return false;
        }
        
        return true;
    });
    
    // تحديث الجدول
    updateTableWithFilteredSamples();
    
    // تحديث الإحصائيات
    document.getElementById('totalSamplesCount').textContent = 
        `Showing ${filteredSamples.length} of ${sampleTrackingData.samples.length} samples`;
    
    showNotification(`Found ${filteredSamples.length} samples`, 'success');
}

/**
 * تحديث الجدول بالعينات المفلترة
 */
function updateTableWithFilteredSamples() {
    const tbody = document.getElementById('trackingTableBody');
    const emptyState = document.getElementById('emptySamples');
    
    if (filteredSamples.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = '';
    
    filteredSamples.forEach(sample => {
        const row = createSampleTableRow(sample);
        tbody.appendChild(row);
    });
}

/**
 * مسح البحث
 */
function clearSearch() {
    document.getElementById('searchBarcode').value = '';
    document.getElementById('searchPatient').value = '';
    document.getElementById('searchOrder').value = '';
    document.getElementById('searchStatus').value = '';
    
    filteredSamples = [...sampleTrackingData.samples];
    updateTableWithFilteredSamples();
    
    document.getElementById('totalSamplesCount').textContent = 
        `Showing ${filteredSamples.length} samples`;
    
    showNotification('Search cleared', 'info');
}

/**
 * فلترة حسب القسم
 */
function filterByDepartment() {
    const department = document.querySelector('select[onchange="filterByDepartment()"]').value;
    
    if (!department) {
        filteredSamples = [...sampleTrackingData.samples];
    } else {
        filteredSamples = sampleTrackingData.samples.filter(sample => 
            sample.department.toLowerCase() === department
        );
    }
    
    updateTableWithFilteredSamples();
    
    document.getElementById('totalSamplesCount').textContent = 
        `Showing ${filteredSamples.length} samples`;
}

/**
 * فلترة حسب الحالة
 */
function filterSamples(status) {
    document.getElementById('searchStatus').value = status;
    searchSamples();
}

/**
 * تبديل تحديد الكل
 */
function toggleSelectAll() {
    const selectAll = document.getElementById('selectAll').checked;
    const checkboxes = document.querySelectorAll('.sample-checkbox');
    
    selectedSamples.clear();
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = selectAll;
        if (selectAll) {
            selectedSamples.add(checkbox.value);
        }
    });
    
    updateSelectionCount();
}

/**
 * تبديل تحديد عينة
 */
function toggleSampleSelection(sampleId) {
    const checkbox = document.querySelector(`.sample-checkbox[value="${sampleId}"]`);
    
    if (checkbox.checked) {
        selectedSamples.add(sampleId);
    } else {
        selectedSamples.delete(sampleId);
    }
    
    // تحديث زر "تحديد الكل"
    const totalCheckboxes = document.querySelectorAll('.sample-checkbox').length;
    const checkedCount = document.querySelectorAll('.sample-checkbox:checked').length;
    document.getElementById('selectAll').checked = checkedCount === totalCheckboxes;
    
    updateSelectionCount();
}

/**
 * تحديث عداد التحديد
 */
function updateSelectionCount() {
    // يمكن إضافة عداد في الواجهة إذا لزم الأمر
    console.log(`${selectedSamples.size} samples selected`);
}

/**
 * مسح ضوئي للباركود
 */
function scanBarcode() {
    document.getElementById('scanModal').style.display = 'block';
    document.getElementById('scanResult').style.display = 'none';
    document.getElementById('manualBarcode').value = '';
}

/**
 * إغلاق نافذة المسح الضوئي
 */
function closeScanModal() {
    document.getElementById('scanModal').style.display = 'none';
}

/**
 * بدء الماسح الضوئي
 */
function startScanner() {
    // محاكاة الماسح الضوئي
    showNotification('Starting barcode scanner...', 'info');
    
    // في تطبيق حقيقي، هنا سيتم تفعيل الكاميرا
    setTimeout(() => {
        const barcode = sampleTrackingData.samples[0].barcode;
        document.getElementById('manualBarcode').value = barcode;
        showNotification('Scanner ready. Point camera at barcode.', 'success');
    }, 1000);
}

/**
 * معالجة الباركود
 */
function processBarcode() {
    const barcode = document.getElementById('manualBarcode').value.trim();
    
    if (!barcode) {
        showNotification('Please enter or scan a barcode', 'error');
        return;
    }
    
    // البحث عن العينة
    const sample = sampleTrackingData.samples.find(s => 
        s.barcode === barcode || s.id === barcode
    );
    
    if (sample) {
        // عرض نتيجة المسح الضوئي
        document.getElementById('scannedSampleInfo').textContent = 
            `${sample.patient.name} - ${sample.test} (${sample.status})`;
        document.getElementById('scanResult').style.display = 'block';
        
        // تمرير العينة إلى تفاصيل العينة
        setTimeout(() => {
            closeScanModal();
            viewSampleDetails(sample.id);
        }, 1500);
    } else {
        showNotification('Sample not found with this barcode', 'error');
    }
}

/**
 * عرض تفاصيل العينة
 */
function viewSampleDetails(sampleId) {
    const sample = sampleTrackingData.samples.find(s => s.id === sampleId);
    if (!sample) {
        showNotification('Sample not found', 'error');
        return;
    }
    
    const modalContent = document.getElementById('sampleDetailsContent');
    
    let detailsHTML = `
        <div class="sample-info-grid">
            <div>
                <h3 style="color: #2c3e50; margin-bottom: 5px;">${sample.barcode}</h3>
                <p style="color: #7f8c8d; margin-bottom: 20px;">${sample.id}</p>
            </div>
            
            <div style="text-align: right;">
                <span class="sample-status status-${sample.status}" style="font-size: 1rem;">
                    ${sample.status.toUpperCase()}
                </span>
            </div>
        </div>
        
        <div class="sample-info-grid">
            <div>
                <strong>Patient Information</strong><br>
                ${sample.patient.name} (${sample.patient.id})<br>
                ${sample.patient.age} years, ${sample.patient.gender}<br>
                Order: ${sample.orderId}
            </div>
            
            <div>
                <strong>Test Details</strong><br>
                ${sample.test}<br>
                Department: ${sample.department}<br>
                Priority: ${sample.priority}
            </div>
        </div>
        
        <div class="sample-info-grid">
            <div>
                <strong>Sample Information</strong><br>
                Type: ${sample.sampleType}<br>
                Container: ${sample.container}<br>
                Volume: ${sample.volume}
            </div>
            
            <div>
                <strong>Storage & Location</strong><br>
                Temperature: ${sample.storageTemp}<br>
                Current Location: ${sample.currentLocation}<br>
                Time in Lab: ${sample.timeInLab || 'N/A'}
            </div>
        </div>
        
        <div style="margin-top: 25px;">
            <strong>Timeline</strong>
            <div class="sample-timeline-detailed">
    `;
    
    // إضافة مراحل التتبع
    sample.timeline.forEach((event, index) => {
        const isLast = index === sample.timeline.length - 1;
        
        detailsHTML += `
            <div class="timeline-step ${isLast ? 'current' : 'completed'}">
                <div class="timeline-step-icon">
                    <i class="fas fa-${isLast ? 'clock' : 'check'}"></i>
                </div>
                <div>
                    <strong>${event.action}</strong><br>
                    <small>${formatTime(event.time)} by ${event.by}</small><br>
                    <small style="color: #7f8c8d;">${event.location}</small>
                </div>
            </div>
        `;
    });
    
    detailsHTML += `
            </div>
        </div>
        
        ${sample.notes ? `
            <div style="margin-top: 25px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                <strong>Notes:</strong> ${sample.notes}
            </div>
        ` : ''}
    `;
    
    modalContent.innerHTML = detailsHTML;
    document.getElementById('sampleDetailsModal').style.display = 'block';
}

/**
 * إغلاق تفاصيل العينة
 */
function closeSampleDetails() {
    document.getElementById('sampleDetailsModal').style.display = 'none';
}

/**
 * تحديث حالة العينة (نافذة منبثقة)
 */
function updateSampleStatusModal(sampleId) {
    const sample = sampleTrackingData.samples.find(s => s.id === sampleId);
    if (!sample) return;
    
    // حفظ معرف العينة الحالية
    window.currentSampleId = sampleId;
    
    // تعيين القيم الحالية
    document.getElementById('sampleStatus').value = sample.status;
    document.getElementById('sampleLocation').value = getLocationValue(sample.currentLocation);
    document.getElementById('statusNotes').value = '';
    
    // إظهار النافذة
    document.getElementById('updateStatusModal').style.display = 'block';
}

/**
 * الحصول على قيمة الموقع
 */
function getLocationValue(locationText) {
    const locationMap = {
        'Collection Room': 'collection_room',
        'Reception': 'reception',
        'Hematology Lab': 'hematology_lab',
        'Chemistry Lab': 'chemistry_lab',
        'Microbiology Lab': 'microbiology_lab',
        'Storage': 'storage',
        'Disposal': 'disposal'
    };
    
    for (const [key, value] of Object.entries(locationMap)) {
        if (locationText.includes(key)) {
            return value;
        }
    }
    
    return '';
}

/**
 * إغلاق نافذة التحديث
 */
function closeUpdateModal() {
    document.getElementById('updateStatusModal').style.display = 'none';
    window.currentSampleId = null;
}

/**
 * حفظ تحديث الحالة
 */
function saveStatusUpdate() {
    if (!window.currentSampleId) return;
    
    const sample = sampleTrackingData.samples.find(s => s.id === window.currentSampleId);
    if (!sample) return;
    
    const newStatus = document.getElementById('sampleStatus').value;
    const newLocation = document.getElementById('sampleLocation').value;
    const notes = document.getElementById('statusNotes').value;
    const sendNotification = document.getElementById('sendNotification').checked;
    
    // تحديث العينة
    sample.status = newStatus;
    sample.currentLocation = getLocationText(newLocation);
    sample.timeInLab = calculateTimeInLab(sample);
    
    // إضافة إلى الجدول الزمني
    sample.timeline.push({
        time: new Date().toISOString(),
        action: `Status Changed to ${newStatus}`,
        by: 'Current User',
        location: sample.currentLocation
    });
    
    // تحديث واجهة المستخدم
    loadSamples();
    if (currentView === 'timeline') refreshTimeline();
    
    // إرسال إشعار إذا طلب
    if (sendNotification) {
        showNotification(`Status updated and notification sent`, 'success');
    } else {
        showNotification('Sample status updated successfully', 'success');
    }
    
    // إغلاق النافذة
    closeUpdateModal();
}

/**
 * الحصول على نص الموقع
 */
function getLocationText(locationValue) {
    const locationMap = {
        'collection_room': 'Collection Room 1',
        'reception': 'Reception',
        'hematology_lab': 'Hematology Lab',
        'chemistry_lab': 'Chemistry Lab',
        'microbiology_lab': 'Microbiology Lab',
        'storage': 'Storage Area',
        'disposal': 'Disposal Room'
    };
    
    return locationMap[locationValue] || locationValue;
}

/**
 * حساب الوقت في المختبر
 */
function calculateTimeInLab(sample) {
    if (!sample.receivedTime) return null;
    
    const received = new Date(sample.receivedTime);
    const now = new Date();
    const diffMs = now - received;
    
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
}

/**
 * تحديث عدة عينات
 */
function updateMultipleSamples() {
    if (selectedSamples.size === 0) {
        showNotification('Please select samples to update', 'warning');
        return;
    }
    
    const newStatus = prompt(`Update ${selectedSamples.size} selected samples to which status?\n\n(pending/collected/received/processing/completed/delayed)`);
    
    if (newStatus && ['pending', 'collected', 'received', 'processing', 'completed', 'delayed'].includes(newStatus)) {
        selectedSamples.forEach(sampleId => {
            const sample = sampleTrackingData.samples.find(s => s.id === sampleId);
            if (sample) {
                sample.status = newStatus;
                sample.timeline.push({
                    time: new Date().toISOString(),
                    action: `Bulk Update to ${newStatus}`,
                    by: 'Current User',
                    location: sample.currentLocation
                });
            }
        });
        
        // تحديث الواجهة
        loadSamples();
        updateStats();
        
        showNotification(`${selectedSamples.size} samples updated to ${newStatus}`, 'success');
        
        // مسح التحديد
        selectedSamples.clear();
        document.getElementById('selectAll').checked = false;
        document.querySelectorAll('.sample-checkbox').forEach(cb => cb.checked = false);
    }
}

/**
 * استلام العينات
 */
function receiveSamples() {
    const count = prompt('How many samples are you receiving?', '5');
    
    if (count) {
        showNotification(`Receiving ${count} samples...`, 'info');
        
        // محاكاة استلام العينات
        setTimeout(() => {
            showNotification(`${count} samples received and logged`, 'success');
            
            // تحديث الإحصائيات
            sampleTrackingData.stats.received += parseInt(count);
            sampleTrackingData.stats.collected -= parseInt(count);
            updateStats();
        }, 1500);
    }
}

/**
 * نقل العينات
 */
function transferSamples() {
    if (selectedSamples.size === 0) {
        showNotification('Please select samples to transfer', 'warning');
        return;
    }
    
    const toLocation = prompt(`Transfer ${selectedSamples.size} samples to which location?`);
    
    if (toLocation) {
        selectedSamples.forEach(sampleId => {
            const sample = sampleTrackingData.samples.find(s => s.id === sampleId);
            if (sample) {
                sample.currentLocation = toLocation;
                sample.timeline.push({
                    time: new Date().toISOString(),
                    action: `Transferred to ${toLocation}`,
                    by: 'Current User',
                    location: toLocation
                });
            }
        });
        
        // تحديث الواجهة
        loadSamples();
        
        showNotification(`${selectedSamples.size} samples transferred to ${toLocation}`, 'success');
        
        // مسح التحديد
        selectedSamples.clear();
        document.getElementById('selectAll').checked = false;
        document.querySelectorAll('.sample-checkbox').forEach(cb => cb.checked = false);
    }
}

/**
 * وضع علامة على العينات المتأخرة
 */
function flagDelayedSamples() {
    // البحث عن العينات التي تجاوزت الوقت المتوقع
    const now = new Date();
    const delayedSamples = sampleTrackingData.samples.filter(sample => {
        if (!sample.expectedCompletion || sample.status === 'completed') return false;
        
        const expected = new Date(sample.expectedCompletion);
        return now > expected;
    });
    
    if (delayedSamples.length === 0) {
        showNotification('No delayed samples found', 'info');
        return;
    }
    
    delayedSamples.forEach(sample => {
        if (sample.status !== 'delayed') {
            sample.status = 'delayed';
            sample.timeline.push({
                time: new Date().toISOString(),
                action: 'Flagged as Delayed',
                by: 'System',
                location: sample.currentLocation
            });
        }
    });
    
    // تحديث الواجهة
    loadSamples();
    updateStats();
    
    showNotification(`${delayedSamples.length} samples flagged as delayed`, 'warning');
}

/**
 * طباعة لصاقات العينات
 */
function printSampleLabels() {
    const samplesToPrint = selectedSamples.size > 0 ? 
        Array.from(selectedSamples) : 
        sampleTrackingData.samples.slice(0, 5).map(s => s.id);
    
    showNotification(`Printing ${samplesToPrint.length} sample labels...`, 'info');
    
    setTimeout(() => {
        window.open('../samples/labels.html', '_blank');
        showNotification('Labels sent to printer', 'success');
    }, 1000);
}

/**
 * طباعة لصاقة عينة واحدة
 */
function printSampleLabel(sampleId) {
    showNotification('Printing sample label...', 'info');
    
    setTimeout(() => {
        // في تطبيق حقيقي، هنا سيتم طباعة اللصاقة
        showNotification('Label printed successfully', 'success');
    }, 500);
}

/**
 * طباعة تقرير العينة
 */
function printSampleReport() {
    showNotification('Generating sample report...', 'info');
    
    setTimeout(() => {
        window.open('../reports/sample-report.html', '_blank');
        showNotification('Report generated successfully', 'success');
    }, 1000);
}

/**
 * تصدير بيانات التتبع
 */
function exportTrackingData() {
    showNotification('Preparing export file...', 'info');
    
    setTimeout(() => {
        const data = JSON.stringify(sampleTrackingData.samples, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `sample-tracking-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        showNotification('Tracking data exported successfully', 'success');
    }, 1000);
}

/**
 * إنشاء تقرير التتبع
 */
function generateTrackingReport() {
    showNotification('Generating tracking report...', 'info');
    
    setTimeout(() => {
        window.open('../reports/tracking-report.html', '_blank');
        showNotification('Report generated successfully', 'success');
    }, 1500);
}

/**
 * عرض عينات موقع معين
 */
function viewLocationSamples(locationName) {
    document.getElementById('searchStatus').value = '';
    document.getElementById('searchBarcode').value = '';
    document.getElementById('searchPatient').value = '';
    document.getElementById('searchOrder').value = '';
    
    filteredSamples = sampleTrackingData.samples.filter(sample => 
        sample.currentLocation.includes(locationName)
    );
    
    updateTableWithFilteredSamples();
    switchView('table');
    
    showNotification(`Showing samples at ${locationName}`, 'info');
}

/**
 * تمكين تتبع GPS
 */
function enableGPSTracking() {
    showNotification('Enabling GPS tracking for sample transport...', 'info');
    
    setTimeout(() => {
        showNotification('GPS tracking enabled. Tracking 3 vehicles in real-time.', 'success');
        
        // تحديث الخريطة
        const mapContainer = document.getElementById('sampleMap');
        mapContainer.innerHTML = `
            <div style="width: 100%; height: 100%; background: #2c3e50; border-radius: 10px; padding: 20px; color: white;">
                <h3 style="margin-bottom: 20px;">Live GPS Tracking</h3>
                <div style="display: flex; justify-content: space-around; margin-bottom: 30px;">
                    <div style="text-align: center;">
                        <i class="fas fa-truck fa-2x" style="color: #3498db;"></i>
                        <div style="margin-top: 10px;">Van 1: 2.5 km away</div>
                    </div>
                    <div style="text-align: center;">
                        <i class="fas fa-motorcycle fa-2x" style="color: #e74c3c;"></i>
                        <div style="margin-top: 10px;">Bike 1: 1.2 km away</div>
                    </div>
                    <div style="text-align: center;">
                        <i class="fas fa-ambulance fa-2x" style="color: #27ae60;"></i>
                        <div style="margin-top: 10px;">Ambulance: 5.8 km away</div>
                    </div>
                </div>
                <div style="text-align: center;">
                    <button class="btn btn-light" onclick="refreshGPS()">
                        <i class="fas fa-sync-alt"></i> Refresh Locations
                    </button>
                </div>
            </div>
        `;
    }, 1500);
}

/**
 * تحديث GPS
 */
function refreshGPS() {
    showNotification('Refreshing GPS locations...', 'info');
    setTimeout(() => {
        showNotification('GPS locations updated', 'success');
    }, 800);
}

/**
 * تنسيق الوقت
 */
function formatTime(dateTimeString) {
    if (!dateTimeString) return 'N/A';
    const date = new Date(dateTimeString);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

/**
 * إعداد مستمعي الأحداث
 */
function setupTrackingEventListeners() {
    // إغلاق النوافذ المنبثقة
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                if (modal.id === 'updateStatusModal') {
                    window.currentSampleId = null;
                }
            }
        });
    });
    
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
            if (this.closest('.modal').id === 'updateStatusModal') {
                window.currentSampleId = null;
            }
        });
    });
    
    // اختصارات لوحة المفاتيح
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'f':
                    e.preventDefault();
                    document.getElementById('searchBarcode').focus();
                    break;
                case 'b':
                    e.preventDefault();
                    scanBarcode();
                    break;
                case 'p':
                    e.preventDefault();
                    printSampleLabels();
                    break;
                case 'e':
                    e.preventDefault();
                    exportTrackingData();
                    break;
            }
        }
        
        // مسح للبحث
        if (e.key === 'Escape') {
            clearSearch();
        }
    });
    
    // البحث عند الضغط على Enter
    document.getElementById('searchBarcode').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchSamples();
    });
    
    document.getElementById('searchPatient').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchSamples();
    });
    
    document.getElementById('searchOrder').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchSamples();
    });
    
    document.getElementById('manualBarcode').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processBarcode();
    });
}

// جعل الدوال متاحة عالمياً
window.switchView = switchView;
window.refreshTimeline = refreshTimeline;
window.refreshMap = refreshMap;
window.searchSamples = searchSamples;
window.clearSearch = clearSearch;
window.filterByDepartment = filterByDepartment;
window.filterSamples = filterSamples;
window.toggleSelectAll = toggleSelectAll;
window.toggleSampleSelection = toggleSampleSelection;
window.scanBarcode = scanBarcode;
window.closeScanModal = closeScanModal;
window.startScanner = startScanner;
window.processBarcode = processBarcode;
window.viewSampleDetails = viewSampleDetails;
window.closeSampleDetails = closeSampleDetails;
window.updateSampleStatusModal = updateSampleStatusModal;
window.closeUpdateModal = closeUpdateModal;
window.saveStatusUpdate = saveStatusUpdate;
window.updateMultipleSamples = updateMultipleSamples;
window.receiveSamples = receiveSamples;
window.transferSamples = transferSamples;
window.flagDelayedSamples = flagDelayedSamples;
window.printSampleLabels = printSampleLabels;
window.printSampleLabel = printSampleLabel;
window.printSampleReport = printSampleReport;
window.exportTrackingData = exportTrackingData;
window.generateTrackingReport = generateTrackingReport;
window.viewLocationSamples = viewLocationSamples;
window.enableGPSTracking = enableGPSTracking;
window.refreshGPS = refreshGPS;