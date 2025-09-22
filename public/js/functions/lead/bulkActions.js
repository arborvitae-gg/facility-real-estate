function toggleBulkActionsSection() {
    const selectedCount = document.querySelectorAll('.lead-checkbox:checked').length;
    const filterSection = document.getElementById('filter-section');
    const bulkActionsSection = document.getElementById('bulk-actions-section');

    if (selectedCount > 0) {
        bulkActionsSection.classList.add('active');
        filterSection.classList.remove('active');
        document.getElementById('selected-count').textContent = selectedCount;
    } else {
        bulkActionsSection.classList.remove('active');
        filterSection.classList.add('active');
    }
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

