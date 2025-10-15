// function setupModalForMode(mode, draft = null) {
//     const emailChoice = document.getElementById('email-choice');
//     const emailForm = document.getElementById('email-form');
//     const draftSelectorContainer = document.getElementById('draft-selector-container');
//     const recipientsContainer = document.getElementById('recipients-container');
//     const copyDraftBtn = document.getElementById('copy-draft-btn');
//     const saveDraftBtn = document.getElementById('save-draft-btn');
//     const sendPlaybookBtn = document.getElementById('send-playbook-btn');
//     const cancelSenderBtn = document.getElementById('cancel-sender-btn');
//     const confirmSendBtn = document.getElementById('confirm-send-btn');
    
//     // Reset all displays first
//     emailChoice.style.display = 'none';
//     emailForm.style.display = 'none';
//     draftSelectorContainer.style.display = 'none';
//     recipientsContainer.style.display = 'none';
//     copyDraftBtn.style.display = 'none';
//     saveDraftBtn.style.display = 'none';
//     sendPlaybookBtn.style.display = 'none';
//     cancelSenderBtn.style.display = 'none';
//     confirmSendBtn.style.display = 'none';
    
//     // Set up based on mode
//     switch(mode) {
//         case 'myDrafts':
//             // For email draft cards
//             emailForm.style.display = 'block';
//             copyDraftBtn.style.display = 'inline-block';
//             saveDraftBtn.style.display = 'inline-block';
            
//             // Set form values if draft is provided
//             if (draft) {
//                 document.getElementById('draft-subject').value = draft.subject || '';
//                 document.getElementById('draft-body').value = draft.body || '';
//                 document.getElementById('email-draft-modal').setAttribute('data-draft-id', draft.id);
//                 document.getElementById('email-draft-modal-label').textContent = 'Edit Email Draft';
//             }
//             break;
            
//         case 'viewDrafts':
//             // For View Email Drafts button
//             emailForm.style.display = 'block';
//             draftSelectorContainer.style.display = 'block';
//             copyDraftBtn.style.display = 'inline-block';
//             saveDraftBtn.style.display = 'inline-block';
            
//             // Load drafts into selector
//             loadDraftsIntoSelector();
//             break;
            
//         case 'sendInquiry':
//             // For send inquiry button
//             recipientsContainer.style.display = 'block';
//             emailChoice.style.display = 'block';
//             break;
//     }
// }

// Updated setupModalForMode to handle recipients
function setupModalForMode(mode, draft = null) {
    const emailChoice = document.getElementById('email-choice');
    const emailForm = document.getElementById('email-form');
    const draftSelectorContainer = document.getElementById('draft-selector-container');
    const recipientsContainer = document.getElementById('recipients-container');
    const copyDraftBtn = document.getElementById('copy-draft-btn');
    const saveDraftBtn = document.getElementById('save-draft-btn');
    const sendPlaybookBtn = document.getElementById('send-playbook-btn');
    const cancelSenderBtn = document.getElementById('cancel-sender-btn');
    const confirmSendBtn = document.getElementById('confirm-send-btn');
    
    // Reset all displays first
    emailChoice.style.display = 'none';
    emailForm.style.display = 'none';
    draftSelectorContainer.style.display = 'none';
    recipientsContainer.style.display = 'none';
    copyDraftBtn.style.display = 'none';
    saveDraftBtn.style.display = 'none';
    sendPlaybookBtn.style.display = 'none';
    cancelSenderBtn.style.display = 'none';
    confirmSendBtn.style.display = 'none';
    
    // Change Confirm and Send to submit button for sendInquiry mode
    if (mode === 'sendInquiry') {
        confirmSendBtn.type = 'submit';
        confirmSendBtn.setAttribute('form', 'email-draft-form');
    } else {
        confirmSendBtn.type = 'button';
        confirmSendBtn.removeAttribute('form');
    }
    
    // Set up based on mode
    switch(mode) {
        case 'myDrafts':
            emailForm.style.display = 'block';
            copyDraftBtn.style.display = 'inline-block';
            saveDraftBtn.style.display = 'inline-block';
            
            if (draft) {
                document.getElementById('draft-subject').value = draft.subject || '';
                document.getElementById('draft-body').value = draft.body || '';
                document.getElementById('email-draft-modal').setAttribute('data-draft-id', draft.id);
                document.getElementById('email-draft-modal-label').textContent = 'Edit Email Draft';
            }
            break;
            
        case 'viewDrafts':
            emailForm.style.display = 'block';
            draftSelectorContainer.style.display = 'block';
            copyDraftBtn.style.display = 'inline-block';
            saveDraftBtn.style.display = 'inline-block';
            
            loadDraftsIntoSelector();
            break;
            
        case 'sendInquiry':
            recipientsContainer.style.display = 'block';
            emailChoice.style.display = 'block';
            loadCakemailSendersIntoSelector();
            break;
    }
}