const views = {
    dashboard: document.getElementById('dashboard-view'),
    campaignGenerator: document.getElementById('generator-view'),
    campaignList: document.getElementById('campaigns-view'),
    leadsTable: document.getElementById('leads-table-view'),
};

function showView(viewName) {
    Object.values(views).forEach(view => view.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}

async function toDashboard() {
    showView('dashboard');
}

async function toCampaignList() {
    showView('campaignList');
}