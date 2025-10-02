async function getDrafts() {
    try {
        const orgId = await getOrgId();
        const res = await fetch(`${GET_DRAFTS}?org_id=${orgId.org_id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });

        if (!res.ok) throw new Error(`Failed to get drafts: ${res.status}`);
        return await res.json();
        
    } catch (error) {
        console.error("Error getting drafts:", error);
        throw error; 
    }
}