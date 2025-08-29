

backToDashboard.addEventListener('click', () => showView('dashboard'));

function showView(viewName) {
    Object.values(views).forEach(view => view.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}

const dashboardChoices = { 
    new: document.getElementById('new-campaign-choice'), 
    existing: document.getElementById('existing-campaign-choice') 
};

dashboardChoices.new.addEventListener('click', () => {
    // generator.form.reset();
    generator.title.textContent = generator.title.innerHTML;
    generator.campaignId.value = '';
    generator.selectorDiv.style.display = 'none';
    showView('generator');
});