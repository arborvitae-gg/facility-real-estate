const views = {
    dashboard: document.getElementById('dashboard-view'),
    campaignGenerator: document.getElementById('generator-view'),
    campaignList: document.getElementById('campaigns-view'),
    draftsList: document.getElementById('drafts-view'),
    leadsTable: document.getElementById('leads-table-view'),
};

function showView(viewName) {
    try {
        // Hide all views
        Object.values(views).forEach(view => {
            if (view && view.classList) {
                view.classList.remove('active');
            }
        });
        
        // Show the requested view
        if (views[viewName] && views[viewName].classList) {
            views[viewName].classList.add('active');

            if (viewName === 'campaignList') {
                renderCampaigns();
            }
            else if (viewName === 'draftsList') {
                renderDrafts();
            }
        }
        
        // Safely update active tab
        updateActiveTab(viewName);
        
    } catch (error) {
        console.error('Error in showView:', error);
        // Fallback: at least try to show the main view
        if (views.dashboard && views.dashboard.classList) {
            views.dashboard.classList.add('active');
        }
    }
}

function updateActiveTab(activeView) {
    // Remove active class from all tabs
    // document.querySelectorAll('.nav-link').forEach(tab => {
    //     tab.classList.remove('active');
    // });
    
    const allTabs = document.querySelectorAll('.nav-link');
    if (allTabs.length > 0) {
        allTabs.forEach(tab => {
            tab.classList.remove('active');
        });
    }

    // Map views to tabs
    const viewToTabMap = {
        'dashboard': 'generate-tab',
        'campaignGenerator': 'generate-tab', 
        'campaignList': 'leadlist-tab',
        'draftsList': 'draft-tab',
        'leadsTable': 'leadlist-tab'
    };
    
    // const activeTabId = viewToTabMap[activeView];
    // if (activeTabId) {
    //     document.getElementById(activeTabId).classList.add('active');
    // }
    const activeTabId = viewToTabMap[activeView];
    if (activeTabId) {
        const activeTabElement = document.getElementById(activeTabId);
        if (activeTabElement) {
            activeTabElement.classList.add('active');
        }
        // If tab doesn't exist, silently continue - this is normal during transition
    }
}

// Update your existing navigation functions
function toDashboard() {
    showView('dashboard');
}

function toCampaignList() {
    showView('campaignList');
}