// Orders JavaScript Module

// ===== ORDER CREATION =====
let currentOrderStep = 1;
let selectedPatient = null;
let selectedTests = [];
let selectedPriority = 'normal';
let orderData = {};

function initializeOrderCreation() {
    console.log('Order Creation initialized');
    
    // Load sample data
    loadSampleData();
    
    // Initialize patient search
    initializeOrderPatientSearch();
    
    // Initialize test selection
    initializeTestSelection();
    
    // Initialize priority selection
    initializePrioritySelection();
    
    // Update step display
    updateOrderStepDisplay();
    
    // Load URL parameters (e.g., patient ID from patient registration)
    loadUrlParameters();
}

function loadUrlParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const patientId = urlParams.get('patient');
    
    if (patientId) {
        // In real app, fetch patient data by ID
        // For demo, we'll use sample data
        const patient = window.samplePatients.find(p => p.id === patientId);
        if (patient) {
            selectPatientForOrder(patient);
        }
    }
}

// ===== STEP NAVIGATION =====
function updateOrderStepDisplay() {
    // Update progress steps
    document.querySelectorAll('.progress-step').forEach(step => {
        const stepNumber = parseInt(step.dataset.step);
        step.classList.remove('active', 'completed');
        
        if (stepNumber < currentOrderStep) {
            step.classList.add('completed');
        } else if (stepNumber === currentOrderStep) {
            step.classList.add('active');
        }
    });
    
    // Show/hide order sections
    document.querySelectorAll('.order-sections').forEach(section => {
        section.classList.remove('active');
    });
    
    const currentSection = document.getElementById(`step${currentOrderStep}`);
    if (currentSection) {
        currentSection.classList.add('active');
    }
    
    // Update navigation buttons
    updateNavigationButtons();
}

function nextOrderStep() {
    // Validate current step
    if (!validateCurrentOrderStep()) {
        return;
    }
    
    if (currentOrderStep < 4) {
        currentOrderStep++;
        updateOrderStepDisplay();
        
        // Update summary if moving to step 4
        if (currentOrderStep === 4) {
            updateOrderSummary();
            calculateCost();
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function prevOrderStep() {
    if (currentOrderStep > 1) {
        currentOrderStep--;
        updateOrderStepDisplay();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateNavigationButtons() {
    // Enable/disable continue buttons based on selections
    const continueToTestsBtn = document.getElementById('continueToTestsBtn');
    const continueToDetailsBtn = document.getElementById('continueToDetailsBtn');
    
    if (continueToTestsBtn) {
        continueToTestsBtn.disabled = !selectedPatient;
    }
    
    if (continueToDetailsBtn) {
        continueToDetailsBtn.disabled = selectedTests.length === 0;
    }
}

function validateCurrentOrderStep() {
    switch(currentOrderStep) {
        case 1:
            if (!selectedPatient) {
                showToast('Please select a patient', 'warning');
                return false;
            }
            return true;
            
        case 2:
            if (selectedTests.length === 0) {
                showToast('Please select at least one test', 'warning');
                return false;
            }
            return true;
            
        case 3:
            // All fields optional except priority (default is normal)
            return true;
            
        case 4:
            return true;
    }
    return true;
}

// ===== PATIENT SELECTION =====
function initializeOrderPatientSearch() {
    const searchInput = document.getElementById('patientSearchOrder');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(searchPatientsForOrder, 300));
    }
}

function loadSampleData() {
    // Load sample patients (reusing from patients.js)
    window.samplePatients = window.samplePatients || [
        {
            id: 'P-1001',
            name: 'John Smith',
            dob: '1979-03-15',
            gender: 'Male',
            phone: '+1 (555) 123-4567',
            lastVisit: '2024-03-10',
            bloodType: 'A+',
            email: 'john.smith@email.com'
        },
        {
            id: 'P-1002',
            name: 'Maria Garcia',
            dob: '1992-07-22',
            gender: 'Female',
            phone: '+1 (555) 234-5678',
            lastVisit: '2024-03-12',
            bloodType: 'O+',
            email: 'maria.garcia@email.com'
        },
        {
            id: 'P-1003',
            name: 'Robert Kim',
            dob: '1966-11-30',
            gender: 'Male',
            phone: '+1 (555) 345-6789',
            lastVisit: '2024-03-08',
            bloodType: 'B+',
            email: 'robert.kim@email.com'
        }
    ];
    
    // Load sample tests
    window.sampleTests = {
        categories: ['Hematology', 'Chemistry', 'Microbiology', 'Hormones', 'Immunology', 'Urinalysis', 'Coagulation'],
        
        tests: [
            {
                id: 'TEST-001',
                name: 'Complete Blood Count (CBC)',
                code: 'CBC',
                category: 'Hematology',
                price: 45.00,
                duration: '2-4 hours',
                description: 'Measures different components of blood'
            },
            {
                id: 'TEST-002',
                name: 'Lipid Profile',
                code: 'LIPID',
                category: 'Chemistry',
                price: 65.00,
                duration: '4-6 hours',
                description: 'Cholesterol and triglyceride levels'
            },
            {
                id: 'TEST-003',
                name: 'Liver Function Tests',
                code: 'LFT',
                category: 'Chemistry',
                price: 85.00,
                duration: '6-8 hours',
                description: 'Assessment of liver health'
            },
            {
                id: 'TEST-004',
                name: 'Renal Function Tests',
                code: 'RFT',
                category: 'Chemistry',
                price: 75.00,
                duration: '4-6 hours',
                description: 'Kidney function assessment'
            },
            {
                id: 'TEST-005',
                name: 'Thyroid Profile',
                code: 'THYROID',
                category: 'Hormones',
                price: 120.00,
                duration: '24 hours',
                description: 'Thyroid hormone levels'
            },
            {
                id: 'TEST-006',
                name: 'Urinalysis',
                code: 'UA',
                category: 'Urinalysis',
                price: 35.00,
                duration: '1-2 hours',
                description: 'Complete urine examination'
            },
            {
                id: 'TEST-007',
                name: 'Glucose (Fasting)',
                code: 'GLUCOSE',
                category: 'Chemistry',
                price: 25.00,
                duration: '2 hours',
                description: 'Blood sugar level'
            },
            {
                id: 'TEST-008',
                name: 'Hemoglobin A1c',
                code: 'HBA1C',
                category: 'Hematology',
                price: 55.00,
                duration: '24 hours',
                description: '3-month average blood sugar'
            },
            {
                id: 'TEST-009',
                name: 'Prothrombin Time (PT)',
                code: 'PT',
                category: 'Coagulation',
                price: 40.00,
                duration: '2-4 hours',
                description: 'Blood clotting test'
            },
            {
                id: 'TEST-010',
                name: 'Culture & Sensitivity',
                code: 'C&S',
                category: 'Microbiology',
                price: 95.00,
                duration: '48-72 hours',
                description: 'Bacterial culture with antibiotic sensitivity'
            }
        ]
    };
}

function searchPatientsForOrder() {
    const searchTerm = document.getElementById('patientSearchOrder').value.toLowerCase();
    const resultsContainer = document.getElementById('patientSearchResults');
    
    if (!searchTerm.trim()) {
        resultsContainer.innerHTML = `
            <div style="text-align: center; padding: 20px; color: #7f8c8d;">
                <i class="fas fa-search fa-lg"></i>
                <p style="margin-top: 10px;">Enter search terms to find patients</p>
            </div>
        `;
        return;
    }
    
    const filteredPatients = window.samplePatients.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm) ||
        patient.id.toLowerCase().includes(searchTerm) ||
        patient.phone.includes(searchTerm)
    );
    
    if (filteredPatients.length === 0) {
        resultsContainer.innerHTML = `
            <div style="text-align: center; padding: 30px; color: #7f8c8d;">
                <i class="fas fa-user-slash fa-2x"></i>
                <p style="margin-top: 15px;">No patients found</p>
                <button class="btn btn-primary" style="margin-top: 15px;" onclick="window.location.href='../patients/register.html'">
                    <i class="fas fa-user-plus"></i> Register New Patient
                </button>
            </div>
        `;
        return;
    }
    
    let resultsHTML = '';
    filteredPatients.forEach(patient => {
        const dob = new Date(patient.dob);
        const age = calculateAgeFromDOB(dob);
        const lastVisit = new Date(patient.lastVisit).toLocaleDateString();
        
        resultsHTML += `
            <div class="search-result-item" style="padding: 15px; border-bottom: 1px solid #eee; cursor: pointer;" onclick="selectPatientForOrder(${JSON.stringify(patient).replace(/"/g, '&quot;')})">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${patient.name}</strong> <span style="color: #3498db;">(${patient.id})</span>
                        <div style="color: #7f8c8d; font-size: 0.9rem; margin-top: 5px;">
                            ${patient.gender}, ${age} years | ${patient.phone}
                        </div>
                    </div>
                    <i class="fas fa-chevron-right" style="color: #7f8c8d;"></i>
                </div>
            </div>
        `;
    });
    
    resultsContainer.innerHTML = resultsHTML;
}

function filterPatients(filterType) {
    const searchInput = document.getElementById('patientSearchOrder');
    
    switch(filterType) {
        case 'today':
            searchInput.value = '';
            showToast('Showing today\'s patients', 'info');
            // In real app, fetch today's patients
            break;
        case 'frequent':
            searchInput.value = '';
            showToast('Showing frequent visitors', 'info');
            // In real app, fetch frequent patients
            break;
        case 'recent':
            searchInput.value = '';
            showToast('Showing recent patients', 'info');
            // In real app, fetch recent patients
            break;
    }
}

function selectPatientForOrder(patient) {
    selectedPatient = patient;
    
    // Update display
    document.getElementById('patientAvatar').textContent = getInitials(patient.name);
    document.getElementById('patientDisplayName').textContent = patient.name;
    document.getElementById('patientDisplayId').textContent = patient.id;
    
    // Calculate age
    const dob = new Date(patient.dob);
    const age = calculateAgeFromDOB(dob);
    document.getElementById('patientAgeGender').textContent = `${age} / ${patient.gender}`;
    
    document.getElementById('patientPhone').textContent = patient.phone;
    document.getElementById('patientLastVisit').textContent = new Date(patient.lastVisit).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    
    document.getElementById('patientBloodType').textContent = patient.bloodType || 'Not specified';
    
    // Show selected patient section
    document.getElementById('selectedPatientSection').style.display = 'block';
    
    // Clear search results
    document.getElementById('patientSearchResults').innerHTML = '';
    document.getElementById('patientSearchOrder').value = '';
    
    // Enable continue button
    updateNavigationButtons();
    
    showToast(`Patient ${patient.name} selected`, 'success');
}

function changePatient() {
    selectedPatient = null;
    document.getElementById('selectedPatientSection').style.display = 'none';
    document.getElementById('patientSearchOrder').value = '';
    document.getElementById('patientSearchOrder').focus();
    updateNavigationButtons();
}

// ===== TEST SELECTION =====
function initializeTestSelection() {
    // Populate categories
    const categoriesContainer = document.getElementById('testCategories');
    if (categoriesContainer) {
        let categoriesHTML = '';
        
        // Add "All" category
        categoriesHTML += `
            <button class="category-btn active" data-category="all" onclick="filterTests('all')">
                <i class="fas fa-layer-group"></i> All Tests
            </button>
        `;
        
        // Add other categories
        window.sampleTests.categories.forEach(category => {
            categoriesHTML += `
                <button class="category-btn" data-category="${category.toLowerCase()}" onclick="filterTests('${category.toLowerCase()}')">
                    <i class="fas fa-filter"></i> ${category}
                </button>
            `;
        });
        
        categoriesContainer.innerHTML = categoriesHTML;
    }
    
    // Populate tests grid
    populateTestsGrid('all');
    
    // Initialize selected tests
    updateSelectedTests();
}

function populateTestsGrid(category) {
    const testsGrid = document.getElementById('testsGrid');
    if (!testsGrid) return;
    
    let testsHTML = '';
    
    const filteredTests = category === 'all' 
        ? window.sampleTests.tests
        : window.sampleTests.tests.filter(test => test.category.toLowerCase() === category);
    
    filteredTests.forEach(test => {
        const isSelected = selectedTests.some(t => t.id === test.id);
        
        testsHTML += `
            <div class="test-item ${isSelected ? 'selected' : ''}" onclick="toggleTestSelection('${test.id}')">
                <div class="test-checkbox">
                    <input type="checkbox" id="test_${test.id}" ${isSelected ? 'checked' : ''}>
                    <div>
                        <div class="test-name">${test.name}</div>
                        <div class="test-code">${test.code}</div>
                    </div>
                </div>
                <div class="test-description" style="font-size: 0.9rem; color: #7f8c8d; margin-bottom: 10px;">
                    ${test.description}
                </div>
                <div class="test-details">
                    <div class="test-price">$${test.price.toFixed(2)}</div>
                    <div class="test-duration">
                        <i class="far fa-clock"></i> ${test.duration}
                    </div>
                </div>
            </div>
        `;
    });
    
    testsGrid.innerHTML = testsHTML;
}

function filterTests(category) {
    // Update active category button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`[data-category="${category}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Populate tests grid with filtered tests
    populateTestsGrid(category);
}

function toggleTestSelection(testId) {
    const test = window.sampleTests.tests.find(t => t.id === testId);
    if (!test) return;
    
    const index = selectedTests.findIndex(t => t.id === testId);
    
    if (index === -1) {
        // Add test
        selectedTests.push({
            ...test,
            selected: true
        });
        showToast(`${test.name} added`, 'success');
    } else {
        // Remove test
        selectedTests.splice(index, 1);
        showToast(`${test.name} removed`, 'info');
    }
    
    // Update UI
    const testElement = document.querySelector(`#test_${testId}`).closest('.test-item');
    if (testElement) {
        testElement.classList.toggle('selected');
    }
    
    // Update selected tests list
    updateSelectedTests();
    
    // Update navigation buttons
    updateNavigationButtons();
}

function updateSelectedTests() {
    const selectedTestsCount = document.getElementById('selectedTestsCount');
    const selectedTestsList = document.getElementById('selectedTestsList');
    
    // Update count
    if (selectedTestsCount) {
        selectedTestsCount.textContent = selectedTests.length;
    }
    
    // Update list
    if (selectedTestsList) {
        if (selectedTests.length === 0) {
            selectedTestsList.innerHTML = `
                <div class="empty-state">
                    <p style="text-align: center; color: #7f8c8d; padding: 30px;">
                        <i class="fas fa-flask fa-2x" style="margin-bottom: 15px; display: block; color: #bdc3c7;"></i>
                        No tests selected yet. Choose tests from the list above.
                    </p>
                </div>
            `;
        } else {
            let listHTML = '';
            let totalAmount = 0;
            
            selectedTests.forEach(test => {
                totalAmount += test.price;
                
                listHTML += `
                    <div class="selected-test-item">
                        <div>
                            <strong>${test.name}</strong>
                            <div style="font-size: 0.9rem; color: #7f8c8d;">
                                ${test.code} | ${test.category}
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <div style="font-weight: 600; color: #27ae60;">
                                $${test.price.toFixed(2)}
                            </div>
                            <div class="test-remove" onclick="removeTest('${test.id}')">
                                <i class="fas fa-times"></i>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            // Add total
            listHTML += `
                <div class="selected-test-item" style="background: #e9ecef; font-weight: 600;">
                    <div>Total</div>
                    <div style="color: #27ae60; font-size: 1.1rem;">
                        $${totalAmount.toFixed(2)}
                    </div>
                </div>
            `;
            
            selectedTestsList.innerHTML = listHTML;
        }
    }
}

function removeTest(testId) {
    const index = selectedTests.findIndex(t => t.id === testId);
    if (index !== -1) {
        const test = selectedTests[index];
        selectedTests.splice(index, 1);
        
        // Update test checkbox
        const checkbox = document.getElementById(`test_${testId}`);
        if (checkbox) {
            checkbox.checked = false;
            checkbox.closest('.test-item').classList.remove('selected');
        }
        
        // Update selected tests list
        updateSelectedTests();
        
        // Update navigation buttons
        updateNavigationButtons();
        
        showToast(`${test.name} removed`, 'info');
    }
}

// ===== PRIORITY SELECTION =====
function initializePrioritySelection() {
    // Set default priority
    selectPriority('normal');
}

function selectPriority(priority) {
    selectedPriority = priority;
    
    // Update UI
    document.querySelectorAll('.priority-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    const selectedOption = document.querySelector(`[data-priority="${priority}"]`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
}

// ===== ORDER SUMMARY =====
function updateOrderSummary() {
    if (!selectedPatient) return;
    
    // Update patient info
    document.getElementById('summaryPatientName').textContent = selectedPatient.name;
    document.getElementById('summaryPatientId').textContent = selectedPatient.id;
    
    // Update priority info
    const priorityText = {
        'normal': 'Normal',
        'urgent': 'Urgent',
        'stat': 'STAT'
    }[selectedPriority] || 'Normal';
    
    const turnaroundText = {
        'normal': 'Results in 24 hours',
        'urgent': 'Results in 4-6 hours',
        'stat': 'Results in 1-2 hours'
    }[selectedPriority] || 'Results in 24 hours';
    
    document.getElementById('summaryPriority').textContent = priorityText;
    document.getElementById('summaryTurnaround').textContent = turnaroundText;
    
    // Update physician
    const physicianSelect = document.getElementById('orderingPhysician');
    const selectedPhysician = physicianSelect.options[physicianSelect.selectedIndex].text;
    document.getElementById('summaryPhysician').textContent = selectedPhysician;
    
    // Update test count
    document.getElementById('summaryTestCount').textContent = selectedTests.length;
    
    // Update sample type
    const sampleTypeSelect = document.getElementById('sampleType');
    const selectedSampleType = sampleTypeSelect.options[sampleTypeSelect.selectedIndex].text;
    document.getElementById('summarySampleType').textContent = `${selectedSampleType} Sample`;
}

function calculateCost() {
    const costItemsContainer = document.getElementById('costItems');
    let totalAmount = 0;
    
    // Calculate base cost
    selectedTests.forEach(test => {
        totalAmount += test.price;
    });
    
    // Apply priority surcharge
    let prioritySurcharge = 0;
    let priorityText = '';
    
    switch(selectedPriority) {
        case 'urgent':
            prioritySurcharge = totalAmount * 0.20;
            priorityText = 'Urgent Priority Surcharge (20%)';
            break;
        case 'stat':
            prioritySurcharge = totalAmount * 0.50;
            priorityText = 'STAT Priority Surcharge (50%)';
            break;
    }
    
    totalAmount += prioritySurcharge;
    
    // Build cost items HTML
    let costHTML = '';
    
    // Base tests cost
    selectedTests.forEach(test => {
        costHTML += `
            <div class="cost-item">
                <span>${test.name}</span>
                <span class="cost-amount">$${test.price.toFixed(2)}</span>
            </div>
        `;
    });
    
    // Priority surcharge
    if (prioritySurcharge > 0) {
        costHTML += `
            <div class="cost-item">
                <span>${priorityText}</span>
                <span class="cost-amount" style="color: #f39c12;">+$${prioritySurcharge.toFixed(2)}</span>
            </div>
        `;
    }
    
    costItemsContainer.innerHTML = costHTML;
    
    // Update totals
    document.getElementById('totalAmount').textContent = `$${totalAmount.toFixed(2)}`;
    document.getElementById('finalAmount').textContent = `$${totalAmount.toFixed(2)}`;
    
    // Store for discount calculation
    window.orderBaseTotal = totalAmount;
    window.orderFinalTotal = totalAmount;
}

function applyDiscount() {
    const discountType = document.getElementById('discountType').value;
    const discountValue = parseFloat(document.getElementById('discountValue').value);
    
    if (!discountType || isNaN(discountValue) || discountValue <= 0) {
        showToast('Please enter valid discount values', 'warning');
        return;
    }
    
    let discountAmount = 0;
    let discountText = '';
    
    switch(discountType) {
        case 'percentage':
            if (discountValue > 100) {
                showToast('Percentage cannot exceed 100%', 'error');
                return;
            }
            discountAmount = window.orderBaseTotal * (discountValue / 100);
            discountText = `${discountValue}% Discount`;
            break;
            
        case 'fixed':
            if (discountValue > window.orderBaseTotal) {
                showToast('Discount cannot exceed total amount', 'error');
                return;
            }
            discountAmount = discountValue;
            discountText = `$${discountValue.toFixed(2)} Discount`;
            break;
            
        case 'insurance':
            discountAmount = window.orderBaseTotal * 0.30; // 30% insurance discount
            discountText = 'Insurance Discount (30%)';
            break;
            
        case 'senior':
            discountAmount = window.orderBaseTotal * 0.15; // 15% senior discount
            discountText = 'Senior Citizen Discount (15%)';
            break;
            
        case 'staff':
            discountAmount = window.orderBaseTotal * 0.20; // 20% staff discount
            discountText = 'Staff Discount (20%)';
            break;
    }
    
    window.orderFinalTotal = window.orderBaseTotal - discountAmount;
    
    // Update display
    const discountDisplay = document.getElementById('discountDisplay');
    discountDisplay.innerHTML = `
        <div style="background: rgba(39, 174, 96, 0.1); padding: 10px 15px; border-radius: 6px; border-left: 4px solid #27ae60;">
            <div style="display: flex; justify-content: space-between;">
                <span style="font-weight: 600;">${discountText}</span>
                <span style="color: #27ae60; font-weight: 600;">-$${discountAmount.toFixed(2)}</span>
            </div>
        </div>
    `;
    
    // Update final amount
    document.getElementById('finalAmount').textContent = `$${window.orderFinalTotal.toFixed(2)}`;
    
    showToast('Discount applied successfully', 'success');
}

// ===== ORDER SUBMISSION =====
function saveOrderDraft() {
    const orderDraft = {
        patient: selectedPatient,
        tests: selectedTests,
        priority: selectedPriority,
        physician: document.getElementById('orderingPhysician').value,
        sampleType: document.getElementById('sampleType').value,
        collectionTime: document.getElementById('collectionTime').value,
        clinicalNotes: document.getElementById('clinicalNotes').value,
        specialInstructions: document.getElementById('specialInstructions').value,
        totalAmount: window.orderFinalTotal,
        savedAt: new Date().toISOString()
    };
    
    // Save to localStorage (in real app, send to backend)
    localStorage.setItem('orderDraft', JSON.stringify(orderDraft));
    
    showToast('Order saved as draft successfully', 'success');
}

function printOrderForm() {
    showToast('Order form sent to printer', 'info');
    
    // In real app, generate printable order form
    setTimeout(() => {
        showToast('Order form printed successfully', 'success');
    }, 1000);
}

function submitOrder() {
    // Validate final step
    if (!selectedPatient || selectedTests.length === 0) {
        showToast('Please complete all required information', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.submit-order-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate order ID
        const orderId = generateOrderId();
        const accessionNumber = generateAccessionNumber();
        
        // Show success modal
        showOrderSuccessModal(orderId, accessionNumber);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // In real app, send order data to server
        const orderData = collectOrderData(orderId, accessionNumber);
        console.log('Order data to submit:', orderData);
        
    }, 2000);
}

function collectOrderData(orderId, accessionNumber) {
    return {
        orderId: orderId,
        accessionNumber: accessionNumber,
        patient: selectedPatient,
        tests: selectedTests,
        priority: selectedPriority,
        physician: document.getElementById('orderingPhysician').value,
        sampleType: document.getElementById('sampleType').value,
        collectionTime: document.getElementById('collectionTime').value || new Date().toISOString(),
        clinicalNotes: document.getElementById('clinicalNotes').value,
        specialInstructions: document.getElementById('specialInstructions').value,
        reportDelivery: document.getElementById('reportDelivery').value,
        totalAmount: window.orderFinalTotal,
        createdBy: 'Sarah Johnson',
        createdAt: new Date().toISOString(),
        status: 'pending'
    };
}

function generateOrderId() {
    const prefix = 'ORD';
    const year = new Date().getFullYear();
    const sequence = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}-${year}-${sequence}`;
}

function generateAccessionNumber() {
    const prefix = 'ACC';
    const year = new Date().getFullYear();
    const sequence = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}-${year}-${sequence}`;
}

// ===== SUCCESS MODAL FUNCTIONS =====
function showOrderSuccessModal(orderId, accessionNumber) {
    // Update modal with generated IDs
    document.getElementById('generatedOrderId').textContent = orderId;
    document.getElementById('accessionNumber').textContent = accessionNumber;
    
    // Show modal
    const modal = document.getElementById('orderSuccessModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeOrderSuccessModal() {
    const modal = document.getElementById('orderSuccessModal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 300);
}

function printOrderLabels() {
    showToast('Sample labels sent to printer', 'info');
    
    // In real app, generate printable labels
    setTimeout(() => {
        showToast('Sample labels printed successfully', 'success');
    }, 1500);
}

function createAnotherOrder() {
    // Reset form
    selectedPatient = null;
    selectedTests = [];
    selectedPriority = 'normal';
    currentOrderStep = 1;
    
    // Update UI
    document.getElementById('selectedPatientSection').style.display = 'none';
    document.getElementById('patientSearchOrder').value = '';
    document.getElementById('patientSearchResults').innerHTML = '';
    
    // Reset test selection
    populateTestsGrid('all');
    updateSelectedTests();
    
    // Reset priority
    selectPriority('normal');
    
    // Reset form fields
    document.getElementById('orderingPhysician').selectedIndex = 0;
    document.getElementById('sampleType').selectedIndex = 0;
    document.getElementById('collectionTime').value = '';
    document.getElementById('clinicalNotes').value = '';
    document.getElementById('specialInstructions').value = '';
    
    // Reset cost
    document.getElementById('discountDisplay').innerHTML = '';
    document.getElementById('discountType').selectedIndex = 0;
    document.getElementById('discountValue').value = '';
    
    // Close modal
    closeOrderSuccessModal();
    
    // Go to step 1
    updateOrderStepDisplay();
    
    showToast('New order form ready', 'success');
}

function viewOrderDetails() {
    // Get order ID
    const orderId = document.getElementById('generatedOrderId').textContent;
    
    // Close modal
    closeOrderSuccessModal();
    
    // Redirect to order details page (to be created)
    setTimeout(() => {
        // window.location.href = `view.html?id=${orderId}`;
        showToast(`Would redirect to order ${orderId} details`, 'info');
    }, 300);
}

// ===== UTILITY FUNCTIONS =====
function calculateAgeFromDOB(dob) {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    
    return age;
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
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
window.OrderCreation = {
    initializeOrderCreation,
    nextOrderStep,
    prevOrderStep,
    submitOrder
};