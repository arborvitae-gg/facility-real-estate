function initializeBulkActionsDropdown() {
    const bulkActionsDropdown = document.getElementById('bulk-actions-dropdown');
    const actionsTemplate = document.getElementById('actions-dropdown-template');
    const actionsClone = actionsTemplate.content.cloneNode(true);
    
    // Add bulk-specific classes to distinguish from row actions
    const dropdownMenu = actionsClone.querySelector('.dropdown-menu');
    dropdownMenu.classList.add('bulk-actions-menu');
    
    // Update button texts for bulk context
    const markStatusButtons = actionsClone.querySelectorAll('.mark-status-btn');
    markStatusButtons.forEach(btn => {
        const originalText = btn.textContent;
        btn.textContent = originalText.replace('Mark as', 'Mark selected as');
    });
    
    const removeButton = actionsClone.querySelector('.remove-listing-btn');
    removeButton.textContent = ' Delete selected';
    
    const sendInquiryButton = actionsClone.querySelector('.send-inquiry-btn');
    sendInquiryButton.textContent = ' Send inquiry to selected';
    
    bulkActionsDropdown.appendChild(actionsClone);
}