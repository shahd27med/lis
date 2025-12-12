/**
 * patients-list.js
 * عرض وإدارة قائمة جميع المرضى
 */

// بيانات تجريبية للمرضى
const patientsListData = {
    stats: {
        total: 856,
        active: 732,
        newToday: 12,
        inactive: 112
    },
    
    patients: [
        {
            id: "P-1001",
            patientId: "P-1001",
            name: "John Smith",
            initials: "JS",
            age: 45,
            gender: "Male",
            phone: "+1 (555) 123-4567",
            email: "john.smith@email.com",
            registrationDate: "2023-01-15",
            lastVisit: "2024-03-10",
            totalTests: 12,
            status: "active",
            category: "Regular",
            bloodType: "A+",
            insurance: "BlueCross PPO"
        },
        {
            id: "P-1002",
            patientId: "P-1002",
            name: "Sarah Johnson",
            initials: "SJ",
            age: 32,
            gender: "Female",
            phone: "+1 (555) 987-6543",
            email: "sarah.j@email.com",
            registrationDate: "2023-02-20",
            lastVisit: "2024-03-15",
            totalTests: 8,
            status: "active",
            category: "Regular",
            bloodType: "O+",
            insurance: "Aetna"
        },
        {
            id: "P-1003",
            patientId: "P-1003",
            name: "Robert Chen",
            initials: "RC",
            age: 58,
            gender: "Male",
            phone: "+1 (555) 456-7890",
            email: "r.chen@email.com",
            registrationDate: "2023-03-10",
            lastVisit: "2024-02-28",
            totalTests: 5,
            status: "active",
            category: "Senior",
            bloodType: "B+",
            insurance: "Medicare"
        },
        {
            id: "P-1004",
            patientId: "P-1004",
            name: "Emily Wilson",
            initials: "EW",
            age: 28,
            gender: "Female",
            phone: "+1 (555) 321-6547",
            email: "emily.w@email.com",
            registrationDate: "2023-04-05",
            lastVisit: "2024-03-09",
            totalTests: 3,
            status: "active",
            category: "Regular",
            bloodType: "AB+",
            insurance: "Cigna"
        },
        {
            id: "P-1005",
            patientId: "P-1005",
            name: "Michael Brown",
            initials: "MB",
            age: 65,
            gender: "Male",
            phone: "+1 (555) 789-0123",
            email: "m.brown@email.com",
            registrationDate: "2023-05-12",
            lastVisit: "2024-03-18",
            totalTests: 15,
            status: "active",
            category: "Senior",
            bloodType: "O-",
            insurance: "UnitedHealth"
        },
        {
            id: "P-1006",
            patientId: "P-1006",
            name: "Lisa Taylor",
            initials: "LT",
            age: 41,
            gender: "Female",
            phone: "+1 (555) 234-5678",
            email: "lisa.t@email.com",
            registrationDate: "2023-06-18",
            lastVisit: "2024-03-20",
            totalTests: 6,
            status: "active",
            category: "Regular",
            bloodType: "A-",
            insurance: "BlueShield"
        },
        {
            id: "P-1007",
            patientId: "P-1007",
            name: "David Miller",
            initials: "DM",
            age: 52,
            gender: "Male",
            phone: "+1 (555) 876-5432",
            email: "d.miller@email.com",
            registrationDate: "2023-07-22",
            lastVisit: "2024-02-15",
            totalTests: 9,
            status: "inactive",
            category: "Regular",
            bloodType: "B-",
            insurance: "Kaiser"
        },
        {
            id: "P-1008",
            patientId: "P-1008",
            name: "Anna Garcia",
            initials: "AG",
            age: 37,
            gender: "Female",
            phone: "+1 (555) 345-6789",
            email: "a.garcia@email.com",
            registrationDate: "2023-08-30",
            lastVisit: "2024-03-22",
            totalTests: 4,
            status: "active",
            category: "Regular",
            bloodType: "AB-",
            insurance: "Humana"
        },
        {
            id: "P-1009",
            patientId: "P-1009",
            name: "Thomas Lee",
            initials: "TL",
            age: 29,
            gender: "Male",
            phone: "+1 (555) 567-8901",
            email: "t.lee@email.com",
            registrationDate: new Date().toISOString().split('T')[0],
            lastVisit: new Date().toISOString().split('T')[0],
            totalTests: 1,
            status: "new",
            category: "New",
            bloodType: "A+",
            insurance: "Self-pay"
        },
        {
            id: "P-1010",
            patientId: "P-1010",
            name: "Jennifer Park",
            initials: "JP",
            age: 34,
            gender: "Female",
            phone: "+1 (555) 678-9012",
            email: "j.park@email.com",
            registrationDate: "2023-10-15",
            lastVisit: "2024-03-19",
            totalTests: 7,
            status: "active",
            category: "Regular",
            bloodType: "O+",
            insurance: "Aetna"
        }
    ]
};

// متغيرات عامة
let currentPatientPage = 1;
const patientPageSize = 10;
let filteredPatients = [];

/**
 * تهيئة صفحة قائمة المرضى
 */
function initializePatientsList() {
    // تحديث الإحصائيات
    updatePatientStats();
    
    // تحميل المرضى
    loadPatients();
    
    // إعداد مستمعي الأحداث
    setupPatientsEventListeners();
    
    // إظهار إشعار
    showNotification('Patients list loaded successfully', 'success');
}

/**
 * تحديث إحصائيات المرضى
 */
function updatePatientStats() {
    const stats = patientsListData.stats;
    
    document.getElementById('totalPatients').textContent = stats.total;
    document.getElementById('activePatients').textContent = stats.active;
    document.getElementById('newToday').textContent = stats.newToday;
    document.getElementById('inactivePatients').textContent = stats.inactive;
}

/**
 * تحميل المرضى
 */
function loadPatients() {
    filteredPatients = [...patientsListData.patients];
    renderPatientsTable();
    updatePatientPagination();
}

/**
 * عرض جدول المرضى
 */
function renderPatientsTable() {
    const tbody = document.getElementById('patientsTableBody');
    const emptyState = document.getElementById('emptyPatients');
    
    if (filteredPatients.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    tbody.innerHTML = '';
    
    // حساب المؤشرات للصفحة الحالية
    const startIndex = (currentPatientPage - 1) * patientPageSize;
    const endIndex = Math.min(startIndex + patientPageSize, filteredPatients.length);
    const pagePatients = filteredPatients.slice(startIndex, endIndex);
    
    pagePatients.forEach(patient => {
        const row = createPatientTableRow(patient);
        tbody.appendChild(row);
    });
    
    // تحديث العداد
    document.getElementById('showingPatientsCount').textContent = 
        `Showing ${filteredPatients.length} patients`;
    document.getElementById('patientPageStart').textContent = startIndex + 1;
    document.getElementById('patientPageEnd').textContent = endIndex;
    document.getElementById('patientTotalCount').textContent = filteredPatients.length;
}

/**
 * إنشاء صف جدول للمريض
 */
function createPatientTableRow(patient) {
    const row = document.createElement('tr');
    
    // تحديد حالة المريض
    let statusClass = '';
    let statusText = '';
    
    switch(patient.status) {
        case 'active':
            statusClass = 'status-active-patients';
            statusText = 'Active';
            break;
        case 'inactive':
            statusClass = 'status-inactive-patients';
            statusText = 'Inactive';
            break;
        case 'new':
            statusClass = 'status-new-patients';
            statusText = 'New';
            break;
    }
    
    // تحديد لون الصورة الرمزية
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b'];
    const colorIndex = parseInt(patient.id.split('-')[1]) % colors.length;
    const avatarColor = colors[colorIndex];
    
    row.innerHTML = `
        <td>
            <strong>${patient.patientId}</strong>
        </td>
        <td>
            <div style="display: flex; align-items: center; gap: 15px;">
                <div class="patient-avatar-list" style="background: linear-gradient(135deg, ${avatarColor} 0%, ${avatarColor}99 100%);">
                    ${patient.initials}
                </div>
                <div>
                    <strong>${patient.name}</strong><br>
                    <small style="color: #7f8c8d;">
                        ${patient.age} years, ${patient.gender} | ${patient.bloodType}
                    </small>
                </div>
            </div>
        </td>
        <td>
            ${patient.phone}<br>
            <small style="color: #7f8c8d;">${patient.email}</small>
        </td>
        <td>
            ${formatDate(patient.registrationDate)}<br>
            <small style="color: #7f8c8d;">${patient.category}</small>
        </td>
        <td>
            ${formatDate(patient.lastVisit)}<br>
            <small style="color: #7f8c8d;">${calculateDaysSince(patient.lastVisit)} days ago</small>
        </td>
        <td>
            <strong>${patient.totalTests}</strong> tests<br>
            <small style="color: #7f8c8d;">${patient.insurance}</small>
        </td>
        <td>
            <span class="patient-status-list ${statusClass}">
                <i class="fas fa-circle" style="font-size: 8px;"></i>
                ${statusText}
            </span>
        </td>
        <td>
            <button class="btn-icon" onclick="viewPatientProfile('${patient.id}')" title="View Profile">
                <i class="fas fa-eye"></i>
            </button>
            <button class="btn-icon" onclick="editPatient('${patient.id}')" title="Edit">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn-icon" onclick="createOrderForPatient('${patient.id}')" title="New Order">
                <i class="fas fa-file-medical"></i>
            </button>
        </td>
    `;
    
    return row;
}

/**
 * تحديث ترقيم المرضى
 */
function updatePatientPagination() {
    const totalPages = Math.ceil(filteredPatients.length / patientPageSize);
    const prevBtn = document.getElementById('prevPatientBtn');
    const nextBtn = document.getElementById('nextPatientBtn');
    
    prevBtn.disabled = currentPatientPage === 1;
    nextBtn.disabled = currentPatientPage === totalPages || totalPages === 0;
}

/**
 * الصفحة التالية للمرضى
 */
function nextPatientPage() {
    const totalPages = Math.ceil(filteredPatients.length / patientPageSize);
    if (currentPatientPage < totalPages) {
        currentPatientPage++;
        renderPatientsTable();
        updatePatientPagination();
    }
}

/**
 * الصفحة السابقة للمرضى
 */
function previousPatientPage() {
    if (currentPatientPage > 1) {
        currentPatientPage--;
        renderPatientsTable();
        updatePatientPagination();
    }
}

/**
 * البحث عن المرضى
 */
function searchPatients() {
    const name = document.getElementById('searchPatientName').value.toLowerCase();
    const phone = document.getElementById('searchPatientPhone').value.toLowerCase();
    const status = document.getElementById('searchPatientStatus').value;
    const dateRange = document.getElementById('searchPatientDate').value;
    
    filteredPatients = patientsListData.patients.filter(patient => {
        // فلترة حسب الاسم أو المعرف
        if (name && !patient.name.toLowerCase().includes(name) && 
            !patient.patientId.toLowerCase().includes(name)) {
            return false;
        }
        
        // فلترة حسب الهاتف
        if (phone && !patient.phone.toLowerCase().includes(phone)) {
            return false;
        }
        
        // فلترة حسب الحالة
        if (status !== 'all' && patient.status !== status) {
            return false;
        }
        
        // فلترة حسب النطاق الزمني
        if (dateRange !== 'all') {
            const regDate = new Date(patient.registrationDate);
            const today = new Date();
            
            switch(dateRange) {
                case 'today':
                    if (!isSameDay(regDate, today)) return false;
                    break;
                case 'week':
                    const weekAgo = new Date(today);
                    weekAgo.setDate(today.getDate() - 7);
                    if (regDate < weekAgo) return false;
                    break;
                case 'month':
                    const monthAgo = new Date(today);
                    monthAgo.setMonth(today.getMonth() - 1);
                    if (regDate < monthAgo) return false;
                    break;
                case 'year':
                    const yearAgo = new Date(today);
                    yearAgo.setFullYear(today.getFullYear() - 1);
                    if (regDate < yearAgo) return false;
                    break;
            }
        }
        
        return true;
    });
    
    currentPatientPage = 1;
    renderPatientsTable();
    updatePatientPagination();
    
    showNotification(`Found ${filteredPatients.length} patients`, 'success');
}

/**
 * مسح البحث
 */
function clearPatientSearch() {
    document.getElementById('searchPatientName').value = '';
    document.getElementById('searchPatientPhone').value = '';
    document.getElementById('searchPatientStatus').value = 'all';
    document.getElementById('searchPatientDate').value = 'all';
    
    filteredPatients = [...patientsListData.patients];
    currentPatientPage = 1;
    renderPatientsTable();
    updatePatientPagination();
    
    showNotification('Search cleared', 'info');
}

/**
 * فلترة حسب الحالة
 */
function filterByStatus(status) {
    document.getElementById('searchPatientStatus').value = status;
    searchPatients();
}

/**
 * ترتيب المرضى
 */
function sortPatients() {
    const sortBy = document.querySelector('select[onchange="sortPatients()"]').value;
    
    switch(sortBy) {
        case 'name_asc':
            filteredPatients.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name_desc':
            filteredPatients.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'newest':
            filteredPatients.sort((a, b) => new Date(b.registrationDate) - new Date(a.registrationDate));
            break;
        case 'oldest':
            filteredPatients.sort((a, b) => new Date(a.registrationDate) - new Date(b.registrationDate));
            break;
        case 'last_visit':
            filteredPatients.sort((a, b) => new Date(b.lastVisit) - new Date(a.lastVisit));
            break;
    }
    
    currentPatientPage = 1;
    renderPatientsTable();
    updatePatientPagination();
}

/**
 * تسجيل مريض جديد
 */
function registerNewPatient() {
    showNotification('Redirecting to patient registration...', 'info');
    
    setTimeout(() => {
        window.location.href = '../patients/register.html';
    }, 500);
}

/**
 * تسجيل سريع
 */
function quickRegister() {
    const name = prompt('Enter patient name:');
    if (name) {
        showNotification(`Registering ${name}...`, 'info');
        
        setTimeout(() => {
            // محاكاة التسجيل
            showNotification(`${name} registered successfully`, 'success');
            // إعادة تحميل القائمة
            loadPatients();
        }, 1000);
    }
}

/**
 * تصدير المرضى
 */
function exportPatients() {
    showNotification('Exporting patients data...', 'info');
    
    setTimeout(() => {
        const fileName = `patients-${new Date().toISOString().split('T')[0]}.csv`;
        const link = document.createElement('a');
        link.href = '#';
        link.download = fileName;
        link.click();
        
        showNotification(`Exported to ${fileName}`, 'success');
    }, 1000);
}

/**
 * عرض ملف المريض
 */
function viewPatientProfile(patientId) {
    showNotification('Opening patient profile...', 'info');
    
    setTimeout(() => {
        window.location.href = `../patients/profile.html?patientId=${patientId}`;
    }, 500);
}

/**
 * تعديل المريض
 */
function editPatient(patientId) {
    showNotification(`Editing patient ${patientId}...`, 'info');
    
    setTimeout(() => {
        // في تطبيق حقيقي، هنا ستفتح نافذة التعديل
        const newName = prompt('Enter new name:');
        if (newName) {
            showNotification('Patient updated successfully', 'success');
        }
    }, 500);
}

/**
 * إنشاء طلب للمريض
 */
function createOrderForPatient(patientId) {
    showNotification('Creating new order...', 'info');
    
    setTimeout(() => {
        window.location.href = `../orders/create.html?patientId=${patientId}`;
    }, 500);
}

/**
 * إرسال رسائل جماعية
 */
function sendBulkMessages() {
    const message = prompt('Enter message to send to all active patients:');
    if (message) {
        showNotification('Sending bulk messages...', 'info');
        
        setTimeout(() => {
            showNotification('Messages sent successfully', 'success');
        }, 1500);
    }
}

/**
 * إنشاء تقرير المرضى
 */
function generatePatientReport() {
    showNotification('Generating patient report...', 'info');
    
    setTimeout(() => {
        window.open('../reports/patient-report.html', '_blank');
        showNotification('Report generated successfully', 'success');
    }, 1000);
}

/**
 * استيراد المرضى
 */
function importPatients() {
    showNotification('Opening import dialog...', 'info');
    
    setTimeout(() => {
        // محاكاة الاستيراد
        alert('Import functionality would open here in a real application');
    }, 500);
}

/**
 * دمج التكرارات
 */
function mergeDuplicates() {
    showNotification('Searching for duplicate patients...', 'info');
    
    setTimeout(() => {
        showNotification('3 duplicate records found and merged', 'success');
    }, 1500);
}

/**
 * عرض نشاط المريض
 */
function viewPatientActivity() {
    showNotification('Loading patient activity log...', 'info');
    
    setTimeout(() => {
        window.open('../reports/patient-activity.html', '_blank');
        showNotification('Activity log opened', 'success');
    }, 800);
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
 * حساب الأيام منذ تاريخ
 */
function calculateDaysSince(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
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
 * إعداد مستمعي الأحداث
 */
function setupPatientsEventListeners() {
    // البحث عند الضغط على Enter
    document.getElementById('searchPatientName').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchPatients();
    });
    
    document.getElementById('searchPatientPhone').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchPatients();
    });
    
    // اختصارات لوحة المفاتيح
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'f':
                    e.preventDefault();
                    document.getElementById('searchPatientName').focus();
                    break;
                case 'n':
                    e.preventDefault();
                    registerNewPatient();
                    break;
                case 'e':
                    e.preventDefault();
                    exportPatients();
                    break;
            }
        }
        
        // التنقل بين الصفحات
        if (e.key === 'ArrowRight') nextPatientPage();
        if (e.key === 'ArrowLeft') previousPatientPage();
    });
}

// جعل الدوال متاحة عالمياً
window.searchPatients = searchPatients;
window.clearPatientSearch = clearPatientSearch;
window.filterByStatus = filterByStatus;
window.sortPatients = sortPatients;
window.nextPatientPage = nextPatientPage;
window.previousPatientPage = previousPatientPage;
window.registerNewPatient = registerNewPatient;
window.quickRegister = quickRegister;
window.exportPatients = exportPatients;
window.viewPatientProfile = viewPatientProfile;
window.editPatient = editPatient;
window.createOrderForPatient = createOrderForPatient;
window.sendBulkMessages = sendBulkMessages;
window.generatePatientReport = generatePatientReport;
window.importPatients = importPatients;
window.mergeDuplicates = mergeDuplicates;
window.viewPatientActivity = viewPatientActivity;