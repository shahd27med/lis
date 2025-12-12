// Patients JavaScript Module

// ===== PATIENT REGISTRATION =====
function initializePatientRegistration() {
    console.log('Patient Registration initialized');
    
    // Set max date for date of birth (today)
    const dobInput = document.getElementById('dateOfBirth');
    if (dobInput) {
        const today = new Date().toISOString().split('T')[0];
        dobInput.max = today;
        
        // Calculate age when date changes
        dobInput.addEventListener('change', calculateAge);
    }
    
    // Initialize search functionality
    initializePatientSearch();
    
    // Initialize step navigation
    initializeStepNavigation();
    
    // Initialize file upload
    initializeFileUpload();
    
    // Initialize form validation
    initializeFormValidation();
    
    // Load sample existing patients for search
    loadSamplePatients();
}

// ===== STEP NAVIGATION =====
let currentStep = 1;

function initializeStepNavigation() {
    updateStepDisplay();
}

function updateStepDisplay() {
    // Update step indicators
    document.querySelectorAll('.step').forEach(step => {
        const stepNumber = parseInt(step.dataset.step);
        step.classList.remove('active', 'completed');
        
        if (stepNumber < currentStep) {
            step.classList.add('completed');
        } else if (stepNumber === currentStep) {
            step.classList.add('active');
        }
    });
    
    // Show/hide form sections
    document.querySelectorAll('.form-sections').forEach(section => {
        section.classList.remove('active');
    });
    
    const currentSection = document.getElementById(`step${currentStep}`);
    if (currentSection) {
        currentSection.classList.add('active');
    }
}

function nextStep() {
    // Validate current step before proceeding
    if (!validateCurrentStep()) {
        return;
    }
    
    if (currentStep < 5) {
        currentStep++;
        updateStepDisplay();
        
        // If moving to review step, update preview
        if (currentStep === 5) {
            updatePatientPreview();
        }
        
        // Scroll to top of form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStepDisplay();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function goToStep(stepNumber) {
    if (stepNumber >= 1 && stepNumber <= 5) {
        currentStep = stepNumber;
        updateStepDisplay();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ===== FORM VALIDATION =====
function initializeFormValidation() {
    // Real-time validation for required fields
    const requiredFields = document.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        field.addEventListener('blur', validateField);
        field.addEventListener('input', clearError);
    });
    
    // Email validation
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', validateEmail);
    }
    
    // Phone validation
    const phoneField = document.getElementById('phone');
    if (phoneField) {
        phoneField.addEventListener('blur', validatePhone);
    }
}

function validateCurrentStep() {
    let isValid = true;
    
    switch(currentStep) {
        case 2: // Personal Info
            isValid = validateStep2();
            break;
        case 3: // Medical Info (optional)
            isValid = true; // This step is optional
            break;
        case 4: // Contact Info
            isValid = validateStep4();
            break;
        case 5: // Review
            isValid = true; // No validation needed
            break;
    }
    
    return isValid;
}

function validateStep2() {
    let isValid = true;
    
    // First Name
    const firstName = document.getElementById('firstName');
    if (!firstName.value.trim()) {
        showError('firstNameError', 'Please enter first name');
        highlightError(firstName);
        isValid = false;
    }
    
    // Last Name
    const lastName = document.getElementById('lastName');
    if (!lastName.value.trim()) {
        showError('lastNameError', 'Please enter last name');
        highlightError(lastName);
        isValid = false;
    }
    
    // Gender
    const genderSelected = document.querySelector('input[name="gender"]:checked');
    if (!genderSelected) {
        showError('genderError', 'Please select gender');
        isValid = false;
    }
    
    // Date of Birth
    const dob = document.getElementById('dateOfBirth');
    if (!dob.value) {
        showError('dobError', 'Please enter date of birth');
        highlightError(dob);
        isValid = false;
    } else if (new Date(dob.value) > new Date()) {
        showError('dobError', 'Date of birth cannot be in the future');
        highlightError(dob);
        isValid = false;
    }
    
    return isValid;
}

function validateStep4() {
    let isValid = true;
    
    // Phone
    const phone = document.getElementById('phone');
    if (!phone.value.trim()) {
        showError('phoneError', 'Please enter phone number');
        highlightError(phone);
        isValid = false;
    } else if (!isValidPhone(phone.value)) {
        showError('phoneError', 'Please enter valid phone number');
        highlightError(phone);
        isValid = false;
    }
    
    // Email (optional but validate if entered)
    const email = document.getElementById('email');
    if (email.value.trim() && !isValidEmail(email.value)) {
        showError('emailError', 'Please enter valid email address');
        highlightError(email);
        isValid = false;
    }
    
    return isValid;
}

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    if (field.hasAttribute('required') && !value) {
        const errorId = field.id + 'Error';
        showError(errorId, 'This field is required');
        highlightError(field);
        return false;
    }
    
    clearError(event);
    return true;
}

function validateEmail(event) {
    const email = event.target;
    const value = email.value.trim();
    
    if (value && !isValidEmail(value)) {
        showError('emailError', 'Please enter valid email address');
        highlightError(email);
        return false;
    }
    
    clearError(event);
    return true;
}

function validatePhone(event) {
    const phone = event.target;
    const value = phone.value.trim();
    
    if (value && !isValidPhone(value)) {
        showError('phoneError', 'Please enter valid phone number');
        highlightError(phone);
        return false;
    }
    
    clearError(event);
    return true;
}

function showError(errorElementId, message) {
    const errorElement = document.getElementById(errorElementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearError(event) {
    const field = event.target;
    const errorId = field.id + 'Error';
    const errorElement = document.getElementById(errorId);
    
    if (errorElement) {
        errorElement.classList.remove('show');
    }
    
    field.classList.remove('error');
}

function highlightError(field) {
    field.classList.add('error');
    field.focus();
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const digitsOnly = phone.replace(/\D/g, '');
    return phoneRegex.test(digitsOnly);
}

// ===== CALCULATE AGE =====
function calculateAge() {
    const dobInput = document.getElementById('dateOfBirth');
    const ageInput = document.getElementById('age');
    
    if (!dobInput.value || !ageInput) return;
    
    const dob = new Date(dobInput.value);
    const today = new Date();
    
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    
    ageInput.value = age;
}

// ===== PATIENT SEARCH =====
function initializePatientSearch() {
    const searchInput = document.getElementById('patientSearch');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(searchPatients, 300));
    }
}

function loadSamplePatients() {
    window.samplePatients = [
        {
            id: 'P-1001',
            name: 'John Smith',
            dob: '1979-03-15',
            gender: 'Male',
            phone: '+1 (555) 123-4567',
            lastVisit: '2024-03-10'
        },
        {
            id: 'P-1002',
            name: 'Maria Garcia',
            dob: '1992-07-22',
            gender: 'Female',
            phone: '+1 (555) 234-5678',
            lastVisit: '2024-03-12'
        },
        {
            id: 'P-1003',
            name: 'Robert Kim',
            dob: '1966-11-30',
            gender: 'Male',
            phone: '+1 (555) 345-6789',
            lastVisit: '2024-03-08'
        },
        {
            id: 'P-1004',
            name: 'Sarah Johnson',
            dob: '1995-02-14',
            gender: 'Female',
            phone: '+1 (555) 456-7890',
            lastVisit: '2024-02-28'
        },
        {
            id: 'P-1005',
            name: 'David Wilson',
            dob: '1957-08-09',
            gender: 'Male',
            phone: '+1 (555) 567-8901',
            lastVisit: '2024-03-14'
        }
    ];
}

function searchPatients() {
    const searchTerm = document.getElementById('patientSearch').value.toLowerCase();
    const resultsContainer = document.getElementById('searchResults');
    
    if (!searchTerm.trim()) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search fa-2x" style="margin-bottom: 15px; color: #bdc3c7;"></i>
                <p>Enter search terms to find existing patients</p>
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
            <div class="no-results">
                <i class="fas fa-user-slash fa-2x" style="margin-bottom: 15px; color: #bdc3c7;"></i>
                <p>No patients found matching "${searchTerm}"</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">You can proceed to register a new patient.</p>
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
            <div class="search-result-item" onclick="selectExistingPatient('${patient.id}')">
                <div class="result-name">${patient.name} <small style="color: #3498db;">(${patient.id})</small></div>
                <div class="result-details">
                    ${patient.gender}, ${age} years | ${patient.phone}
                </div>
                <div class="result-details">
                    Last visit: ${lastVisit}
                </div>
            </div>
        `;
    });
    
    resultsContainer.innerHTML = resultsHTML;
}

function selectExistingPatient(patientId) {
    const patient = window.samplePatients.find(p => p.id === patientId);
    if (!patient) return;
    
    if (confirm(`Patient ${patient.name} (${patientId}) already exists. Do you want to view this patient's profile instead?`)) {
        // In real app, redirect to patient profile
        window.location.href = `profile.html?id=${patientId}`;
    }
}

function calculateAgeFromDOB(dob) {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    
    return age;
}

// ===== FILE UPLOAD =====
function initializeFileUpload() {
    window.uploadedFiles = [];
}

function handleFileUpload(event) {
    const files = event.target.files;
    const uploadedFilesContainer = document.getElementById('uploadedFiles');
    
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Validate file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            showToast(`File ${file.name} is too large. Maximum size is 5MB.`, 'error');
            continue;
        }
        
        // Validate file type
        const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!validTypes.includes(file.type)) {
            showToast(`File ${file.name} is not a supported format.`, 'error');
            continue;
        }
        
        // Add to uploaded files
        const fileId = Date.now() + i;
        window.uploadedFiles.push({
            id: fileId,
            name: file.name,
            size: formatFileSize(file.size),
            type: file.type
        });
        
        // Add to UI
        addFileToUI(fileId, file.name, formatFileSize(file.size));
    }
    
    // Reset file input
    event.target.value = '';
}

function addFileToUI(id, name, size) {
    const uploadedFilesContainer = document.getElementById('uploadedFiles');
    
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.innerHTML = `
        <div class="file-info">
            <i class="fas fa-file file-icon"></i>
            <div>
                <div style="font-weight: 500;">${name}</div>
                <div style="font-size: 0.85rem; color: #7f8c8d;">${size}</div>
            </div>
        </div>
        <div class="file-remove" onclick="removeUploadedFile(${id})">
            <i class="fas fa-times"></i>
        </div>
    `;
    
    uploadedFilesContainer.appendChild(fileItem);
}

function removeUploadedFile(id) {
    window.uploadedFiles = window.uploadedFiles.filter(file => file.id !== id);
    
    // Remove from UI
    const fileItems = document.querySelectorAll('.file-item');
    fileItems.forEach(item => {
        if (item.querySelector('.file-remove').onclick.toString().includes(id)) {
            item.remove();
        }
    });
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ===== PATIENT PREVIEW =====
function updatePatientPreview() {
    const previewContainer = document.getElementById('patientPreview');
    if (!previewContainer) return;
    
    // Collect all form data
    const patientData = {
        // Personal Info
        firstName: document.getElementById('firstName').value,
        middleName: document.getElementById('middleName').value,
        lastName: document.getElementById('lastName').value,
        fullName: getFullName(),
        gender: document.querySelector('input[name="gender"]:checked')?.value || 'Not specified',
        dateOfBirth: document.getElementById('dateOfBirth').value,
        age: document.getElementById('age').value,
        nationalId: document.getElementById('nationalId').value,
        maritalStatus: document.getElementById('maritalStatus').value,
        
        // Medical Info
        bloodType: document.getElementById('bloodType').value,
        allergies: document.getElementById('allergies').value,
        chronicConditions: document.getElementById('chronicConditions').value,
        currentMedications: document.getElementById('currentMedications').value,
        familyHistory: document.getElementById('familyHistory').value,
        
        // Contact Info
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipCode: document.getElementById('zipCode').value,
        country: document.getElementById('country').value,
        emergencyName: document.getElementById('emergencyName').value,
        emergencyRelationship: document.getElementById('emergencyRelationship').value,
        emergencyPhone: document.getElementById('emergencyPhone').value,
        
        // Additional
        additionalNotes: document.getElementById('additionalNotes').value
    };
    
    // Format date for display
    const dobDisplay = patientData.dateOfBirth ? 
        new Date(patientData.dateOfBirth).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }) : 'Not specified';
    
    // Build preview HTML
    let previewHTML = '';
    
    // Personal Information
    previewHTML += `
        <div class="preview-item">
            <span class="preview-label">Full Name</span>
            <span class="preview-value">${patientData.fullName || 'Not specified'}</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">Gender</span>
            <span class="preview-value">${patientData.gender}</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">Date of Birth</span>
            <span class="preview-value">${dobDisplay} (${patientData.age} years)</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">National ID</span>
            <span class="preview-value">${patientData.nationalId || 'Not specified'}</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">Marital Status</span>
            <span class="preview-value">${patientData.maritalStatus || 'Not specified'}</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">Blood Type</span>
            <span class="preview-value">${patientData.bloodType || 'Unknown'}</span>
        </div>
    `;
    
    // Contact Information
    previewHTML += `
        <div class="preview-item">
            <span class="preview-label">Phone</span>
            <span class="preview-value">${patientData.phone || 'Not specified'}</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">Email</span>
            <span class="preview-value">${patientData.email || 'Not specified'}</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">Address</span>
            <span class="preview-value">${patientData.address || 'Not specified'}</span>
        </div>
        
        <div class="preview-item">
            <span class="preview-label">City/State</span>
            <span class="preview-value">${patientData.city || ''} ${patientData.state ? ', ' + patientData.state : ''}</span>
        </div>
    `;
    
    // Emergency Contact
    if (patientData.emergencyName) {
        previewHTML += `
            <div class="preview-item">
                <span class="preview-label">Emergency Contact</span>
                <span class="preview-value">${patientData.emergencyName} (${patientData.emergencyRelationship})</span>
            </div>
            
            <div class="preview-item">
                <span class="preview-label">Emergency Phone</span>
                <span class="preview-value">${patientData.emergencyPhone}</span>
            </div>
        `;
    }
    
    // Medical Information (if provided)
    if (patientData.allergies) {
        previewHTML += `
            <div class="preview-item">
                <span class="preview-label">Allergies</span>
                <span class="preview-value">${patientData.allergies}</span>
            </div>
        `;
    }
    
    if (patientData.chronicConditions) {
        previewHTML += `
            <div class="preview-item">
                <span class="preview-label">Chronic Conditions</span>
                <span class="preview-value">${patientData.chronicConditions}</span>
            </div>
        `;
    }
    
    previewContainer.innerHTML = previewHTML;
}

function getFullName() {
    const firstName = document.getElementById('firstName').value;
    const middleName = document.getElementById('middleName').value;
    const lastName = document.getElementById('lastName').value;
    
    let fullName = firstName;
    if (middleName) fullName += ' ' + middleName;
    if (lastName) fullName += ' ' + lastName;
    
    return fullName.trim();
}

// ===== SUBMIT REGISTRATION =====
function submitRegistration() {
    // Validate all steps
    if (!validateStep2() || !validateStep4()) {
        showToast('Please fix all errors before submitting', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate patient ID
        const patientId = generatePatientId();
        
        // Show success modal
        showSuccessModal(patientId);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // In real app, send data to server
        const patientData = collectPatientData();
        console.log('Patient data to submit:', patientData);
        
        // Clear form (optional)
        // clearRegistrationForm();
        
    }, 1500);
}

function collectPatientData() {
    return {
        personalInfo: {
            firstName: document.getElementById('firstName').value,
            middleName: document.getElementById('middleName').value,
            lastName: document.getElementById('lastName').value,
            gender: document.querySelector('input[name="gender"]:checked')?.value,
            dateOfBirth: document.getElementById('dateOfBirth').value,
            nationalId: document.getElementById('nationalId').value,
            maritalStatus: document.getElementById('maritalStatus').value
        },
        medicalInfo: {
            bloodType: document.getElementById('bloodType').value,
            allergies: document.getElementById('allergies').value,
            chronicConditions: document.getElementById('chronicConditions').value,
            currentMedications: document.getElementById('currentMedications').value,
            familyHistory: document.getElementById('familyHistory').value
        },
        contactInfo: {
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zipCode: document.getElementById('zipCode').value,
            country: document.getElementById('country').value,
            emergencyContact: {
                name: document.getElementById('emergencyName').value,
                relationship: document.getElementById('emergencyRelationship').value,
                phone: document.getElementById('emergencyPhone').value
            }
        },
        documents: window.uploadedFiles,
        additionalNotes: document.getElementById('additionalNotes').value,
        registeredBy: 'Sarah Johnson',
        registrationDate: new Date().toISOString()
    };
}

function generatePatientId() {
    const prefix = 'P';
    const year = new Date().getFullYear();
    const sequence = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}-${year}-${sequence}`;
}

// ===== SUCCESS MODAL =====
function showSuccessModal(patientId) {
    // Update patient ID in modal
    const patientIdElement = document.getElementById('generatedPatientId');
    if (patientIdElement) {
        patientIdElement.textContent = patientId;
    }
    
    // Show modal
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Redirect to dashboard or patient list
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 300);
}

function createTestOrder() {
    // Get patient ID
    const patientIdElement = document.getElementById('generatedPatientId');
    const patientId = patientIdElement ? patientIdElement.textContent : '';
    
    // Close modal and redirect to create order page
    closeSuccessModal();
    setTimeout(() => {
        window.location.href = `../orders/create.html?patient=${patientId}`;
    }, 300);
}

function printPatientCard() {
    // In real app, this would generate a printable patient card
    showToast('Patient card sent to printer', 'success');
    
    // Simulate printing
    setTimeout(() => {
        // Continue to create test order
        createTestOrder();
    }, 1000);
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
    // Use the toast function from main.js
    if (window.ReceptionSystem && window.ReceptionSystem.showToast) {
        window.ReceptionSystem.showToast(message, type);
    } else {
        alert(message);
    }
}

// Export for use in other files
window.PatientRegistration = {
    initializePatientRegistration,
    nextStep,
    prevStep,
    submitRegistration
};