async function deleteCampaign(campaignId, event) {  
    try {
        const res = await fetch(`${DELETE_CAMPAIGN}?campaign_id=${campaignId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }

    } catch (error) {
        console.error('Error deleting campaign:', error);
        alert('Failed to delete campaign. Please try again.');
    }
}