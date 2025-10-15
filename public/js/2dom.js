// const views = {
//     dashboard: document.getElementById('dashboard-view'),
//     campaignGenerator: document.getElementById('generator-view'),
//     campaignList: document.getElementById('campaigns-view'),
//     draftsList: document.getElementById('drafts-view'),
//     leadsTable: document.getElementById('leads-table-view'),
// };

// function showView(viewName) {
//     Object.values(views).forEach(view => view.classList.remove('active'));
//     if (views[viewName]) {
//             views[viewName].classList.add('active');

//             if (viewName === 'leadsTable') {
//             resetFilters();
//             // Also clear any selections
//             clearSelection();
//         }
//     }
// }

function showConfirmationModal(message) {
    return new Promise((resolve) => {
        const modalElement = document.getElementById('confirmation-modal');
        const modal = new bootstrap.Modal(modalElement);
        const messageElement = document.getElementById('confirmation-message');
        const confirmBtn = document.getElementById('confirm-action-btn');
        
        // Set the confirmation message
        messageElement.textContent = message;
        
        // Remove any existing event listeners
        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        
        // Add new event listener
        newConfirmBtn.addEventListener('click', function handleConfirm() {
            modal.hide();
            resolve(true);
        });
        
        // Handle modal hide (when user clicks cancel or X)
        modalElement.addEventListener('hidden.bs.modal', function onHide() {
            resolve(false);
            modalElement.removeEventListener('hidden.bs.modal', onHide);
        }, { once: true });
        
        modal.show();
    });
}

// async function toDashboard() {
//     showView('dashboard');
// }

// async function toCampaignList() {
//     showView('campaignList');
// }