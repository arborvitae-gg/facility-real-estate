async function loadCampaignDraft(campaignId) {
    try {
        const openDraftBtn = document.getElementById('open-draft-modal-btn');
        
        // Get all drafts and find the one for this campaign
        const drafts = await getDrafts();
        const campaignDraft = drafts.find(draft => draft.campaign_id === campaignId);
        
        if (campaignDraft) {
            currentDraft = campaignDraft;
            openDraftBtn.disabled = false;
            openDraftBtn.innerHTML = '<i class="bi bi-envelope-paper"></i> View Email Draft';
        } else {
            currentDraft = null;
            openDraftBtn.disabled = true;
            openDraftBtn.innerHTML = '<i class="bi bi-envelope-plus"></i> No Draft Available';
        }
        
    } catch (error) {
        console.error('Error loading campaign draft:', error);
        document.getElementById('open-draft-modal-btn').disabled = true;
    }
}