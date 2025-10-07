function initializeDraftModal() {
    // Get the form element
    const draftForm = document.getElementById('email-draft-form');
    
    // Revise with AI button toggle
    document.getElementById('toggle-ai-feedback-btn').addEventListener('click', function() {
        const feedbackSection = document.getElementById('ai-feedback-section');
        const isVisible = feedbackSection.style.display !== 'none';
        feedbackSection.style.display = isVisible ? 'none' : 'block';
    });
    
    // Save draft button
    document.getElementById('save-draft-btn').addEventListener('click', async function() {
        // e.preventDefault();
        await saveDraftHandler();
    });
    
    // Copy draft button
    document.getElementById('copy-draft-btn').addEventListener('click', function() {
        const subject = document.getElementById('draft-subject').value;
        const body = document.getElementById('draft-body').value;
        const textToCopy = `Subject: ${subject}\n\n${body}`;
        
        navigator.clipboard.writeText(textToCopy)
            .then(() => {
                const copyBtn = document.getElementById('copy-draft-btn');
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="bi bi-check-circle"></i> Copied!';
                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                }, 2000);
            })
            .catch(err => {
                console.error('Failed to copy text: ', err);
                alert('Failed to copy text to clipboard');
            });
    });
    
    // Revise draft button
    document.getElementById('revise-draft-btn').addEventListener('click', async function() {
        await reviseDraftHandler();
    });
    
    // Choice buttons for sendInquiry mode
    document.getElementById('email-new-draft-btn').addEventListener('click', function() {
        handleEmailChoice('new');
    });
    
    document.getElementById('email-existing-draft-btn').addEventListener('click', function() {
        handleEmailChoice('existing');
    });
    
    // Send playbook button
    document.getElementById('send-playbook-btn').addEventListener('click', function() {
        handleSendPlaybookClick();
    });
    
    // Cancel sender actions button
    document.getElementById('cancel-sender-btn').addEventListener('click', function() {
        handleCancelSender();
    });
    
    // Confirm send button
    document.getElementById('confirm-send-btn').addEventListener('click', function() {
        console.log('Confirm and Send button clicked');
        // Leave without functionality as requested
    });
}