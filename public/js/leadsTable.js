async function getLeads(campaign) {
    const tableBody = document.getElementById('leads-table-body');
    const noLeadsMessage = document.getElementById('no-leads-message');
    showView(`leadsTable`);
    // Show loading state
    showLoading(tableBody, 'Loading leads...');
    noLeadsMessage.style.display = 'none';
    
    try {
        document.getElementById('results-title-text').textContent = `Leads for ${campaign.name}`;
        document.getElementById('results-date').textContent = `As of ${new Date().toLocaleDateString()}`;
        
        const res = await fetch(`${GET_LEADS}?campaign_id=${campaign.id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const leads = await res.json();
        
        // Render the leads
        renderLeads(leads);
        
        return leads;
        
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

function showLoading(container, message = 'Loading...') {
    container.innerHTML = `
        <tr>
            <td colspan="12" class="text-center py-4">
                <div class="d-flex justify-content-center align-items-center">
                    <div class="spinner-border me-2" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    ${message}
                </div>
            </td>
        </tr>
    `;
}

function renderLeads(leads) {
    const tableBody = document.getElementById('leads-table-body');
    const noLeadsMessage = document.getElementById('no-leads-message');
    const template = document.getElementById('lead-row-template');
    
    // Clear existing content
    tableBody.innerHTML = '';
    
    if (!leads || leads.length === 0) {
        noLeadsMessage.style.display = 'block';
        return;
    }
    
    noLeadsMessage.style.display = 'none';
    
    leads.forEach(lead => {
        const clone = template.content.cloneNode(true);
        const row = clone.querySelector('tr');
        
        // Set data attribute for lead ID
        row.setAttribute('data-lead-id', lead.id);
        
        // Fill in the data
        // Checkbox for row selection
        const checkbox = clone.querySelector('.form-check-input');
        checkbox.setAttribute('data-lead-id', lead.id);
        
        // Address (clickable)
        const addressCell = clone.querySelector('.row-address');
        addressCell.innerHTML = `
            <a href="https://www.loopnet.com/listing/${lead.loopnet_listing_id}/" 
               target="_blank" class="text-decoration-none">
                ${lead.address}
            </a>
        `;
        
        // SF (right-aligned)
        const sfCell = clone.querySelector('.row-sf');
        sfCell.textContent = formatSF(lead);
        sfCell.classList.add('text-end');
        
        // Ceiling height
        const ceilingCell = clone.querySelector('.row-ceiling');
        ceilingCell.textContent = formatCeiling(lead.ceiling_height);
        
        // Price (right-aligned)
        const priceCell = clone.querySelector('.row-price');
        priceCell.textContent = formatPrice(lead);
        priceCell.classList.add('text-end');
        
        // Term
        const termCell = clone.querySelector('.row-term');
        termCell.textContent = lead.term === 'lease' ? 'Lease' : 'Sale';
        
        // Broker/Contact
        const brokerCell = clone.querySelector('.row-broker');
        brokerCell.textContent = lead.broker_name || '—';
        
        // Email (with truncation and tooltip)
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
        
        // Phone (with truncation and tooltip)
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
        
        // Date Found
        const dateCell = clone.querySelector('.row-date');
        dateCell.textContent = formatDate(lead.created_at);
        
        // Status (badge)
        const statusCell = clone.querySelector('.row-status');
        statusCell.innerHTML = `
            <select class="form-select form-select-sm status-dropdown" data-lead-id="${lead.id}">
                <option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
                <option value="Interested" ${lead.status === 'Interested' ? 'selected' : ''}>Interested</option>
                <option value="Accepted" ${lead.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                <option value="Skip" ${lead.status === 'Skip' ? 'selected' : ''}>Skip</option>
            </select>
        `;
        
        // Actions (kebab menu)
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
                            View Listing
                        </a>
                    </li>
                    <li><a class="dropdown-item edit-listing-btn" href="#">Edit Listing</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li>
                        <a class="dropdown-item text-danger remove-listing-btn" href="#" 
                           data-lead-id="${lead.id}">
                            Remove from Campaign
                        </a>
                    </li>
                </ul>
            </div>
        `;
        
        tableBody.appendChild(clone);
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(tableBody.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}
