async function updateDraft(draftId, subject, body) {
    try {
        const res = await fetch(`${UPDATE_DRAFT}?draft_id=${draftId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                subject: subject,
                body: body
            })
        });

        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }

        const result = await res.json();
        return result;
        
    } catch (error) {
        console.error('Error updating draft:', error);
        throw error; // Re-throw to handle in the calling function
    }
}