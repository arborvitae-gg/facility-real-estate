function toggleBulkActionsSection() {
    const selectedCount = document.querySelectorAll('.lead-checkbox:checked').length;
    const bulkActionsButton = document.getElementById('bulk-actions-btn');

    if (selectedCount > 0) {
        bulkActionsButton.disabled = false;
        bulkActionsButton.textContent = `${selectedCount} selected`;
    } else {
        bulkActionsButton.disabled = true;
        bulkActionsButton.textContent = 'Bulk Actions';
    }   
}

function setupBulkActionsDropdown() {
    // Bulk status update
    document.querySelectorAll('.bulk-status-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const status = this.getAttribute('data-status');
            const selectedLeads = getSelectedLeadIds();
            
            if (selectedLeads.length === 0) return;
            
            if (confirm(`Update status to "${status}" for ${selectedLeads.length} lead(s)?`)) {
                selectedLeads.forEach(leadId => {
                    updateLead(leadId, status);
                });
                clearSelection();
            }
        });
    });

    // Bulk send email
    document.getElementById('bulk-send-email-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        // Add your send email logic here
        console.log(`Send email to ${selectedLeads.length} leads`);
        clearSelection();
    });

    // Bulk remove
    document.getElementById('bulk-remove-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        if (confirm(`Remove ${selectedLeads.length} lead(s) from campaign?`)) {
            selectedLeads.forEach(leadId => {
                deleteLead(leadId);
            });
            clearSelection();
        }
    });
}

function setupBulkStatusUpdate() {
    const statusButtons = document.querySelectorAll('#bulk-actions-section .bulk-action-btn');
    
    statusButtons.forEach(button => {
        if (button.id === 'bulk-send-email-btn' || button.id === 'bulk-remove-btn') return;
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const status = this.getAttribute('data-status');
            const selectedLeads = getSelectedLeadIds();
            
            if (selectedLeads.length === 0) return;
            
            if (confirm(`Update status to "${status}" for ${selectedLeads.length} lead(s)?`)) {
                selectedLeads.forEach(leadId => {
                    updateLead(leadId, status);
                });
                
                clearSelection();
            }
        });
    });
}

function setupBulkRemove() {
    document.getElementById('bulk-remove-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const selectedLeads = getSelectedLeadIds();
        
        if (selectedLeads.length === 0) return;
        
        if (confirm(`Remove ${selectedLeads.length} lead(s) from campaign?`)) {
            selectedLeads.forEach(leadId => {
                deleteLead(leadId);
            });

            clearSelection();
        }
    });
}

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

let allLeads = [];

async function renderLeads(campaign) {
    
    const tableBody = document.getElementById('leads-table-body');
    const noLeadsMessage = document.getElementById('no-leads-message');

    showLoading(tableBody, 'Loading leads...');
    noLeadsMessage.style.display = 'none';
    showView(`leadsTable`);

    try {
        
        document.getElementById('results-title-text').textContent = `Leads for ${campaign.name}`;
        document.getElementById('results-date').textContent = `As of ${new Date().toLocaleDateString()}`;

        const leads = await getLeads(campaign);
        renderLeadsFromArray(leads);
    } catch (error) {
        console.error('Error fetching leads:', error);
        tableBody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center text-danger py-4">
                    <i class="bi bi-exclamation-triangle"></i> Failed to load leads. Please try again.
                </td>
            </tr>
        `;
    }
}

function renderLeadsFromArray(leads) {
    const tableBody = document.getElementById('leads-table-body');
    const noLeadsMessage = document.getElementById('no-leads-message');
    const template = document.getElementById('lead-row-template');

    tableBody.innerHTML = '';

    if (!leads || leads.length === 0) {
        noLeadsMessage.style.display = 'block';
        return;
    }

    noLeadsMessage.style.display = 'none';

    leads.forEach(lead => {
        const clone = template.content.cloneNode(true);
        const row = clone.querySelector('tr');

        row.setAttribute('data-lead-id', lead.id);

        const checkbox = clone.querySelector('.lead-checkbox');
        checkbox.setAttribute('data-lead-id', lead.id);

        const termCell = clone.querySelector('.row-term');
        termCell.textContent = lead.term === 'lease' ? 'Lease' : 'Sale';

        const addressCell = clone.querySelector('.row-address');
        addressCell.innerHTML = `
            <a href="https://www.loopnet.com/listing/${lead.loopnet_listing_id}/" 
               target="_blank" class="text-decoration-none">
                ${lead.address}
            </a>
        `;

        const sfCell = clone.querySelector('.row-sf');
        sfCell.textContent = formatSF(lead);
        sfCell.classList.add('text-end');

        const ceilingCell = clone.querySelector('.row-ceiling');
        ceilingCell.textContent = formatCeiling(lead.ceiling_height);

        const priceCell = clone.querySelector('.row-price');
        priceCell.textContent = formatPrice(lead);
        priceCell.classList.add('text-end');

        const brokerCell = clone.querySelector('.row-broker');
        brokerCell.textContent = lead.broker_name || '—';

        const emailCell = clone.querySelector('.row-email');
        if (lead.broker_email) {
            emailCell.innerHTML = `
                <span class="d-inline-block text-truncate" style="max-width: 120px;" 
                      data-bs-toggle="tooltip" title="${lead.broker_email}">
                    ${lead.broker_email}
                </span>
            `;
        } else {
            emailCell.textContent = '—';
        }

        const phoneCell = clone.querySelector('.row-phone');
        if (lead.broker_phone) {
            phoneCell.innerHTML = `
                <span class="d-inline-block text-truncate" style="max-width: 100px;" 
                      data-bs-toggle="tooltip" title="${lead.broker_phone}">
                    ${lead.broker_phone}
                </span>
            `;
        } else {
            phoneCell.textContent = '—';
        }

        const dateCell = clone.querySelector('.row-date');
        dateCell.textContent = formatDate(lead.created_at);

        const statusCell = clone.querySelector('.row-status');        
        statusCell.innerHTML = `
            <select class="form-select form-select-sm status-dropdown" data-lead-id="${lead.id}">
                <option value="Inquired" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                <option value="Inquired" ${lead.status === 'Inquired' ? 'selected' : ''}>Inquired</option>
                <option value="Interested" ${lead.status === 'Interested' ? 'selected' : ''}>Interested</option>
                <option value="Not a fit" ${lead.status === 'Not a fit' ? 'selected' : ''}>Not a fit</option>
                <option value="Archived" ${lead.status === 'Archived' ? 'selected' : ''}>Archived</option>
            </select>
        `;

        const actionsCell = clone.querySelector('.row-actions');
        actionsCell.innerHTML = `
            <div class="dropdown">
                <button class="btn btn-sm btn-outline-secondary dropdown-toggle" type="button" 
                        data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="bi bi-three-dots-vertical"></i>
                </button>
                <ul class="dropdown-menu">
                    
                    <li>
                        <a class="dropdown-item view-listing-btn" 
                           href="https://www.loopnet.com/listing/${lead.loopnet_listing_id}/" 
                           target="_blank">
                            <i class="bi bi-eye me-1"></i> View Listing
                        </a>
                    </li>
                    
                    <li><a class="dropdown-item edit-listing-btn" href="#">
                        <i class="bi bi-pencil me-1"></i> Edit
                    </a></li>
                    
                    <li><hr class="dropdown-divider"></li>
  
                    <li><a class="dropdown-item mark-status-btn" href="#" data-status="Inquired">Mark as Inquired</a></li>
                    <li><a class="dropdown-item mark-status-btn" href="#" data-status="Interested">Mark asInterested</a></li>
                    <li><a class="dropdown-item mark-status-btn" href="#" data-status="Not a fit">Mark as Not a fit</a></li>
                    <li><a class="dropdown-item mark-status-btn" href="#" data-status="Archived">Mark as Archived</a></li>
           
                    <li><hr class="dropdown-divider"></li>
                    
                    <li>
                        <a class="dropdown-item text-danger remove-listing-btn" href="#" 
                           data-lead-id="${lead.id}">
                            <i class="bi bi-trash me-1"></i> Delete
                        </a>
                    
                        </li>
                </ul>
            </div>
        `;

        tableBody.appendChild(clone);
    });


    // if (!document.querySelector('#dropdown-submenu-style')) {
    //     const style = document.createElement('style');
    //     style.id = 'dropdown-submenu-style';
    //     style.textContent = `
    //         .dropdown-submenu {
    //             position: relative;
    //         }
    //         .dropdown-submenu .dropdown-menu {
    //             top: 0;
    //             left: 100%;
    //             margin-top: -1px;
    //             margin-left: -1px;
    //         }
    //         .dropdown-submenu:hover .dropdown-menu {
    //             display: block;
    //         }
    //     `;
    //     document.head.appendChild(style);
    // }

    const tooltipTriggerList = [].slice.call(tableBody.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    setupEventListeners();
}

function setupEventListeners() {
    setupSearch();
    setupTermFilter();
    setupStatusFilter();

    setupSelectAllCheckbox();
    setupIndividualCheckboxes();
    setupBulkActionsDropdown();
    
    // Individual mark status buttons
    document.getElementById('leads-table-body').addEventListener('click', function(e) {
        if (e.target.classList.contains('mark-status-btn')) {
            e.preventDefault();
            const leadId = e.target.closest('tr').getAttribute('data-lead-id');
            const newStatus = e.target.getAttribute('data-status');
            updateLead(leadId, newStatus);
        }
    });
    
    // Existing event listeners for status dropdown and remove buttons
    document.getElementById('leads-table-body').addEventListener('change', function(e) {
        if (e.target.classList.contains('status-dropdown')) {
            const leadId = e.target.getAttribute('data-lead-id');
            const newStatus = e.target.value;
            updateLead(leadId, newStatus);
        }
    });
   
    document.getElementById('leads-table-body').addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-listing-btn') || 
            e.target.closest('.remove-listing-btn')) {
            e.preventDefault();
            const leadId = e.target.getAttribute('data-lead-id') || 
                           e.target.closest('[data-lead-id]').getAttribute('data-lead-id');
            deleteLead(leadId);
        }
    });
}

function initializeDraftModal() {
    // Get the form element
    const draftForm = document.getElementById('email-draft-form');
    
    // Revise with AI button toggle
    document.getElementById('toggle-ai-feedback-btn').addEventListener('click', function() {
        const feedbackSection = document.getElementById('ai-feedback-section');
        const isVisible = feedbackSection.style.display !== 'none';
        feedbackSection.style.display = isVisible ? 'none' : 'block';
    });
    
    // Form submission handler
    draftForm.addEventListener('submit', async function(e) {
        e.preventDefault();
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
}

const myEmailDraftsBtn = document.getElementById('my-drafts-btn');

myEmailDraftsBtn.addEventListener('click', (e) => {
    // e.preventDefault();
    initializeDraftModal();
    renderDrafts();
    showView('draftsList');
});

function showEmailDraftModal(draft = null) {
    const modalElement = document.getElementById('email-modal');
    const form = document.getElementById('email-draft-form');
    const modal = new bootstrap.Modal(modalElement);
    
    if (draft) {
        form.elements['subject'].value = draft.subject || '';
        form.elements['body'].value = draft.body || '';
        modalElement.setAttribute('data-draft-id', draft.id);
        document.getElementById('email-draft-modal-label').textContent = 'Edit Email Draft';
    } else {
        form.reset();
        modalElement.removeAttribute('data-draft-id');
        document.getElementById('email-draft-modal-label').textContent = 'Email Draft';
    }
    
    // Hide AI feedback section when modal opens
    document.getElementById('ai-feedback-section').style.display = 'none';
    
    modal.show();
}