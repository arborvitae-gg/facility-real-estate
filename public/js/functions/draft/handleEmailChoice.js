function handleEmailChoice(choice) {
    const emailChoice = document.getElementById('email-choice');
    const emailForm = document.getElementById('email-form');
    const draftSelectorContainer = document.getElementById('draft-selector-container');
    const sendPlaybookBtn = document.getElementById('send-playbook-btn');
    
    emailChoice.style.display = 'none';
    emailForm.style.display = 'block';
    sendPlaybookBtn.style.display = 'inline-block';
    
    if (choice === 'new') {
        draftSelectorContainer.style.display = 'none';
    } else {
        draftSelectorContainer.style.display = 'block';
        loadDraftsIntoSelector();
    }
}