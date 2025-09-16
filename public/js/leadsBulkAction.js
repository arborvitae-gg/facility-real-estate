
// Global variable to store all leads for filtering
let allLeads = [];

// Modified getLeads function to store leads globally and render them
async function getLeads(campaign) {
    const tableBody = document.getElementById('leads-table-body');
    const noLeadsMessage = document.getElementById('no-leads-message');
    
    // Show loading state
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
        allLeads = leads; // Store leads globally for filtering
        
        // Render the leads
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

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-leads-input');
    searchInput.addEventListener('input', debounce(function() {
        filterLeads();
    }, 300));
}

// Status filter functionality
function setupStatusFilter() {
    const statusFilter = document.getElementById('status-filter');
    statusFilter.addEventListener('change', function() {
        filterLeads();
    });
}

// Filter leads based on search and status filters
function filterLeads() {
    const searchText = document.getElementById('search-leads-input').value.toLowerCase();
    const statusFilter = document.getElementById('status-filter').value;
    
    let filteredLeads = allLeads;
    
    // Apply search filter
    if (searchText) {
        filteredLeads = filteredLeads.filter(lead => 
            lead.address.toLowerCase().includes(searchText) || 
            (lead.broker_name && lead.broker_name.toLowerCase().includes(searchText))
        );
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
        filteredLeads = filteredLeads.filter(lead => lead.status === statusFilter);
    }
    
    renderLeads(filteredLeads);
}

// Update status for a single lead
async function updateLead(leadId, newStatus) {
    try {
        // Update UI immediately for better UX
        const statusDropdown = document.querySelector(`.status-dropdown[data-lead-id="${leadId}"]`);
        if (statusDropdown) {
            statusDropdown.value = newStatus;
        }
        
        // Send update to server
        const res = await fetch(`${UPDATE_LEAD}?lead_id=${leadId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        // Update global leads array
        const leadIndex = allLeads.findIndex(lead => lead.id === leadId);
        if (leadIndex !== -1) {
            allLeads[leadIndex].status = newStatus;
        }
        
    } catch (error) {
        console.error('Error updating lead status:', error);
        // Revert UI change on error
        const originalStatus = allLeads.find(lead => lead.id === leadId)?.status;
        const statusDropdown = document.querySelector(`.status-dropdown[data-lead-id="${leadId}"]`);
        if (statusDropdown && originalStatus) {
            statusDropdown.value = originalStatus;
        }
        alert('Failed to update status. Please try again.');
    }
}

// Remove lead from campaign
async function deleteLead(leadId) {
    if (!confirm('Are you sure you want to remove this lead from the campaign?')) {
        return;
    }
    
    try {
        // Send delete request to server
        const res = await fetch(`${DELETE_LEAD}?lead_id=${leadId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        // Remove from global leads array
        allLeads = allLeads.filter(lead => lead.id !== leadId);
        
        // Re-render leads
        filterLeads();
        
    } catch (error) {
        console.error('Error removing lead from campaign:', error);
        alert('Failed to remove lead. Please try again.');
    }
}

// Select all checkbox functionality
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

// Individual checkbox functionality
function setupIndividualCheckboxes() {
    // Use event delegation for dynamically created checkboxes
    document.getElementById('leads-table-body').addEventListener('change', function(e) {
        if (e.target.classList.contains('lead-checkbox')) {
            toggleBulkActionsSection();
            
            // Update select all checkbox state
            const allCheckboxes = document.querySelectorAll('.lead-checkbox');
            const selectedCheckboxes = document.querySelectorAll('.lead-checkbox:checked');
            document.getElementById('select-all-leads-checkbox').checked = 
                selectedCheckboxes.length > 0 && selectedCheckboxes.length === allCheckboxes.length;
        }
    });
}

// Toggle bulk actions section based on selected checkboxes
function toggleBulkActionsSection() {
    const selectedCount = document.querySelectorAll('.lead-checkbox:checked').length;
    const bulkActionsSection = document.getElementById('bulk-actions-section');
    const bulkActionsBtn = document.getElementById('bulk-actions-btn');
    
    if (selectedCount > 0) {
        bulkActionsSection.classList.add('active');
        bulkActionsBtn.disabled = false;
        document.getElementById('selected-count').textContent = selectedCount;
    } else {
        bulkActionsSection.classList.remove('active');
        bulkActionsBtn.disabled = true;
    }
}

// Bulk status update
function setupBulkStatusUpdate() {
    document.querySelectorAll('#bulk-actions-status a[data-status]').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const status = this.getAttribute('data-status');
            const selectedLeads = getSelectedLeadIds();
            
            if (selectedLeads.length === 0) return;
            
            if (confirm(`Update status to "${status}" for ${selectedLeads.length} lead(s)?`)) {
                selectedLeads.forEach(leadId => {
                    updateLead(leadId, status);
                });
                
                // Clear selection after update
                clearSelection();
            }
        });
    });
}

// Bulk remove leads
function setupBulkRemove() {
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
    
    // Bulk actions back button
    document.getElementById('status-back-btn').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('bulk-actions-main').style.display = 'block';
        document.getElementById('bulk-actions-status').style.display = 'none';
    });
    
    // Update status button in bulk actions
    document.getElementById('update-status-btn').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('bulk-actions-main').style.display = 'none';
        document.getElementById('bulk-actions-status').style.display = 'block';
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
        
        // Term
        const termCell = clone.querySelector('.row-term');
        termCell.textContent = lead.term === 'lease' ? 'Lease' : 'Sale';
        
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
                <option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
                <option value="Interested" ${lead.status === 'Interested' ? 'selected' : ''}>Interested</option>
                <option value="Accepted" ${lead.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                <option value="Skip" ${lead.status === 'Skip' ? 'selected' : ''}>Skip</option>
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
                            <i class="bi bi-trash me-1"></i> Remove from Campaign
                        </a>
                    </li>
                </ul>
            </div>
        `;
        
        tableBody.appendChild(clone);
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(tableBody.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Update bulk actions state
    toggleBulkActionsSection();
}
