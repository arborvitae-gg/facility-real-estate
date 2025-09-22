function setupSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById('select-all-leads-checkbox');
    selectAllCheckbox.addEventListener('change', function() {
        const isChecked = this.checked;
        document.querySelectorAll('.lead-checkbox').forEach(checkbox => {
            checkbox.checked = isChecked;
        });
        toggleBulkActionsSection();
    });
}

function setupIndividualCheckboxes() {
    document.getElementById('leads-table-body').addEventListener('change', function(e) {
        if (e.target.classList.contains('lead-checkbox')) {
            toggleBulkActionsSection();
            
            const allCheckboxes = document.querySelectorAll('.lead-checkbox');
            const selectedCheckboxes = document.querySelectorAll('.lead-checkbox:checked');
            document.getElementById('select-all-leads-checkbox').checked = 
                selectedCheckboxes.length > 0 && selectedCheckboxes.length === allCheckboxes.length;
        }
    });
}

function getSelectedLeadIds() {
    const selectedCheckboxes = document.querySelectorAll('.lead-checkbox:checked');
    return Array.from(selectedCheckboxes).map(checkbox => checkbox.getAttribute('data-lead-id'));
}

function clearSelection() {
    document.getElementById('select-all-leads-checkbox').checked = false;
    document.querySelectorAll('.lead-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });
    toggleBulkActionsSection();
}