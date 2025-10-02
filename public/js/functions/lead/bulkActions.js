// function toggleBulkActionsSection() {
//     const selectedCount = document.querySelectorAll('.lead-checkbox:checked').length;
//     const filterSection = document.getElementById('filter-section');
//     const bulkActionsSection = document.getElementById('bulk-actions-section');

//     if (selectedCount > 0) {
//         bulkActionsSection.classList.add('active');
//         filterSection.classList.remove('active');
//         document.getElementById('selected-count').textContent = selectedCount;
//     } else {
//         bulkActionsSection.classList.remove('active');
//         filterSection.classList.add('active');
//     }
// }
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

function setupBulkActionsDropdown() {
    // Bulk status update
    document.querySelectorAll('.bulk-status-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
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

    // Bulk send email
    document.getElementById('bulk-send-email-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        // Add your send email logic here
        console.log(`Send email to ${selectedLeads.length} leads`);
        clearSelection();
    });

    // Bulk remove
    document.getElementById('bulk-remove-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        if (confirm(`Remove ${selectedLeads.length} lead(s) from campaign?`)) {
            selectedLeads.forEach(leadId => {
                deleteLead(leadId);
            });
            clearSelection();
        }
    });
}

function setupBulkStatusUpdate() {
    const statusButtons = document.querySelectorAll('#bulk-actions-section .bulk-action-btn');
    
    statusButtons.forEach(button => {
        if (button.id === 'bulk-send-email-btn' || button.id === 'bulk-remove-btn') return;
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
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
    document.getElementById('bulk-remove-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        if (confirm(`Remove ${selectedLeads.length} lead(s) from campaign?`)) {
            selectedLeads.forEach(leadId => {
                deleteLead(leadId);
            });

            clearSelection();
        }
    });
}

