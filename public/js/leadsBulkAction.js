let allLeads = [];

async function getLeads(campaign) {
    const tableBody = document.getElementById('leads-table-body');
    const noLeadsMessage = document.getElementById('no-leads-message');
    
    showLoading(tableBody, 'Loading leads...');
    noLeadsMessage.style.display = 'none';

    showView(`leadsTable`);
    
    try {
        document.getElementById('results-title-text').textContent = `Leads for ${campaign.name}`;
        document.getElementById('results-date').textContent = `As of ${new Date().toLocaleDateString()}`;
        
        const res = await fetch(`${GET_LEADS}?campaign_id=${campaign.id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const leads = await res.json();
        allLeads = leads;
        
        renderLeads(leads);
        setupEventListeners();
        
        return leads;
        
    } catch (error) {
        console.error('Error fetching leads:', error);
        tableBody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center text-danger py-4">
                    <i class="bi bi-exclamation-triangle"></i> Failed to load leads. Please try again.
                </td>
            </tr>
        `;
    }
}

function setupSearch() {
    const searchInput = document.getElementById('search-leads-input');
    searchInput.addEventListener('input', debounce(function() {
        filterLeads();
    }, 300));
}

function setupTermFilter() {
    const termFilter = document.getElementById('term-filter');
    termFilter.addEventListener('change', function() {
        filterLeads();
    });
}

function setupStatusFilter() {
    const statusFilter = document.getElementById('status-filter');
    statusFilter.addEventListener('change', function() {
        filterLeads();
    });
}

function filterLeads() {
    const searchText = document.getElementById('search-leads-input').value.toLowerCase();
    const termFilter = document.getElementById('term-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    
    let filteredLeads = allLeads;
    
    if (searchText) {
        filteredLeads = filteredLeads.filter(lead => 
            lead.address.toLowerCase().includes(searchText) || 
            (lead.broker_name && lead.broker_name.toLowerCase().includes(searchText))
        );
    }

    if (termFilter !== 'all-terms') {
        filteredLeads = filteredLeads.filter(lead => lead.term === termFilter);
    }
    
    if (statusFilter !== 'all-status') {
        filteredLeads = filteredLeads.filter(lead => lead.status === statusFilter);
    }
    
    renderLeads(filteredLeads);
}

async function updateLead(leadId, newStatus) {
    try {
        const statusDropdown = document.querySelector(`.status-dropdown[data-lead-id="${leadId}"]`);
        if (statusDropdown) {
            statusDropdown.value = newStatus;
        }
        
        const res = await fetch(`${UPDATE_LEAD}?lead_id=${leadId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const leadIndex = allLeads.findIndex(lead => lead.id === leadId);
        if (leadIndex !== -1) {
            allLeads[leadIndex].status = newStatus;
        }
        
    } catch (error) {
        console.error('Error updating lead status:', error);
        const originalStatus = allLeads.find(lead => lead.id === leadId)?.status;
        const statusDropdown = document.querySelector(`.status-dropdown[data-lead-id="${leadId}"]`);

        if (statusDropdown && originalStatus) {
            statusDropdown.value = originalStatus;
        }
        alert('Failed to update status. Please try again.');
    }
}

async function deleteLead(leadId) {
    if (!confirm('Are you sure you want to remove this lead from the campaign?')) {
        return;
    }
    
    try {
        const res = await fetch(`${DELETE_LEAD}?lead_id=${leadId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        allLeads = allLeads.filter(lead => lead.id !== leadId);
        
        filterLeads();
        
    } catch (error) {
        console.error('Error removing lead from campaign:', error);
        alert('Failed to remove lead. Please try again.');
    }
}

function setupSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById('select-all-leads-checkbox');
    selectAllCheckbox.addEventListener('change', function() {
        const isChecked = this.checked;
        document.querySelectorAll('.lead-checkbox').forEach(checkbox => {
            checkbox.checked = isChecked;
        });
        toggleBulkActionsSection();
    });
}

function setupIndividualCheckboxes() {
    document.getElementById('leads-table-body').addEventListener('change', function(e) {
        if (e.target.classList.contains('lead-checkbox')) {
            toggleBulkActionsSection();
            
            const allCheckboxes = document.querySelectorAll('.lead-checkbox');
            const selectedCheckboxes = document.querySelectorAll('.lead-checkbox:checked');
            document.getElementById('select-all-leads-checkbox').checked = 
                selectedCheckboxes.length > 0 && selectedCheckboxes.length === allCheckboxes.length;
        }
    });
}

function toggleBulkActionsSection() {
    const selectedCount = document.querySelectorAll('.lead-checkbox:checked').length;
    const filterSection = document.getElementById('filter-section');
    const bulkActionsSection = document.getElementById('bulk-actions-section');

    // const bulkActionsBtn = document.getElementById('bulk-actions-btn');
    
    if (selectedCount > 0) {
        bulkActionsSection.classList.add('active');
        filterSection.classList.remove('active');
        // bulkActionsBtn.disabled = false;
        document.getElementById('selected-count').textContent = selectedCount;
    } else {
        bulkActionsSection.classList.remove('active');
        filterSection.classList.add('active');
        // bulkActionsBtn.disabled = true;
    }
}

// function setupBulkStatusUpdate() {
//     document.querySelectorAll('#bulk-actions-status a[data-status]').forEach(item => {
//         item.addEventListener('click', function(e) {
//             e.preventDefault();
//             const status = this.getAttribute('data-status');
//             const selectedLeads = getSelectedLeadIds();
            
//             if (selectedLeads.length === 0) return;
            
//             if (confirm(`Update status to "${status}" for ${selectedLeads.length} lead(s)?`)) {
//                 selectedLeads.forEach(leadId => {
//                     updateLead(leadId, status);
//                 });
                
//                 clearSelection();
//             }
//         });
//     });
// }
function setupBulkStatusUpdate() {
    // Get all the new status buttons
    const statusButtons = document.querySelectorAll('#bulk-actions-section .bulk-action-btn');
    
    statusButtons.forEach(button => {
        // Skip non-status buttons (send email and delete)
        if (button.id === 'bulk-send-email-btn' || button.id === 'bulk-remove-btn') return;
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Extract status from button text
            const status = this.getAttribute('data-status');
            const selectedLeads = getSelectedLeadIds();
            
            if (selectedLeads.length === 0) return;
            
            if (confirm(`Update status to "${status}" for ${selectedLeads.length} lead(s)?`)) {
                selectedLeads.forEach(leadId => {
                    updateLead(leadId, status);
                });
                
                clearSelection();
            }
        });
    });
}

function setupBulkRemove() {
    // The new delete button has the same ID, but is in a different location
    document.getElementById('bulk-remove-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        if (confirm(`Remove ${selectedLeads.length} lead(s) from campaign?`)) {
            selectedLeads.forEach(leadId => {
                deleteLead(leadId);
            });
            
            // Clear selection after removal
            clearSelection();
        }
    });
}
// function setupBulkRemove() {
//     document.getElementById('bulk-remove-btn').addEventListener('click', function(e) {
//         e.preventDefault();
//         const selectedLeads = getSelectedLeadIds();
        
//         if (selectedLeads.length === 0) return;
        
//         if (confirm(`Remove ${selectedLeads.length} lead(s) from campaign?`)) {
//             selectedLeads.forEach(leadId => {
//                 deleteLead(leadId);
//             });
            
//             // Clear selection after removal
//             clearSelection();
//         }
//     });
// }

// Get selected lead IDs
function getSelectedLeadIds() {
    const selectedCheckboxes = document.querySelectorAll('.lead-checkbox:checked');
    return Array.from(selectedCheckboxes).map(checkbox => checkbox.getAttribute('data-lead-id'));
}

// Clear selection
function clearSelection() {
    document.getElementById('select-all-leads-checkbox').checked = false;
    document.querySelectorAll('.lead-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });
    toggleBulkActionsSection();
}

// Debounce function for search input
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

// Setup all event listeners
function setupEventListeners() {
    setupSearch();
    setupTermFilter();
    setupStatusFilter();
    setupSelectAllCheckbox();
    setupIndividualCheckboxes();
    setupBulkStatusUpdate();
    setupBulkRemove();
    
    // Status dropdown change events
    document.getElementById('leads-table-body').addEventListener('change', function(e) {
        if (e.target.classList.contains('status-dropdown')) {
            const leadId = e.target.getAttribute('data-lead-id');
            const newStatus = e.target.value;
            updateLead(leadId, newStatus);
        }
    });
    
    // Remove button click events
    document.getElementById('leads-table-body').addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-listing-btn') || 
            e.target.closest('.remove-listing-btn')) {
            e.preventDefault();
            const leadId = e.target.getAttribute('data-lead-id') || 
                           e.target.closest('[data-lead-id]').getAttribute('data-lead-id');
            deleteLead(leadId);
        }
    });
}

// Modified renderLeads function with proper checkbox and status dropdown
function renderLeads(leads) {
    const tableBody = document.getElementById('leads-table-body');
    const noLeadsMessage = document.getElementById('no-leads-message');
    const template = document.getElementById('lead-row-template');
    
    // Clear existing content
    tableBody.innerHTML = '';
    
    if (!leads || leads.length === 0) {
        noLeadsMessage.style.display = 'block';
        return;
    }
    
    noLeadsMessage.style.display = 'none';
    
    leads.forEach(lead => {
        const clone = template.content.cloneNode(true);
        const row = clone.querySelector('tr');
        
        // Set data attribute for lead ID
        row.setAttribute('data-lead-id', lead.id);
        
        // Fill in the data
        // Checkbox for row selection
        const checkbox = clone.querySelector('.lead-checkbox');
        checkbox.setAttribute('data-lead-id', lead.id);

        // Term
        const termCell = clone.querySelector('.row-term');
        termCell.textContent = lead.term === 'lease' ? 'Lease' : 'Sale';
        
        // Address (clickable)
        const addressCell = clone.querySelector('.row-address');
        addressCell.innerHTML = `
            <a href="https://www.loopnet.com/listing/${lead.loopnet_listing_id}/" 
               target="_blank" class="text-decoration-none">
                ${lead.address}
            </a>
        `;
        
        // SF (right-aligned)
        const sfCell = clone.querySelector('.row-sf');
        sfCell.textContent = formatSF(lead);
        sfCell.classList.add('text-end');
        
        // Ceiling height
        const ceilingCell = clone.querySelector('.row-ceiling');
        ceilingCell.textContent = formatCeiling(lead.ceiling_height);
        
        // Price (right-aligned)
        const priceCell = clone.querySelector('.row-price');
        priceCell.textContent = formatPrice(lead);
        priceCell.classList.add('text-end');
        
        // Broker/Contact
        const brokerCell = clone.querySelector('.row-broker');
        brokerCell.textContent = lead.broker_name || '—';
        
        // Email (with truncation and tooltip)
        const emailCell = clone.querySelector('.row-email');
        if (lead.broker_email) {
            emailCell.innerHTML = `
                <span class="d-inline-block text-truncate" style="max-width: 120px;" 
                      data-bs-toggle="tooltip" title="${lead.broker_email}">
                    ${lead.broker_email}
                </span>
            `;
        } else {
            emailCell.textContent = '—';
        }
        
        // Phone (with truncation and tooltip)
        const phoneCell = clone.querySelector('.row-phone');
        if (lead.broker_phone) {
            phoneCell.innerHTML = `
                <span class="d-inline-block text-truncate" style="max-width: 100px;" 
                      data-bs-toggle="tooltip" title="${lead.broker_phone}">
                    ${lead.broker_phone}
                </span>
            `;
        } else {
            phoneCell.textContent = '—';
        }
        
        // Date Found
        const dateCell = clone.querySelector('.row-date');
        dateCell.textContent = formatDate(lead.created_at);
        
        // Status (dropdown)
        const statusCell = clone.querySelector('.row-status');
        statusCell.innerHTML = `
            <select class="form-select form-select-sm status-dropdown" data-lead-id="${lead.id}">
            //  <option style="display: none;" value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                <option value="Inquired" ${lead.status === 'Inquired' ? 'selected' : ''}>Inquired</option>
                <option value="Interested" ${lead.status === 'Interested' ? 'selected' : ''}>Interested</option>
                <option value="Not a fit" ${lead.status === 'Not a fit' ? 'selected' : ''}>Not a fit</option>
                <option value="Archived" ${lead.status === 'Archived' ? 'selected' : ''}>Archived</option>
            </select>
        `;
        
        // Actions (kebab menu)
        const actionsCell = clone.querySelector('.row-actions');
        actionsCell.innerHTML = `
            <div class="dropdown">
                <button class="btn btn-sm btn-outline-secondary dropdown-toggle" type="button" 
                        data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="bi bi-three-dots-vertical"></i>
                </button>
                <ul class="dropdown-menu">
                    <li>
                        <a class="dropdown-item view-listing-btn" 
                           href="https://www.loopnet.com/listing/${lead.loopnet_listing_id}/" 
                           target="_blank">
                            <i class="bi bi-eye me-1"></i> View Listing
                        </a>
                    </li>
                    <li><a class="dropdown-item edit-listing-btn" href="#">
                        <i class="bi bi-pencil me-1"></i> Edit Listing
                    </a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li>
                        <a class="dropdown-item text-danger remove-listing-btn" href="#" 
                           data-lead-id="${lead.id}">
                            <i class="bi bi-trash me-1"></i> Delete Lead
                        </a>
                    </li>
                </ul>
            </div>
        `;
        
        tableBody.appendChild(clone);
    });
    
    // Initialize tooltips
    // const tooltipTriggerList = [].slice.call(tableBody.querySelectorAll('[data-bs-toggle="tooltip"]'));
    // tooltipTriggerList.map(function (tooltipTriggerEl) {
    //     return new bootstrap.Tooltip(tooltipTriggerEl);
    // });   
}
