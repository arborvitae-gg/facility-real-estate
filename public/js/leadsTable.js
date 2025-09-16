async function getLeads(campaign) {
    try {
        document.getElementById('results-title-text').textContent = `Leads for ${campaign.name}`;
        document.getElementById('results-date').textContent = `As of ${new Date().toLocaleDateString()}`; // recheck atr a later date
        
        const res = await fetch(`${GET_LEADS}?campaign_id=${campaign.id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const leads = await res.json();
        renderLeadsTable(leads);
        return leads;
        
    } catch (error) {
        console.error('Error fetching leads:', error);
        document.getElementById('leads-table-body').innerHTML = `
            <tr>
                <td colspan="11" class="text-center text-danger py-4">
                    <i class="bi bi-exclamation-triangle"></i> Failed to load leads. Please try again.
                </td>
            </tr>
        `;
    }
}

// Update lead status via API
async function updateLeadStatus(leadId, status) {
    try {
        const res = await fetch(UPDATE_LEAD_STATUS, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lead_id: leadId, status })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return await res.json();
    } catch (error) {
        console.error('Error updating lead status:', error);
        throw error;
    }
}

// Delete leads via API
async function deleteLeads(leadIds) {
    try {
        const res = await fetch(DELETE_LEADS, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lead_ids: leadIds })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return await res.json();
    } catch (error) {
        console.error('Error deleting leads:', error);
        throw error;
    }
}

// Render leads table
function renderLeadsTable(leads) {
    const tbody = document.getElementById('leads-table-body');
    
    if (!leads || leads.length === 0) {
        tbody.innerHTML = '';
        document.getElementById('no-leads-message').style.display = 'block';
        return;
    }
    
    document.getElementById('no-leads-message').style.display = 'none';
    
    let tableHTML = '';
    
    leads.forEach(lead => {
        tableHTML += `
            <tr data-lead-id="${lead.id}">
                <td class="px-3"><input type="checkbox" class="form-check-input lead-checkbox" data-lead-id="${lead.id}"></td>
                <td>
                    <a href="https://www.loopnet.com/listing/${lead.loopnet_listing_id}/" target="_blank" class="text-primary">
                        ${lead.address}
                    </a>
                </td>
                <td class="text-end">${formatSf(lead)}</td>
                <td>${formatCeiling(lead.ceiling_height)}</td>
                <td class="text-end">${formatPrice(lead)}</td>
                <td>${lead.term.charAt(0).toUpperCase() + lead.term.slice(1)}</td>
                <td>${lead.broker_name}</td>
                <td>${lead.broker_email}</td>
                <td>${lead.broker_phone}</td>
                <td>${formatDate(lead.created_at)}</td>
                <td>
                    <select class="form-select form-select-sm status-select" data-lead-id="${lead.id}">
                        <option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                        <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
                        <option value="Interested" ${lead.status === 'Interested' ? 'selected' : ''}>Interested</option>
                        <option value="Accepted" ${lead.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                        <option value="Skip" ${lead.status === 'Skip' ? 'selected' : ''}>Skip</option>
                    </select>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = tableHTML;
    
    // Add event listeners to checkboxes
    document.querySelectorAll('.lead-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', updateBulkActionsState);
    });
    
    // Add event listeners to status selects
    document.querySelectorAll('.status-select').forEach(select => {
        select.addEventListener('change', handleStatusChange);
    });

    showView('leadsTable');
}

// Handle individual status change
async function handleStatusChange(event) {
    const leadId = event.target.getAttribute('data-lead-id');
    const newStatus = event.target.value;
    
    try {
        // Show loading state
        event.target.disabled = true;
        const originalValue = event.target.value;
        
        // Update via API
        await updateLeadStatus(leadId, newStatus);
        
        // Restore interactivity
        event.target.disabled = false;
        
        // Show success feedback
        event.target.classList.add('bg-success', 'text-white');
        setTimeout(() => {
            event.target.classList.remove('bg-success', 'text-white');
        }, 1000);
        
    } catch (error) {
        // Revert on error
        event.target.value = originalValue;
        event.target.disabled = false;
        
        // Show error feedback
        event.target.classList.add('bg-danger', 'text-white');
        setTimeout(() => {
            event.target.classList.remove('bg-danger', 'text-white');
        }, 1000);
        
        alert('Failed to update status. Please try again.');
    }
}

// Filter leads based on search and status
function filterLeads(leads) {
    const searchText = document.getElementById('search-leads-input').value.toLowerCase();
    const statusFilter = document.getElementById('status-filter').value;
    
    return leads.filter(lead => {
        const matchesSearch = searchText === '' || 
            lead.address.toLowerCase().includes(searchText) || 
            lead.broker_name.toLowerCase().includes(searchText);
        
        const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });
}

// Update bulk actions button state
function updateBulkActionsState() {
    const selectedCount = document.querySelectorAll('.lead-checkbox:checked').length;
    const bulkActionsBtn = document.getElementById('bulk-actions-btn');
    bulkActionsBtn.disabled = selectedCount === 0;
    
    if (selectedCount > 0) {
        bulkActionsBtn.textContent = `Bulk Actions (${selectedCount})`;
    } else {
        bulkActionsBtn.textContent = 'Bulk Actions';
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap components
    const statusUpdateModal = new bootstrap.Modal(document.getElementById('statusUpdateModal'));
    
    // Fetch leads on page load
    getLeads(campaign);
    
    // Search functionality
    document.getElementById('search-leads-input').addEventListener('input', function() {
        // In a real implementation, you would filter the existing leads
        console.log('Search:', this.value);
    });
    
    // Filter functionality
    document.getElementById('status-filter').addEventListener('change', function() {
        // In a real implementation, you would filter the existing leads
        console.log('Status filter:', this.value);
    });
    
    // Select all functionality
    document.getElementById('select-all-leads-checkbox').addEventListener('change', function() {
        const isChecked = this.checked;
        document.querySelectorAll('.lead-checkbox').forEach(checkbox => {
            checkbox.checked = isChecked;
        });
        updateBulkActionsState();
    });
    
    // Bulk status update
    document.querySelectorAll('[data-status]').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const status = this.getAttribute('data-status');
            const selectedIds = Array.from(document.querySelectorAll('.lead-checkbox:checked'))
                .map(checkbox => checkbox.getAttribute('data-lead-id'));
            
            if (selectedIds.length === 0) return;
            
            // Update status for selected leads via API
            selectedIds.forEach(async leadId => {
                try {
                    await updateLeadStatus(leadId, status);
                    // Update UI
                    document.querySelector(`.status-select[data-lead-id="${leadId}"]`).value = status;
                } catch (error) {
                    console.error(`Failed to update lead ${leadId}:`, error);
                }
            });
            
            // Reset bulk actions UI
            document.getElementById('bulk-actions-status').style.display = 'none';
            document.getElementById('bulk-actions-main').style.display = 'block';
            document.getElementById('select-all-leads-checkbox').checked = false;
            updateBulkActionsState();
        });
    });
    
    // Toggle bulk status actions
    document.getElementById('update-status-btn').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('bulk-actions-main').style.display = 'none';
        document.getElementById('bulk-actions-status').style.display = 'block';
    });
    
    document.getElementById('status-back-btn').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('bulk-actions-status').style.display = 'none';
        document.getElementById('bulk-actions-main').style.display = 'block';
    });
    
    // Bulk remove functionality
    document.getElementById('bulk-remove-btn').addEventListener('click', async function(e) {
        e.preventDefault();
        const selectedIds = Array.from(document.querySelectorAll('.lead-checkbox:checked'))
            .map(checkbox => checkbox.getAttribute('data-lead-id'));
        
        if (selectedIds.length === 0) return;
        
        if (confirm(`Are you sure you want to remove ${selectedIds.length} lead(s) from this campaign?`)) {
            try {
                await deleteLeads(selectedIds);
                
                // Remove from UI
                selectedIds.forEach(leadId => {
                    document.querySelector(`tr[data-lead-id="${leadId}"]`).remove();
                });
                
                // Show message if no leads left
                if (document.querySelectorAll('.lead-checkbox').length === 0) {
                    document.getElementById('no-leads-message').style.display = 'block';
                }
                
                // Reset selection
                document.getElementById('select-all-leads-checkbox').checked = false;
                updateBulkActionsState();
                
            } catch (error) {
                alert('Failed to remove leads. Please try again.');
            }
        }
    });
});