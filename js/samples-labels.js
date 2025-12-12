/**
 * samples-labels.js
 * طباعة وتصميم لصاقات العينات
 */

// بيانات تجريبية للعينات
const labelSamplesData = [
    {
        id: "SAMP-2024-001",
        barcode: "LBC-001-2024-A1B2C3",
        patientName: "John Smith",
        patientId: "P-1001",
        testName: "Complete Blood Count",
        collectionTime: "2024-03-10 10:15",
        sampleType: "Whole Blood",
        container: "Lavender Top",
        department: "Hematology",
        priority: "normal",
        warnings: []
    },
    {
        id: "SAMP-2024-002",
        barcode: "LBC-002-2024-D4E5F6",
        patientName: "Sarah Johnson",
        patientId: "P-1002",
        testName: "Lipid Profile",
        collectionTime: "2024-03-10 09:30",
        sampleType: "Serum",
        container: "Red Top",
        department: "Chemistry",
        priority: "high",
        warnings: ["High Cholesterol"]
    },
    {
        id: "SAMP-2024-003",
        barcode: "LBC-003-2024-G7H8I9",
        patientName: "Robert Chen",
        patientId: "P-1003",
        testName: "Urinalysis",
        collectionTime: "2024-03-10 11:00",
        sampleType: "Urine",
        container: "Sterile Cup",
        department: "Urinalysis",
        priority: "normal",
        warnings: []
    },
    {
        id: "SAMP-2024-004",
        barcode: "LBC-004-2024-J1K2L3",
        patientName: "Emily Wilson",
        patientId: "P-1004",
        testName: "Culture & Sensitivity",
        collectionTime: "2024-03-09 14:30",
        sampleType: "Swab",
        container: "Culture Tube",
        department: "Microbiology",
        priority: "urgent",
        warnings: ["Biohazard", "Infectious"]
    },
    {
        id: "SAMP-2024-005",
        barcode: "LBC-005-2024-M4N5O6",
        patientName: "Michael Brown",
        patientId: "P-1005",
        testName: "Liver Function Test",
        collectionTime: "2024-03-10 08:45",
        sampleType: "Serum",
        container: "Red Top",
        department: "Chemistry",
        priority: "normal",
        warnings: []
    },
    {
        id: "SAMP-2024-006",
        barcode: "LBC-006-2024-P7Q8R9",
        patientName: "Lisa Taylor",
        patientId: "P-1006",
        testName: "Thyroid Panel",
        collectionTime: "2024-03-10 11:00",
        sampleType: "Serum",
        container: "Red Top",
        department: "Chemistry",
        priority: "normal",
        warnings: []
    },
    {
        id: "SAMP-2024-007",
        barcode: "LBC-007-2024-S1T2U3",
        patientName: "David Miller",
        patientId: "P-1007",
        testName: "Coagulation Panel",
        collectionTime: "2024-03-10 12:30",
        sampleType: "Citrated Plasma",
        container: "Blue Top",
        department: "Hematology",
        priority: "urgent",
        warnings: ["STAT", "Handle with Care"]
    },
    {
        id: "SAMP-2024-008",
        barcode: "LBC-008-2024-V4W5X6",
        patientName: "Anna Garcia",
        patientId: "P-1008",
        testName: "Blood Group & Rh",
        collectionTime: "2024-03-10 09:00",
        sampleType: "Whole Blood",
        container: "Pink Top",
        department: "Immunohematology",
        priority: "normal",
        warnings: []
    }
];

// قوالب التصميم
const labelTemplates = {
    1: {
        name: "Standard",
        backgroundColor: "#ffffff",
        textColor: "#2c3e50",
        borderColor: "#3498db",
        headerColor: "#3498db",
        headerTextColor: "#ffffff"
    },
    2: {
        name: "Colorful",
        backgroundColor: "#f8f9fa",
        textColor: "#2c3e50",
        borderColor: "#9b59b6",
        headerColor: "#9b59b6",
        headerTextColor: "#ffffff"
    },
    3: {
        name: "Medical",
        backgroundColor: "#e8f4fc",
        textColor: "#2c3e50",
        borderColor: "#1abc9c",
        headerColor: "#1abc9c",
        headerTextColor: "#ffffff"
    },
    4: {
        name: "Green",
        backgroundColor: "#e8f7ef",
        textColor: "#2c3e50",
        borderColor: "#27ae60",
        headerColor: "#27ae60",
        headerTextColor: "#ffffff"
    },
    5: {
        name: "Warning",
        backgroundColor: "#fef9e7",
        textColor: "#2c3e50",
        borderColor: "#f39c12",
        headerColor: "#f39c12",
        headerTextColor: "#ffffff"
    }
};

// متغيرات عامة
let selectedSamples = new Set();
let currentTemplate = 1;
let currentLabelType = 'sample';
let printHistory = [];

/**
 * تهيئة صفحة طباعة اللصاقات
 */
function initializeLabelPrinting() {
    // تحميل العينات
    loadSamples();
    
    // تحميل التصميم الافتراضي
    loadDefaultDesign();
    
    // إنشاء معاينة اللصاقة
    updateLabelDesign();
    
    // تحميل السجل
    loadPrintHistory();
    
    // إعداد مستمعي الأحداث
    setupLabelEventListeners();
    
    // إظهار إشعار
    showNotification('Label printing system ready', 'success');
}

/**
 * تحميل العينات
 */
function loadSamples() {
    const container = document.getElementById('samplesGrid');
    const emptyState = document.getElementById('emptySamples');
    
    if (labelSamplesData.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    container.innerHTML = '';
    
    labelSamplesData.forEach(sample => {
        const sampleCard = createSampleCard(sample);
        container.appendChild(sampleCard);
    });
    
    updateSelectionCount();
}

/**
 * إنشاء بطاقة عينة
 */
function createSampleCard(sample) {
    const card = document.createElement('div');
    card.className = 'sample-card';
    card.id = `sample-${sample.id}`;
    card.onclick = () => toggleSampleSelection(sample.id);
    
    // تحديد إذا كانت العينة مختارة
    const isSelected = selectedSamples.has(sample.id);
    if (isSelected) card.classList.add('selected');
    
    // تحديد لون الأولوية
    let priorityBadge = '';
    if (sample.priority === 'urgent') {
        priorityBadge = '<span class="badge badge-danger">URGENT</span>';
    } else if (sample.priority === 'high') {
        priorityBadge = '<span class="badge badge-warning">HIGH</span>';
    }
    
    // تحديد أيقونات التحذير
    let warningIcons = '';
    if (sample.warnings && sample.warnings.length > 0) {
        warningIcons = sample.warnings.map(w => 
            `<span class="badge badge-danger" style="margin-right: 5px;">${w}</span>`
        ).join('');
    }
    
    card.innerHTML = `
        <div class="sample-header">
            <div>
                <strong>${sample.patientName}</strong><br>
                <small style="color: #7f8c8d;">${sample.patientId}</small>
            </div>
            <div class="sample-barcode-small">${sample.barcode}</div>
        </div>
        
        <div style="margin-bottom: 10px;">
            <div><strong>Test:</strong> ${sample.testName}</div>
            <div><strong>Type:</strong> ${sample.sampleType} in ${sample.container}</div>
            <div><strong>Collection:</strong> ${formatTime(sample.collectionTime)}</div>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
                ${priorityBadge}
                ${warningIcons}
            </div>
            <div style="color: #7f8c8d; font-size: 0.9rem;">
                ${sample.department}
            </div>
        </div>
        
        <div style="margin-top: 15px; text-align: center;">
            <button class="btn-icon" onclick="event.stopPropagation(); previewSampleLabel('${sample.id}')" title="Preview Label">
                <i class="fas fa-eye"></i> Preview
            </button>
        </div>
    `;
    
    return card;
}

/**
 * تبديل تحديد العينة
 */
function toggleSampleSelection(sampleId) {
    const card = document.getElementById(`sample-${sampleId}`);
    
    if (selectedSamples.has(sampleId)) {
        selectedSamples.delete(sampleId);
        card.classList.remove('selected');
    } else {
        selectedSamples.add(sampleId);
        card.classList.add('selected');
    }
    
    updateSelectionCount();
    updateLabelDesign();
}

/**
 * تحديث عداد التحديد
 */
function updateSelectionCount() {
    const count = selectedSamples.size;
    document.getElementById('selectedCount').textContent = `${count} samples selected`;
}

/**
 * تحديد كل العينات
 */
function selectAllSamples() {
    selectedSamples.clear();
    labelSamplesData.forEach(sample => {
        selectedSamples.add(sample.id);
        const card = document.getElementById(`sample-${sample.id}`);
        if (card) card.classList.add('selected');
    });
    
    updateSelectionCount();
    updateLabelDesign();
}

/**
 * مسح التحديد
 */
function clearSelection() {
    selectedSamples.clear();
    document.querySelectorAll('.sample-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    updateSelectionCount();
    updateLabelDesign();
}

/**
 * تحميل التصميم الافتراضي
 */
function loadDefaultDesign() {
    // تحديد القالب النشط
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`.template-card[onclick="selectTemplate(1)"]`).classList.add('active');
    
    // تحديد نوع اللصاقة النشط
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.type-btn[onclick="selectLabelType('sample')"]`).classList.add('active');
    
    // تعيين القيم الافتراضية
    document.getElementById('labelSize').value = 'medium';
    document.getElementById('labelColor').value = 'white';
    document.getElementById('fontSize').value = 'medium';
    document.getElementById('barcodeType').value = 'CODE128';
    document.getElementById('showPatientName').checked = true;
    document.getElementById('showCollectionTime').checked = true;
    document.getElementById('showTestName').checked = true;
    document.getElementById('showWarningIcons').checked = false;
}

/**
 * تحديد قالب
 */
function selectTemplate(templateId) {
    currentTemplate = templateId;
    
    // تحديث أزرار القالب
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`.template-card[onclick="selectTemplate(${templateId})"]`).classList.add('active');
    
    // تحديث التصميم
    updateLabelDesign();
}

/**
 * تحديد نوع اللصاقة
 */
function selectLabelType(type) {
    currentLabelType = type;
    
    // تحديث الأزرار
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.type-btn[onclick="selectLabelType('${type}')"]`).classList.add('active');
    
    // تحديث التصميم بناءً على النوع
    switch(type) {
        case 'warning':
            selectTemplate(5);
            document.getElementById('showWarningIcons').checked = true;
            break;
        case 'specimen':
            selectTemplate(3);
            break;
        case 'transport':
            selectTemplate(2);
            break;
        default:
            selectTemplate(1);
    }
    
    updateLabelDesign();
}

/**
 * تحديث تصميم اللصاقة
 */
function updateLabelDesign() {
    const previewContainer = document.getElementById('labelPreview');
    
    // الحصول على العينة المحددة أو استخدام عينة افتراضية
    let sample;
    if (selectedSamples.size > 0) {
        const firstSampleId = Array.from(selectedSamples)[0];
        sample = labelSamplesData.find(s => s.id === firstSampleId);
    }
    
    if (!sample) {
        // استخدام عينة افتراضية للمعاينة
        sample = labelSamplesData[0];
    }
    
    // إنشاء تصميم اللصاقة
    const labelHTML = generateLabelHTML(sample);
    previewContainer.innerHTML = labelHTML;
    
    // توليد الباركود
    generateBarcodeForPreview(sample.barcode);
}

/**
 * إنشاء HTML للصاقة
 */
function generateLabelHTML(sample) {
    const template = labelTemplates[currentTemplate];
    const showPatientName = document.getElementById('showPatientName').checked;
    const showCollectionTime = document.getElementById('showCollectionTime').checked;
    const showTestName = document.getElementById('showTestName').checked;
    const showWarningIcons = document.getElementById('showWarningIcons').checked;
    const labelSize = document.getElementById('labelSize').value;
    const labelColor = document.getElementById('labelColor').value;
    
    // تحديد حجم اللصاقة
    let labelWidth = '200px';
    let labelHeight = '120px';
    let fontSize = '0.8rem';
    
    switch(labelSize) {
        case 'small':
            labelWidth = '150px';
            labelHeight = '90px';
            fontSize = '0.7rem';
            break;
        case 'large':
            labelWidth = '250px';
            labelHeight = '150px';
            fontSize = '0.9rem';
            break;
    }
    
    // تحديد لون الخلفية
    let backgroundColor = template.backgroundColor;
    switch(labelColor) {
        case 'blue':
            backgroundColor = '#e8f4fc';
            break;
        case 'green':
            backgroundColor = '#e8f7ef';
            break;
        case 'yellow':
            backgroundColor = '#fef9e7';
            break;
        case 'red':
            backgroundColor = '#fde8e8';
            break;
    }
    
    // تحديد أيقونات التحذير
    let warningHTML = '';
    if (showWarningIcons && sample.warnings && sample.warnings.length > 0) {
        warningHTML = `
            <div style="margin-top: 5px; text-align: center;">
                ${sample.warnings.map(w => 
                    `<span style="background: #e74c3c; color: white; padding: 2px 6px; border-radius: 3px; font-size: 0.6rem; margin: 0 2px;">${w}</span>`
                ).join('')}
            </div>
        `;
    }
    
    // تحديد النص بناءً على نوع اللصاقة
    let headerText = 'LABORATORY SAMPLE';
    let additionalInfo = '';
    
    switch(currentLabelType) {
        case 'specimen':
            headerText = 'SPECIMEN';
            additionalInfo = `<div style="font-size: 0.7rem;">Specimen ID: ${sample.id}</div>`;
            break;
        case 'storage':
            headerText = 'STORAGE';
            additionalInfo = `<div style="font-size: 0.7rem;">Store at: 2-8°C</div>`;
            break;
        case 'transport':
            headerText = 'TRANSPORT';
            additionalInfo = `<div style="font-size: 0.7rem;">Handle with Care</div>`;
            break;
        case 'warning':
            headerText = 'WARNING';
            additionalInfo = warningHTML || `<div style="font-size: 0.7rem;">Biohazard Material</div>`;
            break;
    }
    
    return `
        <div class="label-design" style="width: ${labelWidth}; height: ${labelHeight}; background: ${backgroundColor}; border-color: ${template.borderColor};">
            <div class="label-header" style="background: ${template.headerColor}; color: ${template.headerTextColor};">
                ${headerText}
            </div>
            
            <div style="padding: 5px; font-size: ${fontSize};">
                ${showPatientName ? `<div><strong>Patient:</strong> ${sample.patientName}</div>` : ''}
                ${showTestName ? `<div><strong>Test:</strong> ${sample.testName}</div>` : ''}
                ${showCollectionTime ? `<div><strong>Collected:</strong> ${formatTime(sample.collectionTime)}</div>` : ''}
                
                <div class="label-barcode-container">
                    <svg id="barcode-${sample.id}" style="width: 100%; height: 40px;"></svg>
                </div>
                
                <div class="label-info">
                    <div>${sample.barcode}</div>
                    ${additionalInfo}
                </div>
            </div>
        </div>
    `;
}

/**
 * توليد باركود للمعاينة
 */
function generateBarcodeForPreview(barcode) {
    const barcodeType = document.getElementById('barcodeType').value;
    
    try {
        if (barcodeType === 'QR') {
            // توليد QR Code
            QRCode.toCanvas(document.createElement('canvas'), barcode, {
                width: 120,
                height: 120,
                margin: 1
            }, function(error, canvas) {
                if (!error) {
                    const container = document.querySelector('.label-barcode-container');
                    if (container) {
                        container.innerHTML = '';
                        canvas.style.width = '100%';
                        canvas.style.height = 'auto';
                        container.appendChild(canvas);
                    }
                }
            });
        } else {
            // توليد باركود عادي
            JsBarcode(`#barcode-${barcodeSamplesData[0]?.id || 'preview'}`, barcode, {
                format: barcodeType,
                width: 2,
                height: 40,
                displayValue: true,
                fontSize: 12,
                background: 'transparent'
            });
        }
    } catch (error) {
        console.error('Barcode generation error:', error);
    }
}

/**
 * معاينة لصاقة عينة محددة
 */
function previewSampleLabel(sampleId) {
    const sample = labelSamplesData.find(s => s.id === sampleId);
    if (!sample) return;
    
    // تحديد العينة
    selectedSamples.clear();
    selectedSamples.add(sampleId);
    updateSelectionCount();
    
    // تحديث بطاقة العينة
    document.querySelectorAll('.sample-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.getElementById(`sample-${sampleId}`).classList.add('selected');
    
    // تحديث التصميم
    updateLabelDesign();
    
    showNotification(`Previewing label for ${sample.patientName}`, 'info');
}

/**
 * إظهار معاينة الطباعة
 */
function showPrintPreview() {
    if (selectedSamples.size === 0) {
        showNotification('Please select samples to print', 'warning');
        return;
    }
    
    const previewGrid = document.getElementById('printPreviewGrid');
    previewGrid.innerHTML = '';
    
    const quantity = parseInt(document.getElementById('labelQuantity').value) || 1;
    const customText = document.getElementById('customText').value;
    
    let labelCount = 0;
    
    // إنشاء لصاقات للمعاينة
    selectedSamples.forEach(sampleId => {
        const sample = labelSamplesData.find(s => s.id === sampleId);
        if (!sample) return;
        
        for (let i = 0; i < quantity; i++) {
            const labelDiv = document.createElement('div');
            labelDiv.className = 'print-label';
            
            // إنشاء نسخة من تصميم اللصاقة
            const labelHTML = generateLabelHTML(sample);
            labelDiv.innerHTML = labelHTML;
            
            // إضافة النص المخصص إذا كان موجوداً
            if (customText) {
                const customDiv = document.createElement('div');
                customDiv.style.cssText = 'font-size: 0.7rem; color: #7f8c8d; margin-top: 5px; text-align: center;';
                customDiv.textContent = customText;
                labelDiv.appendChild(customDiv);
            }
            
            previewGrid.appendChild(labelDiv);
            labelCount++;
        }
    });
    
    // تحديث العداد
    document.getElementById('previewCount').textContent = `Previewing ${labelCount} labels`;
    
    // إظهار النافذة
    document.getElementById('printPreviewModal').style.display = 'block';
    
    // توليد الباركود بعد إضافة العناصر إلى DOM
    setTimeout(() => {
        generateBarcodesForPreview();
    }, 100);
}

/**
 * توليد الباركود للمعاينة
 */
function generateBarcodesForPreview() {
    const barcodeType = document.getElementById('barcodeType').value;
    
    selectedSamples.forEach(sampleId => {
        const sample = labelSamplesData.find(s => s.id === sampleId);
        if (!sample) return;
        
        try {
            if (barcodeType === 'QR') {
                // توليد QR Code
                const canvas = document.createElement('canvas');
                QRCode.toCanvas(canvas, sample.barcode, {
                    width: 80,
                    height: 80,
                    margin: 1
                }, function(error) {
                    if (!error) {
                        const containers = document.querySelectorAll(`#barcode-${sample.id}`);
                        containers.forEach(container => {
                            container.innerHTML = '';
                            const canvasClone = canvas.cloneNode(true);
                            canvasClone.style.width = '100%';
                            canvasClone.style.height = 'auto';
                            container.appendChild(canvasClone);
                        });
                    }
                });
            } else {
                // توليد باركود عادي
                JsBarcode(`#barcode-${sample.id}`, sample.barcode, {
                    format: barcodeType,
                    width: 1.5,
                    height: 30,
                    displayValue: true,
                    fontSize: 10,
                    background: 'transparent'
                });
            }
        } catch (error) {
            console.error('Barcode generation error:', error);
        }
    });
}

/**
 * إغلاق معاينة الطباعة
 */
function closePrintPreview() {
    document.getElementById('printPreviewModal').style.display = 'none';
}

/**
 * طباعة اللصاقات
 */
function printLabelsNow() {
    if (selectedSamples.size === 0) {
        showNotification('Please select samples to print', 'warning');
        return;
    }
    
    showNotification('Preparing labels for printing...', 'info');
    
    // إنشاء قسم الطباعة
    const printSection = document.getElementById('printSection');
    printSection.innerHTML = '';
    
    const quantity = parseInt(document.getElementById('labelQuantity').value) || 1;
    const customText = document.getElementById('customText').value;
    const printDateTime = document.getElementById('printDateTime').checked;
    const sequentialNumbering = document.getElementById('sequentialNumbering').checked;
    
    let labelCount = 0;
    let sequenceNumber = 1;
    
    // إنشاء اللصاقات للطباعة
    selectedSamples.forEach(sampleId => {
        const sample = labelSamplesData.find(s => s.id === sampleId);
        if (!sample) return;
        
        for (let i = 0; i < quantity; i++) {
            const labelDiv = document.createElement('div');
            labelDiv.className = 'print-label';
            labelDiv.style.cssText = `
                display: inline-block;
                margin: 10px;
                padding: 15px;
                border: 1px solid #ccc;
                border-radius: 8px;
                background: white;
                width: 200px;
                height: 120px;
                page-break-inside: avoid;
                font-family: Arial, sans-serif;
            `;
            
            // إنشاء محتوى اللصاقة
            let labelContent = `
                <div style="text-align: center; background: ${labelTemplates[currentTemplate].headerColor}; color: ${labelTemplates[currentTemplate].headerTextColor}; padding: 5px; margin: -15px -15px 10px -15px; border-radius: 8px 8px 0 0;">
                    <strong>LABORATORY SAMPLE</strong>
                </div>
                
                <div style="font-size: 12px;">
                    <div><strong>Patient:</strong> ${sample.patientName}</div>
                    <div><strong>Test:</strong> ${sample.testName}</div>
                    <div><strong>ID:</strong> ${sample.patientId}</div>
                    <div><strong>Time:</strong> ${formatTime(sample.collectionTime)}</div>
                </div>
                
                <div style="text-align: center; margin: 10px 0;">
                    <svg id="print-barcode-${sample.id}-${i}" style="width: 100%; height: 40px;"></svg>
                </div>
                
                <div style="text-align: center; font-size: 10px; color: #666;">
                    <div>${sample.barcode}</div>
                    <div>${sample.sampleType} | ${sample.department}</div>
            `;
            
            // إضافة النص المخصص
            if (customText) {
                labelContent += `<div style="margin-top: 5px;">${customText}</div>`;
            }
            
            // إضافة التاريخ والوقت
            if (printDateTime) {
                const now = new Date();
                labelContent += `<div style="margin-top: 5px;">Printed: ${now.toLocaleString()}</div>`;
            }
            
            // إضافة الترقيم التسلسلي
            if (sequentialNumbering) {
                labelContent += `<div style="margin-top: 5px;">Seq: ${sequenceNumber}</div>`;
                sequenceNumber++;
            }
            
            labelContent += `</div>`;
            labelDiv.innerHTML = labelContent;
            printSection.appendChild(labelDiv);
            labelCount++;
        }
    });
    
    // إضافة إلى سجل الطباعة
    addToPrintHistory(labelCount);
    
    // الطباعة
    setTimeout(() => {
        window.print();
        showNotification(`${labelCount} labels sent to printer`, 'success');
    }, 500);
}

/**
 * الطباعة من المعاينة
 */
function printFromPreview() {
    closePrintPreview();
    printLabelsNow();
}

/**
 * إضافة إلى سجل الطباعة
 */
function addToPrintHistory(labelCount) {
    const historyEntry = {
        id: Date.now(),
        date: new Date().toISOString(),
        labelsPrinted: labelCount,
        printer: document.getElementById('printerSelect').value,
        user: 'Current User',
        samples: Array.from(selectedSamples)
    };
    
    printHistory.unshift(historyEntry);
    savePrintHistory();
}

/**
 * حفظ سجل الطباعة
 */
function savePrintHistory() {
    localStorage.setItem('labelPrintHistory', JSON.stringify(printHistory));
}

/**
 * تحميل سجل الطباعة
 */
function loadPrintHistory() {
    const saved = localStorage.getItem('labelPrintHistory');
    if (saved) {
        printHistory = JSON.parse(saved);
    } else {
        // بيانات تجريبية للسجل
        printHistory = [
            {
                id: 1,
                date: '2024-03-10T09:30:00',
                labelsPrinted: 12,
                printer: 'Label Printer (Zebra LP 2844)',
                user: 'Dr. Ahmed Hassan',
                samples: ['SAMP-2024-001', 'SAMP-2024-002']
            },
            {
                id: 2,
                date: '2024-03-10T11:15:00',
                labelsPrinted: 8,
                printer: 'Default Printer',
                user: 'Lab Tech Maria',
                samples: ['SAMP-2024-003', 'SAMP-2024-004']
            }
        ];
    }
}

/**
 * إظهار سجل الطباعة
 */
function showHistory() {
    const tbody = document.getElementById('historyTableBody');
    tbody.innerHTML = '';
    
    printHistory.forEach(entry => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${formatDateTime(entry.date)}</td>
            <td>${entry.labelsPrinted} labels</td>
            <td>${entry.printer}</td>
            <td>${entry.user}</td>
            <td>
                <button class="btn-icon" onclick="reprintFromHistory(${entry.id})" title="Reprint">
                    <i class="fas fa-print"></i>
                </button>
                <button class="btn-icon" onclick="deleteHistoryEntry(${entry.id})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    document.getElementById('historyModal').style.display = 'block';
}

/**
 * إعادة الطباعة من السجل
 */
function reprintFromHistory(entryId) {
    const entry = printHistory.find(e => e.id === entryId);
    if (!entry) return;
    
    // تحديد العينات من السجل
    selectedSamples.clear();
    entry.samples.forEach(sampleId => {
        selectedSamples.add(sampleId);
    });
    
    // تحديث الواجهة
    updateSelectionCount();
    document.querySelectorAll('.sample-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    selectedSamples.forEach(sampleId => {
        const card = document.getElementById(`sample-${sampleId}`);
        if (card) card.classList.add('selected');
    });
    
    // تعيين الطابعة
    document.getElementById('printerSelect').value = entry.printer;
    
    // إغلاق النافذة وفتح المعاينة
    closeHistory();
    showPrintPreview();
    
    showNotification(`Loading print job from history`, 'info');
}

/**
 * حذف مدخل من السجل
 */
function deleteHistoryEntry(entryId) {
    if (confirm('Are you sure you want to delete this history entry?')) {
        printHistory = printHistory.filter(e => e.id !== entryId);
        savePrintHistory();
        showHistory();
        showNotification('History entry deleted', 'success');
    }
}

/**
 * إغلاق سجل الطباعة
 */
function closeHistory() {
    document.getElementById('historyModal').style.display = 'none';
}

/**
 * مسح سجل الطباعة
 */
function clearHistory() {
    if (confirm('Are you sure you want to clear all print history?')) {
        printHistory = [];
        savePrintHistory();
        showHistory();
        showNotification('Print history cleared', 'success');
    }
}

/**
 * توليد الباركود
 */
function generateBarcodes() {
    showNotification('Generating barcodes...', 'info');
    
    // في تطبيق حقيقي، هنا سيتم توليد باركود جديد للعينات
    setTimeout(() => {
        showNotification('Barcodes generated successfully', 'success');
    }, 1000);
}

/**
 * حفظ قالب اللصاقة
 */
function saveLabelTemplate() {
    document.getElementById('saveTemplateModal').style.display = 'block';
}

/**
 * إغلاق نافذة حفظ القالب
 */
function closeSaveTemplate() {
    document.getElementById('saveTemplateModal').style.display = 'none';
    document.getElementById('templateName').value = '';
    document.getElementById('templateDescription').value = '';
}

/**
 * حفظ القالب
 */
function saveTemplateNow() {
    const name = document.getElementById('templateName').value.trim();
    const description = document.getElementById('templateDescription').value.trim();
    const setAsDefault = document.getElementById('setAsDefault').checked;
    
    if (!name) {
        showNotification('Please enter a template name', 'error');
        return;
    }
    
    // إنشاء كائن القالب
    const template = {
        id: Date.now(),
        name: name,
        description: description,
        type: currentLabelType,
        design: {
            templateId: currentTemplate,
            size: document.getElementById('labelSize').value,
            color: document.getElementById('labelColor').value,
            fontSize: document.getElementById('fontSize').value,
            barcodeType: document.getElementById('barcodeType').value,
            showPatientName: document.getElementById('showPatientName').checked,
            showCollectionTime: document.getElementById('showCollectionTime').checked,
            showTestName: document.getElementById('showTestName').checked,
            showWarningIcons: document.getElementById('showWarningIcons').checked
        },
        created: new Date().toISOString()
    };
    
    // حفظ في localStorage
    let savedTemplates = JSON.parse(localStorage.getItem('labelTemplates') || '[]');
    savedTemplates.push(template);
    localStorage.setItem('labelTemplates', JSON.stringify(savedTemplates));
    
    // إذا تم تعيينه كافتراضي
    if (setAsDefault) {
        localStorage.setItem('defaultLabelTemplate', JSON.stringify(template));
    }
    
    closeSaveTemplate();
    showNotification(`Template "${name}" saved successfully`, 'success');
}

/**
 * تصدير اللصاقات كـ PDF
 */
function exportLabelsPDF() {
    if (selectedSamples.size === 0) {
        showNotification('Please select samples to export', 'warning');
        return;
    }
    
    showNotification('Generating PDF file...', 'info');
    
    // محاكاة إنشاء PDF
    setTimeout(() => {
        const fileName = `labels-${new Date().toISOString().split('T')[0]}.pdf`;
        
        // إنشاء رابط تنزيل وهمي
        const link = document.createElement('a');
        link.href = '#';
        link.download = fileName;
        link.click();
        
        showNotification(`PDF exported as ${fileName}`, 'success');
    }, 1500);
}

/**
 * طباعة اختبارية
 */
function testPrint() {
    showNotification('Sending test page to printer...', 'info');
    
    setTimeout(() => {
        showNotification('Test page printed successfully', 'success');
    }, 1000);
}

/**
 * تحميل بيانات العينات
 */
function loadSampleData() {
    showNotification('Loading sample data...', 'info');
    
    setTimeout(() => {
        loadSamples();
        showNotification('Sample data loaded successfully', 'success');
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
        minute: '2-digit',
        hour12: true
    });
}

/**
 * إعداد مستمعي الأحداث
 */
function setupLabelEventListeners() {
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
                    showPrintPreview();
                    break;
                case 's':
                    e.preventDefault();
                    saveLabelTemplate();
                    break;
                case 'a':
                    e.preventDefault();
                    selectAllSamples();
                    break;
                case 'c':
                    e.preventDefault();
                    clearSelection();
                    break;
            }
        }
    });
}

// جعل الدوال متاحة عالمياً
window.selectTemplate = selectTemplate;
window.selectLabelType = selectLabelType;
window.updateLabelDesign = updateLabelDesign;
window.toggleSampleSelection = toggleSampleSelection;
window.selectAllSamples = selectAllSamples;
window.clearSelection = clearSelection;
window.previewSampleLabel = previewSampleLabel;
window.showPrintPreview = showPrintPreview;
window.closePrintPreview = closePrintPreview;
window.printFromPreview = printFromPreview;
window.printLabelsNow = printLabelsNow;
window.generateBarcodes = generateBarcodes;
window.saveLabelTemplate = saveLabelTemplate;
window.closeSaveTemplate = closeSaveTemplate;
window.saveTemplateNow = saveTemplateNow;
window.exportLabelsPDF = exportLabelsPDF;
window.testPrint = testPrint;
window.loadSampleData = loadSampleData;
window.showHistory = showHistory;
window.closeHistory = closeHistory;
window.clearHistory = clearHistory;
window.reprintFromHistory = reprintFromHistory;
window.deleteHistoryEntry = deleteHistoryEntry;