async function saveDraftHandler() {
    const modal = document.getElementById('email-draft-modal');
    const draftId = modal.getAttribute('data-draft-id');
    
    const form = document.getElementById('email-draft-form');
    const subject = document.getElementById('draft-subject').value.trim();
    const body = document.getElementById('draft-body').value.trim();

    // Validate inputs
    if (!subject) {
        alert('Please enter a subject for the draft.');
        return;
    }

    if (!body) {
        alert('Please enter a body for the draft.');
        return;
    }

    if (!draftId) {
        alert('No draft selected for updating.');
        return;
    }

    // Show loading state on save button
    const saveBtn = document.getElementById('save-draft-btn');
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Saving...';
    saveBtn.disabled = true;

    try {
        await updateDraft(draftId, subject, body);
        
        // Show success feedback
        saveBtn.innerHTML = '<i class="bi bi-check-circle"></i> Saved!';
        saveBtn.classList.remove('btn-success');
        saveBtn.classList.add('btn-secondary');
        
        // Refresh the drafts list to show updated content
        setTimeout(async () => {
            await renderDrafts();
            
            // Reset button after short delay
            setTimeout(() => {
                saveBtn.innerHTML = originalText;
                saveBtn.classList.remove('btn-secondary');
                saveBtn.classList.add('btn-success');
                saveBtn.disabled = false;
            }, 1000);
        }, 500);
        
    } catch (error) {
        console.error('Error saving draft:', error);
        
        // Reset button on error
        saveBtn.innerHTML = originalText;
        saveBtn.disabled = false;
        
        alert('Failed to save draft. Please try again.');
    }
}