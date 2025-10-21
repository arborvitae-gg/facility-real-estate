// function showEmailDraftModal(mode, draft = null) {
//     const modalElement = document.getElementById('email-draft-modal');
//     const form = document.getElementById('email-draft-form');
//     const modal = new bootstrap.Modal(modalElement);
    
//     // Set up modal based on mode
//     setupModalForMode(mode, draft);
    
//     // Hide AI feedback section when modal opens
//     document.getElementById('ai-feedback-section').style.display = 'none';
    
//     modal.show();
// }

function showEmailDraftModal(mode, draft = null, recipients = []) {
    const modalElement = document.getElementById('email-draft-modal');
    const form = document.getElementById('email-draft-form');
    const modal = new bootstrap.Modal(modalElement);
    
    // Initialize recipients
    currentRecipients = recipients;
    
    // Set up modal based on mode
    setupModalForMode(mode, draft);
    
    // If recipients provided, render them as pills
    if (recipients.length > 0) {
        renderRecipientPills();
    }
    
    // Hide AI feedback section when modal opens
    document.getElementById('ai-feedback-section').style.display = 'none';
    
    modal.show();
}