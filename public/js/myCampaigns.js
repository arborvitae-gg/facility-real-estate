const myCampaignsBtn = document.getElementById('my-campaigns-btn');

myCampaignsBtn.addEventListener('click', (e) => {
    // e.preventDefault();
    getCampaigns();
    showView('campaignList');
});

async function getCampaigns() {
    try {
        const orgId = await getOrgId();
        const res = await fetch(`${GET_CAMPAIGNS}?org_id=${orgId.org_id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });

        if (!res.ok) {
            throw new Error(`Failed to get campaigns: ${res.status}`);
        }

        const campaigns = await res.json();
        const campaignsList = document.getElementById('campaigns-list');
        campaignsList.innerHTML = '';

        campaigns.forEach(campaign => {
            const template = document.getElementById('campaign-card-template');
            const campaignCard = template.content.cloneNode(true);
            
            campaignCard.querySelector('.campaign-title').textContent = campaign.name;
            campaignCard.querySelector('.campaign-date').textContent = `Created at: ${new Date(campaign.created_at).toLocaleString()}`;
            campaignCard.querySelector('.clickable-card').addEventListener('click', () => {getLeads(campaign);})

            campaignsList.appendChild(campaignCard);
        });
    } catch (error) {
        console.error("Error getting campaigns:", error);
    } 
}

// document.addEventListener('DOMContentLoaded', function() {
//     getCampaigns()
// });