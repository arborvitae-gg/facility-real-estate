function showView(viewName) {
    Object.values(views).forEach(view => view.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}

async function backToDashboard() {
    showView('dashboard');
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

function stopLoading(container, message = 'Error loading') {
    container.innerHTML = `
        <tr>
            <td colspan="12" class="text-center py-4">
                <div class="d-flex justify-content-center align-items-center">
                    ${message}
                </div>
            </td>
        </tr>
    `;
}

// function renderCampaignsList() {
//     campaignsListContainer.innerHTML = '';
//     if (allCampaigns.length === 0) {
//         campaignsListContainer.innerHTML = '<div class="card"><div class="card-body text-center text-muted">Start by creating your first campaign!</div></div>';
//         return;
//     }
//     const template = document.getElementById('campaign-card-template');
//     allCampaigns.forEach(campaign => {
//         const card = template.content.cloneNode(true);
//         card.querySelector('.campaign-title').textContent = campaign.title;
//         card.querySelector('.campaign-date').textContent = `Created: ${new Date(campaign.created_at).toLocaleString()}`;
//         card.querySelector('.clickable-card').addEventListener('click', () => fetchAndDisplayLeads(campaign));
//         campaignsListContainer.appendChild(card);
//     });
// }

// async function fetchAndDisplayLeads(campaign, runIdToFetch = null) {
//     currentRunId = runIdToFetch;
//     currentOpenCampaignId = campaign.id;
//     previousView = 'campaigns'; 
    
//     showLoadingModal('Fetching existing leads...');
//     showView('results');
//     resultsViewElements.titleText.textContent = `Leads for: ${campaign.title}`;
//     resultsViewElements.titleDate.textContent = `Created: ${new Date(campaign.created_at).toLocaleString()}`;
//     resultsViewElements.openDraftModalBtn.style.display = 'inline-block';
//     resultsViewElements.openDraftModalBtn.disabled = false;
//     backToPreviousViewBtn.innerHTML = '<i class="bi bi-arrow-left"></i> Back to My Campaigns';
    
//     try {
//         let pollingUrl = `${API_POLL_LEADS}?campaign_id=${campaign.id}`;
//         if (runIdToFetch) {
//             pollingUrl += `&run_id=${runIdToFetch}`;
//         }
//         const response = await fetch(pollingUrl);
//         if (response.status !== 200) throw new Error(`Failed to fetch leads. Status: ${response.status}`);
//         const data = await response.json();
//         currentLeads = data[0]?.leads || [];

//         // --- MODIFIED LOGIC START ---
//         // Check if any leads have completed redemption forms
//         const hasCompletedRedemptions = currentLeads.some(lead =>
//             lead.schoolAuctionDonationAgentRedemptionForms &&
//             lead.schoolAuctionDonationAgentRedemptionForms.length > 0 &&
//             (lead.schoolAuctionDonationAgentRedemptionForms[0].winner_name || lead.schoolAuctionDonationAgentRedemptionForms[0].winner_email)
//         );

//         if (hasCompletedRedemptions) {
//             // Set the message and show the modal
//             document.getElementById('notification-modal-body').textContent = 'Some leads have winner details filled out. Please look for the red dot next to the organization name to see which ones.';
//             notificationModal.show();
//         }
//         // --- MODIFIED LOGIC END ---

//         renderLeads(currentLeads, campaign.created_at);
//     } catch(error) {
//         console.error("Error fetching leads:", error);
//         renderLeads([], campaign.created_at);
//         resultsViewElements.noLeadsMessage.innerHTML = `<div class="alert alert-danger mb-0">Could not load leads for this campaign. ${error.message}</div>`;
//     } finally {
//         hideLoadingModal();
//     }
// }