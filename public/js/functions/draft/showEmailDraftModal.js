function showEmailDraftModal(draft = null) {
    const modalElement = document.getElementById('email-draft-modal');
    const modal = new bootstrap.Modal(modalElement);
    
    if (draft) {
        document.getElementById('draft-subject').value = draft.subject || '';
        document.getElementById('draft-body').value = draft.body || '';
        modalElement.setAttribute('data-draft-id', draft.id);
        document.getElementById('email-draft-modal-label').textContent = 'Edit Email Draft';
        
        currentDraft = draft;
    } else {
        document.getElementById('draft-subject').value = '';
        document.getElementById('draft-body').value = '';
        modalElement.removeAttribute('data-draft-id');
        document.getElementById('email-draft-modal-label').textContent = 'Email Draft';
    }
    
    // Hide AI feedback section when modal opens
    document.getElementById('ai-feedback-section').style.display = 'none';
    document.getElementById('ai-feedback').value = '';
    
    modal.show();
}