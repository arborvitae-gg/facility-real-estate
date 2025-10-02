async function reviseDraftHandler() {
    const subject = document.getElementById('draft-subject').value.trim();
    const body = document.getElementById('draft-body').value.trim();
    const instructions = document.getElementById('ai-feedback').value.trim();

    // Validate inputs
    if (!subject && !body) {
        alert('Please enter both subject and body for the draft.');
        return;
    }

    if (!instructions) {
        alert('Please provide revision instructions for the AI.');
        return;
    }

    // Show loading state on revise button
    const reviseBtn = document.getElementById('revise-draft-btn');
    const btnText = reviseBtn.querySelector('.btn-text');
    const spinner = reviseBtn.querySelector('.spinner-border');
    
    btnText.textContent = 'Revising...';
    spinner.style.display = 'inline-block';
    reviseBtn.disabled = true;

    try {
        // Call AI revision function
        const response = await reviseDraftWithAI(subject, body, instructions);
        const revisedDraft = Array.isArray(response) ? response[0] : response;

        if (revisedDraft && revisedDraft.output) {
        document.getElementById('draft-subject').value = revisedDraft.output.revised_subject;
        document.getElementById('draft-body').value = revisedDraft.output.revised_body;
    }

        // Update the textboxes with revised content
        // if (revisedDraft.subject) {
        //     document.getElementById('draft-subject').value = revisedDraft.output.revised_subject;
        // }
        
        // if (revisedDraft.body) {
        //     document.getElementById('draft-body').value = revisedDraft.output.revised_body;
        // }
        
        // Show success message
        // showToast('Draft revised successfully!', 'success');
        
    } catch (error) {
        console.error('Error revising draft:', error);
        alert('Failed to revise draft with AI. Please try again.');
    } finally {
        // Reset button state
        btnText.textContent = 'Revise Draft';
        spinner.style.display = 'none';
        reviseBtn.disabled = false;
    }
}
