async function reviseDraftWithAI(subject, body, instructions) {
    try {
        const res = await fetch(AI_REVISE_DRAFT, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                subject: subject,
                body: body,
                instructions: instructions
            })
        });

        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }

        const result = await res.json();
        return result;
        
    } catch (error) {
        console.error('Error revising draft with AI:', error);
        throw error;
    }
}