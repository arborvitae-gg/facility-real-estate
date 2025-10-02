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