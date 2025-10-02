function setupEventListeners() {
    
    setupSearch();
    setupTermFilter();
    setupStatusFilter();

    setupSelectAllCheckbox();
    setupIndividualCheckboxes();
    setupBulkActionsDropdown();
    
    // Individual mark status buttons
    document.getElementById('leads-table-body').addEventListener('click', function(e) {
        if (e.target.classList.contains('mark-status-btn')) {
            e.preventDefault();
            const leadId = e.target.closest('tr').getAttribute('data-lead-id');
            const newStatus = e.target.getAttribute('data-status');
            updateLead(leadId, newStatus);
        }
    });
    
    // Existing event listeners for status dropdown and remove buttons
    document.getElementById('leads-table-body').addEventListener('change', function(e) {
        if (e.target.classList.contains('status-dropdown')) {
            const leadId = e.target.getAttribute('data-lead-id');
            const newStatus = e.target.value;
            updateLead(leadId, newStatus);
        }
    });
   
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
