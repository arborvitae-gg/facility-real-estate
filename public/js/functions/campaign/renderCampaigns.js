// async function renderCampaigns() {
//     const tableBody = document.getElementById('campaigns-list');
//     const noLeadsMessage = document.getElementById('no-leads-message');
    
//     showLoading(tableBody, 'Loading campaigns...');

//     if (noCampaignsMessage) {
//         noCampaignsMessage.style.display = 'none';
//     }

//     noLeadsMessage.style.display = 'none';

//     try {
//         const campaigns = await getCampaigns();
//         tableBody.innerHTML = '';

//         campaigns.forEach(campaign => {
//             const template = document.getElementById('campaign-card-template');
//             const campaignCard = template.content.cloneNode(true);
            
//             campaignCard.querySelector('.campaign-title').textContent = campaign.name;
//             campaignCard.querySelector('.campaign-date').textContent = `Created at: ${new Date(campaign.created_at).toLocaleString()}`;



            
//             campaignCard.querySelector('.clickable-card').addEventListener('click', () => renderLeads(campaign));

//             tableBody.appendChild(campaignCard);
//         });
        
//     } catch (error) {
//         stopLoading(tableBody, 'Error loading campaigns.');
//     }
// }

async function renderCampaigns() {
    const campaignsContainer = document.getElementById('campaigns-list');
    const noCampaignsMessage = document.getElementById('no-campaigns-message'); // You might want to add this element
    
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
            
            // Set campaign info
            campaignCard.querySelector('.campaign-title').textContent = campaign.name;
            campaignCard.querySelector('.campaign-date').textContent = `Created at: ${new Date(campaign.created_at).toLocaleString()}`;
            
            // Add click event for viewing leads
            campaignCard.querySelector('.clickable-card').addEventListener('click', () => renderLeads(campaign));
            
            // Add delete button functionality
            const deleteBtn = campaignCard.querySelector('.delete-campaign-btn');
            deleteBtn.addEventListener('click', (event) => {
                event.stopPropagation(); // Prevent card click event from firing

                if (!confirm(`Are you sure you want to delete the campaign "${campaign.name}"? This action cannot be undone.`)) {
                    return;
                }
                deleteCampaign(campaign.id, campaign.name);
                renderCampaigns();
            });

            campaignsContainer.appendChild(campaignCard);
        });
        
    } catch (error) {
        console.error('Error loading campaigns:', error);
        stopLoading(campaignsContainer, 'Error loading campaigns.');
    }
}