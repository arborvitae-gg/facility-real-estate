const myCampaignsBtn = document.getElementById('my-campaigns-btn');

myCampaignsBtn.addEventListener('click', (e) => {
    // e.preventDefault();
    renderCampaigns();
    showView('campaignList');
});