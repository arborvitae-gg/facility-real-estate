const dashboardChoices = { 
    new: document.getElementById('new-campaign-choice'), 
    existing: document.getElementById('existing-campaign-choice'),
};

dashboardChoices.new.addEventListener('click', () => {
    campaignGenerator.form.reset();
    campaignList = document.getElementById('existing-campaign-selector-div'),
    campaignList.style.display = 'none';
    showView('campaignGenerator');
});

dashboardChoices.existing.addEventListener('click', () => {
    campaignGenerator.form.reset();
    campaignList = document.getElementById('existing-campaign-selector-div'),
    campaignList.style.display = 'block';
    populateCampaignSelector();
    renderCampaigns();
    showView('campaignGenerator');

    document.getElementById('existing-campaign-selector').addEventListener('change', function() {
        if (this.value) {
            const selectedOption = this.options[this.selectedIndex];
            const campaign = JSON.parse(selectedOption.getAttribute('data-campaign'));
            autoFillForm(campaign);
        }
    });  
});