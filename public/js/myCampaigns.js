const myCampaignsBtn = document.getElementById('my-campaigns-btn');

myCampaignsBtn.addEventListener('click', (e) => {
    // e.preventDefault();
    renderCampaigns();
    showView('campaignList');
});

async function renderCampaigns() {
    const tableBody = document.getElementById('campaigns-list');
    const noLeadsMessage = document.getElementById('no-leads-message');
    
    showView('leadsTable');
    showLoading(tableBody, 'Loading campaigns...');
    noLeadsMessage.style.display = 'none';

    try {
        const campaigns = await getCampaigns();
        tableBody.innerHTML = '';

        campaigns.forEach(campaign => {
            const template = document.getElementById('campaign-card-template');
            const campaignCard = template.content.cloneNode(true);
            
            campaignCard.querySelector('.campaign-title').textContent = campaign.name;
            campaignCard.querySelector('.campaign-date').textContent = `Created at: ${new Date(campaign.created_at).toLocaleString()}`;
            campaignCard.querySelector('.clickable-card').addEventListener('click', () => renderLeads(campaign));

            tableBody.appendChild(campaignCard);
        });
    } catch (error) {
        stopLoading(tableBody, 'Error loading campaigns.');
    }
}