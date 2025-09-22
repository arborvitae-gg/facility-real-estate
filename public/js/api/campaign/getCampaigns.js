async function getCampaigns() {
    try {
        const orgId = await getOrgId();
        const res = await fetch(`${GET_CAMPAIGNS}?org_id=${orgId.org_id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });

        if (!res.ok) throw new Error(`Failed to get campaigns: ${res.status}`);
        return await res.json();
        
    } catch (error) {
        console.error("Error getting campaigns:", error);
        throw error; 
    }
}