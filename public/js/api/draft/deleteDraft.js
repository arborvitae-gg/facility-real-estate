async function deleteDraft(draftId) {  
    try {
        const res = await fetch(`${DELETE_DRAFT}?draft_id=${draftId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }

    } catch (error) {
        console.error('Error deleting draft:', error);
        alert('Failed to delete draft. Please try again.');
    }
}