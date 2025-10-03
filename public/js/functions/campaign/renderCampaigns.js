async function renderCampaigns() {
    const campaignsContainer = document.getElementById('campaigns-list');
    const noCampaignsMessage = document.getElementById('no-campaigns-message'); 
    
    showLoading(campaignsContainer, 'Loading campaigns...');
    
    if (noCampaignsMessage) {
        noCampaignsMessage.style.display = 'none';
    }

    try {
        const campaigns = await getCampaigns();
        campaignsContainer.innerHTML = '';

        if (campaigns.length === 0) {
            campaignsContainer.innerHTML = `
                <div class="text-center py-4">
                    <p class="text-muted">No campaigns found. Create your first campaign to get started.</p>
                </div>
            `;
            return;
        }

        campaigns.forEach(campaign => {
            const template = document.getElementById('campaign-card-template');
            const campaignCard = template.content.cloneNode(true);
            

            campaignCard.querySelector('.campaign-title').textContent = campaign.name;
            campaignCard.querySelector('.campaign-date').textContent = `Created at: ${new Date(campaign.created_at).toLocaleString()}`;
            
            campaignCard.querySelector('.clickable-card').addEventListener('click', () => {
                renderLeads(campaign);
                initializeDraftModal();
            });
            
                
            
            const deleteBtn = campaignCard.querySelector('.delete-campaign-btn');
            deleteBtn.addEventListener('click', (event) => {
                event.stopPropagation(); 

                if (!confirm(`Are you sure you want to delete the campaign "${campaign.name}"? This action cannot be undone.`)) {
                    return;
                }
                deleteCampaign(campaign.id, campaign.name);
                initializeModalEvents();
                renderCampaigns();
            });

            campaignsContainer.appendChild(campaignCard);
        });
        
    } catch (error) {
        console.error('Error loading campaigns:', error);
        stopLoading(campaignsContainer, 'Error loading campaigns.');
    }
}