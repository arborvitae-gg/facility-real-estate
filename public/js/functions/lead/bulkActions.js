function toggleBulkActionsSection() {
    const selectedCount = document.querySelectorAll('.lead-checkbox:checked').length;
    const bulkActionsButton = document.getElementById('bulk-actions-btn');

    if (selectedCount > 0) {
        bulkActionsButton.disabled = false;
        bulkActionsButton.textContent = `${selectedCount} selected`;
    } else {
        bulkActionsButton.disabled = true;
        bulkActionsButton.textContent = 'Bulk Actions';
    }   
}

async function handleUpdateLead(leadId, newStatus) {
    const statusDropdown = document.querySelector(`.status-dropdown[data-lead-id="${leadId}"]`);
    const originalStatus = allLeads.find(lead => lead.id === leadId)?.status;

    // Optimistic UI update
    if (statusDropdown) {
        statusDropdown.value = newStatus;
    }
    
    try {
        await updateLead(leadId, newStatus);
        
        // Update local data
        const leadIndex = allLeads.findIndex(lead => lead.id === leadId);
        if (leadIndex !== -1) {
            allLeads[leadIndex].status = newStatus;
        }
        
    } catch (error) {
        // Revert on error
        if (statusDropdown && originalStatus) {
            statusDropdown.value = originalStatus;
        }
        alert('Failed to update status. Please try again.');
    }
}

async function handleDeleteLead(leadId) {
    if (!confirm('Are you sure you want to remove this lead from the campaign?')) {
        return;
    }
    
    try {
        await deleteLead(leadId);
        
        // Update frontend
        allLeads = allLeads.filter(lead => lead.id !== leadId);
        filterLeads();
        
    } catch (error) {
        alert('Failed to remove lead. Please try again.');
    }
}

function setupBulkActionsDropdown() {
    const dropdownElement = document.querySelector('#bulk-actions-btn').closest('.dropdown');
    const dropdownInstance = bootstrap.Dropdown.getInstance(dropdownElement) || 
                            new bootstrap.Dropdown(dropdownElement);

    // Bulk status update - using the template elements
    document.querySelectorAll('#bulk-actions-dropdown .mark-status-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const status = this.getAttribute('data-status');
            const selectedLeads = getSelectedLeadIds();
            
            if (selectedLeads.length === 0) return;
            
            if (confirm(`Update status to "${status}" for ${selectedLeads.length} lead(s)?`)) {
                // Close dropdown FIRST
                dropdownInstance.hide();
                
                // Then process actions
                selectedLeads.forEach(leadId => {
                    handleUpdateLead(leadId, status);
                });
                
                clearSelection();
            }
        });
    });

    // Bulk remove
    document.querySelector('#bulk-actions-dropdown .remove-listing-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        if (confirm(`Remove ${selectedLeads.length} lead(s) from campaign?`)) {
            // Close dropdown FIRST
            dropdownInstance.hide();
            
            // Then process actions
            selectedLeads.forEach(leadId => {
                handleDeleteLead(leadId);
            });
            
            clearSelection();
        }
    });

    // Bulk send email
    document.querySelector('#bulk-actions-dropdown .send-inquiry-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        // Close dropdown FIRST
        dropdownInstance.hide();
        
        // Add your send email logic here
        console.log(`Send email to ${selectedLeads.length} leads`);
        handleSendInquiry();
        
        // clearSelection();
    });
}

function setupRowActions() {
    // Single lead actions - for template-generated row actions
    document.getElementById('leads-table-body').addEventListener('click', function(e) {
        const leadId = e.target.closest('tr')?.getAttribute('data-lead-id');
        if (!leadId) return;

        // Mark status buttons from template
        if (e.target.classList.contains('mark-status-btn') || 
            e.target.closest('.mark-status-btn')) {
            e.preventDefault();
            const status = e.target.getAttribute('data-status') || 
                          e.target.closest('[data-status]').getAttribute('data-status');
            handleUpdateLead(leadId, status);
        }
        
        // Remove listing buttons from template
        if (e.target.classList.contains('remove-listing-btn') || 
            e.target.closest('.remove-listing-btn')) {
            e.preventDefault();
            const buttonLeadId = e.target.getAttribute('data-lead-id') || 
                               e.target.closest('[data-lead-id]').getAttribute('data-lead-id');
            handleDeleteLead(buttonLeadId);
        }

        // Send inquiry buttons from template
        if (e.target.classList.contains('send-inquiry-btn') || 
            e.target.closest('.send-inquiry-btn')) {
            e.preventDefault();
            // Add your send inquiry logic here
            console.log('Send inquiry for lead:', leadId);
            // showEmailDraftModal('sendInquiry');
            handleSendInquiry([leadId]); 
        }
    });

    // Status dropdown changes
    document.getElementById('leads-table-body').addEventListener('change', function(e) {
        if (e.target.classList.contains('status-dropdown')) {
            const leadId = e.target.getAttribute('data-lead-id');
            const newStatus = e.target.value;
            handleUpdateLead(leadId, newStatus);
        }
    });
}