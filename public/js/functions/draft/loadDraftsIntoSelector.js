async function loadDraftsIntoSelector() {
    const selector = document.getElementById('existing-draft-selector');
    selector.innerHTML = '<option selected disabled>Loading drafts...</option>';
    
    try {
        const drafts = await getDrafts();
        selector.innerHTML = '';
        
        // Add default unselectable option
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = '-- Select a draft --';
        defaultOption.selected = true;
        defaultOption.disabled = true;
        selector.appendChild(defaultOption);
        
        if (drafts.length === 0) {
            selector.innerHTML = '<option disabled>No drafts found</option>';
            return;
        }
        
        drafts.forEach(draft => {
            const option = document.createElement('option');
            option.value = draft.id;
            option.textContent = draft.subject;
            selector.appendChild(option);
        });
        
        // Add change event to load selected draft
        selector.addEventListener('change', function() {
            if (this.value === '') return; // Skip if default option
            
            const selectedDraft = drafts.find(d => d.id == this.value);
            if (selectedDraft) {
                document.getElementById('draft-subject').value = selectedDraft.subject || '';
                document.getElementById('draft-body').value = selectedDraft.body || '';
                document.getElementById('email-draft-modal').setAttribute('data-draft-id', selectedDraft.id);
            }
        });
        
    } catch (error) {
        console.error('Error loading drafts:', error);
        selector.innerHTML = '<option disabled>Error loading drafts</option>';
    }
}