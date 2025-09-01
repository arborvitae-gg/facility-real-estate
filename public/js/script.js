function showView(viewName) {
    Object.values(views).forEach(view => view.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}

backToDashboard.addEventListener('click', () => showView('dashboard'));

const dashboardChoices = { 
    new: document.getElementById('new-campaign-choice'), 
    existing: document.getElementById('existing-campaign-choice') 
};

dashboardChoices.new.addEventListener('click', () => {
    // generator.form.reset();
    campaignGenerator.title.textContent = campaignGenerator.title.innerHTML;
    // generator.campaignId.value = '';
    campaignGenerator.selectorDiv.style.display = 'none';
    showView('campaignGenerator');
});