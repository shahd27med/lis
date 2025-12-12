// Samples JavaScript Module

// ===== SAMPLES INITIALIZATION =====
let receptionMode = 'barcode';
let currentSample = null;
let selectedStatus = null;
let recentSamples = [];

function initializeSamples() {
    console.log('Samples module initialized');
    
    // Initialize event listeners
    initializeSamplesEventListeners();
    
    // Set default mode
    setMode('barcode');
    
    // Load recent samples
    loadRecentSamples();
    
    // Generate sample labels preview
    generateLabelsPreview();
}

function initializeSamplesEventListeners() {
    // Barcode input
    const barcodeInput = document.getElementById('barcodeInput');
    if (barcodeInput) {
        barcodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const barcode = this.value.trim();
                if (barcode) {
                    processBarcode(barcode);
                    this.value = '';
                }
            }
        });
        
        // Focus on barcode input
        barcodeInput.focus();
    }
    
    // Order ID search
    const sampleOrderId = document.getElementById('sampleOrderId');
    if (sampleOrderId) {
        sampleOrderId.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchOrder();
            }
        });
    }
    
    // Sample barcode manual entry
    const sampleBarcode = document.getElementById('sampleBarcode');
    if (sampleBarcode) {
        sampleBarcode.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const barcode = this.value.trim();
                if (barcode) {
                    processBarcode(barcode);
                    this.value = '';
                }
            }
        });
    }
}

// ===== RECEPTION MODES =====
function setMode(mode) {
    receptionMode = mode;
    
    // Update tabs
    document.querySelectorAll('.mode-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`[data-mode="${mode}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Show/hide mode sections
    const modes = ['barcode', 'manual', 'batch'];
    modes.forEach(m => {
        const element = document.getElementById(`${m}Mode`);
        if (element) {
            element.style.display = m === mode ? 'block' : 'none';
        }
    });
    
    // Focus on appropriate input
    switch(mode) {
        case 'barcode':
            const barcodeInput = document.getElementById('barcodeInput');
            if (barcodeInput) barcodeInput.focus();
            break;
        case 'manual':
            const sampleOrderId = document.getElementById('sampleOrderId');
            if (sampleOrderId) sampleOrderId.focus();
            break;
        case 'batch':
            const batchBarcodes = document.getElementById('batchBarcodes');
            if (batchBarcodes) batchBarcodes.focus();
            break;
    }
}

// ===== BARCODE PROCESSING =====
function processBarcode(barcode) {
    if (!barcode) return;
    
    // Show loading
    showToast(`Processing barcode: ${barcode}`, 'info');
    
    // Simulate API call to get sample/order details
    setTimeout(() => {
        // Check if barcode is valid
        if (!isValidBarcode(barcode)) {
            showToast('Invalid barcode format', 'error');
            return;
        }
        
        // Get sample/order data
        const sampleData = getSampleDataByBarcode(barcode);
        if (!sampleData) {
            showToast('Sample not found in system', 'error');
            return;
        }
        
        // Set current sample
        currentSample = sampleData;
        
        // Display sample details
        displaySampleDetails(sampleData);
        
        // Show status section
        document.getElementById('sampleStatusSection').style.display = 'block';
        
        showToast('Sample found. Please confirm reception status.', 'success');
        
    }, 1000);
}

function isValidBarcode(barcode) {
    // Simple validation - check if barcode matches expected pattern
    const patterns = [
        /^SMP-\d{4}-\d{3}$/, // SMP-2024-001
        /^ORD-\d{4}-\d{3}$/, // ORD-2024-001
        /^ACC-\d{4}-\d{3}$/, // ACC-2024-001
        /^\d{10,15}$/ // Numeric barcodes
    ];
    
    return patterns.some(pattern => pattern.test(barcode));
}

function getSampleDataByBarcode(barcode) {
    // Sample data - in real app, this would come from API
    const sampleData = {
        sampleId: barcode.startsWith('SMP-') ? barcode : `SMP-${barcode.substring(4)}`,
        orderId: barcode.startsWith('ORD-') ? barcode : `ORD-2024-${Math.floor(Math.random() * 100).toString().padStart(3, '0')}`,
        patient: {
            name: 'John Smith',
            id: 'P-1001'
        },
        tests: ['CBC', 'Lipid Profile'],
        sampleType: 'Blood',
        collectionTime: new Date().toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }),
        priority: 'Normal',
        orderStatus: 'Pending',
        barcode: barcode
    };
    
    return sampleData;
}

function displaySampleDetails(sampleData) {
    // Update details
    document.getElementById('detailSampleId').textContent = sampleData.sampleId;
    document.getElementById('detailOrderId').textContent = sampleData.orderId;
    document.getElementById('detailPatientName').textContent = sampleData.patient.name;
    document.getElementById('detailTests').textContent = sampleData.tests.join(', ');
    document.getElementById('detailSampleType').textContent = sampleData.sampleType;
    document.getElementById('detailCollectionTime').textContent = sampleData.collectionTime;
    document.getElementById('detailPriority').textContent = sampleData.priority;
    document.getElementById('detailOrderStatus').textContent = sampleData.orderStatus;
    
    // Show details section
    document.getElementById('sampleDetails').classList.add('active');
    
    // Scroll to details
    document.getElementById('sampleDetails').scrollIntoView({ behavior: 'smooth' });
}

// ===== MANUAL ENTRY =====
function searchOrder() {
    const orderId = document.getElementById('sampleOrderId').value.trim();
    if (!orderId) {
        showToast('Please enter an Order ID', 'warning');
        return;
    }
    
    showToast(`Searching for order: ${orderId}`, 'info');
    
    // Simulate API call
    setTimeout(() => {
        // Sample order data
        const orderData = {
            orderId: orderId,
            patient: {
                name: 'Maria Garcia',
                id: 'P-1002'
            },
            tests: ['Liver Function', 'Glucose'],
            sampleType: 'Blood',
            priority: 'Urgent',
            status: 'Pending'
        };
        
        // Populate fields
        document.getElementById('sampleBarcode').value = `SMP-${orderId.substring(4)}`;
        document.getElementById('sampleTypeSelect').value = 'blood';
        document.getElementById('collectionTime').value = new Date().toISOString().slice(0, 16);
        
        // Display sample details
        currentSample = {
            sampleId: `SMP-${orderId.substring(4)}`,
            ...orderData
        };
        
        displaySampleDetails(currentSample);
        
        // Show status section
        document.getElementById('sampleStatusSection').style.display = 'block';
        
        showToast('Order found. Please complete sample details.', 'success');
        
    }, 1500);
}

// ===== BATCH PROCESSING =====
function processBatch() {
    const batchInput = document.getElementById('batchBarcodes').value.trim();
    if (!batchInput) {
        showToast('Please enter barcodes', 'warning');
        return;
    }
    
    // Parse barcodes
    const barcodes = batchInput.split(/[\n,]/)
        .map(b => b.trim())
        .filter(b => b.length > 0);
    
    if (barcodes.length === 0) {
        showToast('No valid barcodes found', 'error');
        return;
    }
    
    showToast(`Processing ${barcodes.length} samples...`, 'info');
    
    // Process each barcode
    let processedCount = 0;
    const results = [];
    
    barcodes.forEach((barcode, index) => {
        setTimeout(() => {
            if (isValidBarcode(barcode)) {
                const sampleData = getSampleDataByBarcode(barcode);
                if (sampleData) {
                    results.push({
                        barcode: barcode,
                        success: true,
                        data: sampleData
                    });
                    processedCount++;
                    
                    // Add to recent samples
                    addToRecentSamples(sampleData);
                }
            }
            
            // Update progress
            if (index === barcodes.length - 1) {
                const successCount = results.filter(r => r.success).length;
                const failureCount = barcodes.length - successCount;
                
                showToast(`Batch processed: ${successCount} successful, ${failureCount} failed`, 
                         successCount > 0 ? 'success' : 'warning');
                
                // Refresh recent samples list
                loadRecentSamples();
            }
        }, index * 300); // Stagger API calls
    });
}

// ===== STATUS SELECTION =====
function selectStatus(status) {
    selectedStatus = status;
    
    // Update UI
    document.querySelectorAll('.status-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    const selectedOption = document.querySelector(`.status-option.${status}`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
}

function cancelReception() {
    currentSample = null;
    selectedStatus = null;
    
    // Hide sections
    document.getElementById('sampleDetails').classList.remove('active');
    document.getElementById('sampleStatusSection').style.display = 'none';
    
    // Clear inputs
    document.getElementById('statusNotes').value = '';
    
    // Reset status selection
    document.querySelectorAll('.status-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Focus back on barcode input
    const barcodeInput = document.getElementById('barcodeInput');
    if (barcodeInput) {
        barcodeInput.focus();
    }
}

function confirmReception() {
    if (!currentSample) {
        showToast('No sample selected', 'error');
        return;
    }
    
    if (!selectedStatus) {
        showToast('Please select a sample status', 'warning');
        return;
    }
    
    const notes = document.getElementById('statusNotes').value.trim();
    
    // Show loading
    showToast('Confirming sample reception...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        // Add to recent samples
        const receptionRecord = {
            ...currentSample,
            status: selectedStatus,
            notes: notes,
            receivedBy: 'Sarah Johnson',
            receivedAt: new Date().toISOString(),
            receptionId: `REC-${Date.now()}`
        };
        
        addToRecentSamples(receptionRecord);
        
        // Show success modal
        showSuccessModal(receptionRecord);
        
        // Reset form
        cancelReception();
        
        // Refresh recent samples list
        loadRecentSamples();
        
    }, 1500);
}

// ===== RECENT SAMPLES =====
function loadRecentSamples() {
    // Load from localStorage or use sample data
    const storedSamples = localStorage.getItem('recentSamples');
    if (storedSamples) {
        recentSamples = JSON.parse(storedSamples);
    } else {
        // Generate sample recent samples
        recentSamples = generateSampleRecentSamples();
        localStorage.setItem('recentSamples', JSON.stringify(recentSamples));
    }
    
    // Update table
    updateRecentSamplesTable();
}

function generateSampleRecentSamples() {
    const samples = [];
    const statuses = ['received', 'rejected', 'insufficient'];
    const sampleTypes = ['Blood', 'Urine', 'Stool', 'Sputum'];
    
    for (let i = 1; i <= 10; i++) {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const sampleType = sampleTypes[Math.floor(Math.random() * sampleTypes.length)];
        const receivedTime = new Date();
        receivedTime.setHours(receivedTime.getHours() - Math.floor(Math.random() * 24));
        
        samples.push({
            sampleId: `SMP-2024-${i.toString().padStart(3, '0')}`,
            orderId: `ORD-2024-${i.toString().padStart(3, '0')}`,
            patient: {
                name: ['John Smith', 'Maria Garcia', 'Robert Kim'][Math.floor(Math.random() * 3)],
                id: `P-${1000 + i}`
            },
            sampleType: sampleType,
            receivedTime: receivedTime.toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }),
            status: status,
            receivedBy: 'Sarah Johnson'
        });
    }
    
    // Sort by time (newest first)
    return samples.sort((a, b) => new Date(b.receivedTime) - new Date(a.receivedTime));
}

function addToRecentSamples(sample) {
    // Add to beginning of array
    recentSamples.unshift({
        ...sample,
        receivedTime: new Date().toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    });
    
    // Keep only last 50 samples
    if (recentSamples.length > 50) {
        recentSamples = recentSamples.slice(0, 50);
    }
    
    // Save to localStorage
    localStorage.setItem('recentSamples', JSON.stringify(recentSamples));
    
    // Update table
    updateRecentSamplesTable();
}

function updateRecentSamplesTable() {
    const tableBody = document.getElementById('recentSamplesTable');
    if (!tableBody) return;
    
    if (recentSamples.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; color: #7f8c8d; padding: 40px;">
                    <i class="fas fa-vial fa-2x" style="margin-bottom: 15px; display: block; color: #bdc3c7;"></i>
                    No samples received yet. Scan or enter a sample to get started.
                </td>
            </tr>
        `;
        return;
    }
    
    let tableHTML = '';
    
    recentSamples.forEach((sample, index) => {
        if (index >= 10) return; // Show only first 10
        
        const statusClass = `status-${sample.status}`;
        const statusText = getStatusText(sample.status);
        
        tableHTML += `
            <tr>
                <td><strong>${sample.sampleId}</strong></td>
                <td>${sample.orderId}</td>
                <td>${sample.patient.name}<br><small>${sample.patient.id}</small></td>
                <td>${sample.sampleType}</td>
                <td>${sample.receivedTime}</td>
                <td>
                    <span class="status-badge-order ${statusClass}">
                        ${statusText}
                    </span>
                </td>
                <td>
                    <button class="action-btn-table view" onclick="viewSampleDetails('${sample.sampleId}')" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn-table print" onclick="printSingleLabel('${sample.sampleId}')" title="Print Label">
                        <i class="fas fa-print"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = tableHTML;
}

function getStatusText(status) {
    const statusMap = {
        'received': 'Received',
        'rejected': 'Rejected',
        'insufficient': 'Insufficient'
    };
    return statusMap[status] || status;
}

function refreshSamples() {
    showToast('Refreshing samples list...', 'info');
    
    // Simulate refresh
    setTimeout(() => {
        loadRecentSamples();
        showToast('Samples list refreshed', 'success');
    }, 1000);
}

function viewSampleDetails(sampleId) {
    const sample = recentSamples.find(s => s.sampleId === sampleId);
    if (!sample) return;
    
    currentSample = sample;
    displaySampleDetails(sample);
    
    showToast(`Viewing details for ${sampleId}`, 'info');
}

// ===== LABELS MANAGEMENT =====
function generateLabelsPreview() {
    const labelsPreview = document.getElementById('labelsPreview');
    if (!labelsPreview) return;
    
    // Get samples that need labels (received status)
    const samplesForLabels = recentSamples
        .filter(s => s.status === 'received')
        .slice(0, 3); // Show max 3 labels
    
    if (samplesForLabels.length === 0) {
        labelsPreview.innerHTML = `
            <div style="text-align: center; color: #7f8c8d; padding: 30px; grid-column: 1 / -1;">
                <i class="fas fa-tags fa-2x" style="margin-bottom: 15px; display: block; color: #bdc3c7;"></i>
                No samples available for labels. Receive samples first.
            </div>
        `;
        return;
    }
    
    let labelsHTML = '';
    
    samplesForLabels.forEach(sample => {
        const barcodeText = sample.sampleId.replace(/[^A-Z0-9]/g, '');
        
        labelsHTML += `
            <div class="label-preview">
                <div style="font-weight: 600; color: #2c3e50; margin-bottom: 10px;">${sample.sampleId}</div>
                <div style="color: #3498db; margin-bottom: 5px;">${sample.orderId}</div>
                <div style="font-size: 0.9rem; color: #7f8c8d; margin-bottom: 15px;">
                    ${sample.patient.name}<br>
                    ${sample.sampleType} Sample
                </div>
                <div class="barcode-preview">${barcodeText}</div>
                <div style="font-size: 0.8rem; color: #7f8c8d; margin-top: 10px;">
                    Received: ${sample.receivedTime}
                </div>
            </div>
        `;
    });
    
    labelsPreview.innerHTML = labelsHTML;
}

function printAllLabels() {
    const samplesForLabels = recentSamples.filter(s => s.status === 'received');
    
    if (samplesForLabels.length === 0) {
        showToast('No samples available for printing', 'warning');
        return;
    }
    
    showToast(`Printing ${samplesForLabels.length} sample labels...`, 'info');
    
    // Simulate printing
    setTimeout(() => {
        showToast('Labels sent to printer successfully', 'success');
    }, 2000);
}

function printSingleLabel(sampleId) {
    showToast(`Printing label for ${sampleId}...`, 'info');
    
    // Simulate printing
    setTimeout(() => {
        showToast('Label printed successfully', 'success');
    }, 1000);
}

function generateNewLabels() {
    showToast('Generating new sample labels...', 'info');
    
    // Generate labels for pending samples
    setTimeout(() => {
        // Add some sample labels
        const pendingSamples = [
            {
                sampleId: `SMP-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
                orderId: `ORD-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
                patient: {
                    name: 'New Patient'
                },
                sampleType: 'Blood'
            }
        ];
        
        // Refresh preview
        generateLabelsPreview();
        
        showToast('New labels generated successfully', 'success');
    }, 1500);
}

// ===== SUCCESS MODAL =====
function showSuccessModal(sample) {
    // Update modal content
    document.getElementById('successSampleId').textContent = sample.sampleId;
    document.getElementById('successOrderId').textContent = `Order: ${sample.orderId}`;
    
    let message = '';
    switch(sample.status) {
        case 'received':
            message = 'Sample has been logged and sent to the laboratory.';
            break;
        case 'rejected':
            message = 'Sample has been rejected. Please notify the patient.';
            break;
        case 'insufficient':
            message = 'Sample marked as insufficient. Please request recollection.';
            break;
    }
    
    document.getElementById('successMessage').textContent = message;
    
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
}

function printSampleLabel() {
    if (!currentSample) return;
    
    printSingleLabel(currentSample.sampleId);
    closeSuccessModal();
}

function receiveAnotherSample() {
    closeSuccessModal();
    
    // Reset to barcode mode
    setMode('barcode');
    
    // Focus on barcode input
    const barcodeInput = document.getElementById('barcodeInput');
    if (barcodeInput) {
        barcodeInput.focus();
    }
}

// ===== UTILITY FUNCTIONS =====
function clearSample() {
    currentSample = null;
    selectedStatus = null;
    
    // Hide sections
    document.getElementById('sampleDetails').classList.remove('active');
    document.getElementById('sampleStatusSection').style.display = 'none';
    
    // Clear inputs
    document.getElementById('sampleOrderId').value = '';
    document.getElementById('sampleBarcode').value = '';
    document.getElementById('sampleTypeSelect').value = '';
    document.getElementById('collectionTime').value = '';
    document.getElementById('sampleNotes').value = '';
    document.getElementById('statusNotes').value = '';
    document.getElementById('barcodeInput').value = '';
    
    // Reset status selection
    document.querySelectorAll('.status-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Focus on barcode input
    const barcodeInput = document.getElementById('barcodeInput');
    if (barcodeInput) {
        barcodeInput.focus();
    }
}

function showToast(message, type = 'info') {
    if (window.ReceptionSystem && window.ReceptionSystem.showToast) {
        window.ReceptionSystem.showToast(message, type);
    } else {
        alert(message);
    }
}

// Export for use in other files
window.SamplesModule = {
    initializeSamples,
    processBarcode,
    confirmReception
};