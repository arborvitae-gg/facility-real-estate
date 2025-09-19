async function populateCampaignSelector() {
    const selector = document.getElementById('existing-campaign-selector');

    try {
        const campaigns = await getCampaigns();
        
        // Clear the loading message
        selector.innerHTML = '';
        
        // Add default option
        const defaultOption = document.createElement('option');
        defaultOption.textContent = 'Select a campaign';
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

 function autoFillForm(campaign) {
    campaignGenerator.campaignId.value = campaign.id;
    campaignGenerator.campaignName.value = campaign.name || '';
    campaignGenerator.minSF.value = campaign.min_sf || '';
    campaignGenerator.maxSF.value = campaign.max_sf || '';
    campaignGenerator.minCeilingHeightFt.value = campaign.min_ceiling_height_ft || '';
    campaignGenerator.term.value = campaign.term || '';
    campaignGenerator.maxMonthlyRent.value = campaign.max_monthly_rent || '';
    campaignGenerator.maxSalePrice.value = campaign.max_sale_price || '';
    campaignGenerator.zipCode.value = campaign.target_zip || '';
    campaignGenerator.keywords.value = campaign.keywords || '';
    campaignGenerator.otherReqs.value = campaign.other_reqs || '';
    
    // Highlight the form to indicate it's been auto-filled
    campaignGenerator.form.classList.add('highlight');
    setTimeout(() => {
        campaignGenerator.form.classList.remove('highlight');
    }, 2000);
}

// Initialize when page loads
// document.addEventListener('DOMContentLoaded', () => {
//     // Populate the campaign selector dropdown
//     populateCampaignSelector();
    
//     // Render campaign cards
//     renderCampaigns();
    
//     // Add event listener to the selector
//     document.getElementById('existing-campaign-selector').addEventListener('change', function() {
//         if (this.value) {
//             const selectedOption = this.options[this.selectedIndex];
//             const campaign = JSON.parse(selectedOption.getAttribute('data-campaign'));
//             autoFillForm(campaign);
//         }
//     });  
// });