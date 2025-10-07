async function renderDrafts() {
    const draftsContainer = document.getElementById('drafts-list');
    const noDraftsMessage = document.getElementById('no-drafts-message'); 
    
    showLoading(draftsContainer, 'Loading email drafts...');
    
    if (noDraftsMessage) {
        noDraftsMessage.style.display = 'none';
    }

    try {
        const drafts = await getDrafts();
        draftsContainer.innerHTML = '';

        if (drafts.length === 0) {
            draftsContainer.innerHTML = `
                <div class="text-center py-4">
                    <p class="text-muted">No drafts found. Create your first email draft to get started.</p>
                </div>
            `;
            return;
        }

        drafts.forEach(draft => {
            const template = document.getElementById('draft-card-template');
            const draftCard = template.content.cloneNode(true);
            
            draftCard.querySelector('.draft-title').textContent = draft.subject;
            draftCard.querySelector('.draft-date').textContent = `Created at: ${new Date(draft.created_at).toLocaleString()}`;
            
            draftCard.querySelector('.clickable-card').addEventListener('click', () => {
                // Show email draft modal when draft card is clicked
                initializeDraftModal();
                showEmailDraftModal('myDrafts', draft);
            });
            
            const deleteBtn = draftCard.querySelector('.delete-draft-btn');
            
            deleteBtn.addEventListener('click', async (event) => {
                event.stopPropagation(); 

                // Use confirmation modal instead of native confirm
                const confirmed = await showConfirmationModal(
                    `Are you sure you want to delete the draft "${draft.subject}"? This action cannot be undone.`
                );
                
                if (!confirmed) {
                    return;
                }
                
                await deleteDraft(draft.id);
                await renderDrafts();
            });

            draftsContainer.appendChild(draftCard);
        });
        
    } catch (error) {
        console.error('Error loading drafts:', error);
        stopLoading(draftsContainer, 'Error loading drafts.');
    }
}