const myEmailDraftsBtn = document.getElementById('my-drafts-btn');

myEmailDraftsBtn.addEventListener('click', (e) => {
    // e.preventDefault();
    renderDrafts();
    showView('draftsList');
});