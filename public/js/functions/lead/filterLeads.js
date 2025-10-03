function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function setupSearch() {
    const searchInput = document.getElementById('search-leads-input');
    searchInput.addEventListener('input', debounce(function() {
        filterLeads();
    }, 300));
}

function setupTermFilter() {
    const termFilter = document.getElementById('term-filter');
    termFilter.addEventListener('change', function() {
        filterLeads();
    });
}

function setupStatusFilter() {
    const statusFilter = document.getElementById('status-filter');
    statusFilter.addEventListener('change', function() {
        filterLeads();
    });
}

function filterLeads() {
    const searchText = document.getElementById('search-leads-input').value.toLowerCase();
    const termFilter = document.getElementById('term-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    
    let filteredLeads = allLeads;
    
    if (searchText) {
        filteredLeads = filteredLeads.filter(lead => 
            lead.address.toLowerCase().includes(searchText) || 
            (lead.broker_name && lead.broker_name.toLowerCase().includes(searchText))
        );
    }

    if (termFilter !== 'all-terms') {
        filteredLeads = filteredLeads.filter(lead => lead.term === termFilter);
    }
    
    if (statusFilter !== 'all-status') {
        filteredLeads = filteredLeads.filter(lead => lead.status === statusFilter);
    }
    
    renderLeadsFromArray(filteredLeads);
}

// Add function to reset filters
function resetFilters() {
    document.getElementById('search-leads-input').value = '';
    document.getElementById('term-filter').value = 'all-terms';
    document.getElementById('status-filter').value = 'all-status';
    // filterLeads();
}
