function initializeLeadsPageEvents() {
    
    setupSearch();
    setupTermFilter();
    setupStatusFilter();

    setupSelectAllCheckbox();
    setupIndividualCheckboxes();
    setupBulkActionsDropdown();

    // View Email Draft button
    document.getElementById('open-draft-modal-btn').addEventListener('click', function() {
        if (currentDraft) {
            showEmailDraftModal(currentDraft);
        }
    });

    document.getElementById('bulk-send-email-btn').addEventListener('click', async function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();

        if (selectedLeads.length === 0) {
            alert('Please select at least one lead to send email to.');
            return;
        }

        if (!currentDraft) {
            alert('No email draft available for this campaign. Please create a draft first.');
            return;
        }

        // Use confirmation modal for sending emails
        const confirmed = await showConfirmationModal(
            `Send email to ${selectedLeads.length} selected lead(s)?`
        );
        
        if (confirmed) {
            await sendBulkEmails(selectedLeads, currentDraft);
        }
    });
    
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
