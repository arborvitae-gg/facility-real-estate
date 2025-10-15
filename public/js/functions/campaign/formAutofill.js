async function populateCampaignSelector() {
    const selector = document.getElementById('existing-campaign-selector');

    try {
        const campaigns = await getCampaigns();
        
        // Clear the loading message
        selector.innerHTML = '';
        
        // Add default option
        const defaultOption = document.createElement('option');
        defaultOption.textContent = '-- Select a campaign --';
        defaultOption.selected = true;
        defaultOption.disabled = true;
        selector.appendChild(defaultOption);
        
        // Add campaign options
        campaigns.forEach(campaign => {
            const option = document.createElement('option');
            option.value = campaign.id;
            option.textContent = campaign.name;
            option.setAttribute('data-campaign', JSON.stringify(campaign));
            selector.appendChild(option);
        });
        
    } catch (error) {
        console.error("Error loading campaigns:", error);
        selector.innerHTML = '';
        const errorOption = document.createElement('option');
        errorOption.textContent = 'Error loading campaigns';
        errorOption.disabled = true;
        selector.appendChild(errorOption);
    }
}

let selectedCampaignId = null;
function autoFillForm(campaign) {
    selectedCampaignId = campaign.id;

    campaignGenerator.campaignName.value = campaign.name || '';

    campaignGenerator.minSF.value = campaign.min_sf || '';
    campaignGenerator.maxSF.value = campaign.max_sf || '';
    campaignGenerator.minCeilingHeightFt.value = campaign.min_ceiling_height_ft || '';
    campaignGenerator.zipCode.value = campaign.target_zip || '';

    campaignGenerator.term.value = campaign.term || '';
    campaignGenerator.maxMonthlyRent.value = campaign.max_monthly_rent || '';
    campaignGenerator.maxSalePrice.value = campaign.max_sale_price || '';
    
    campaignGenerator.keywords.value = campaign.keywords || '';
    campaignGenerator.otherReqs.value = campaign.other_reqs || '';
    
    // Highlight the form to indicate it's been auto-filled
    campaignGenerator.form.classList.add('highlight');
    setTimeout(() => {
        campaignGenerator.form.classList.remove('highlight');
    }, 2000);
}