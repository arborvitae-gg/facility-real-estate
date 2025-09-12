async function getOrgId() {
    try {
        let leagueId = document.getElementById("league_id")?.value;

        if (!leagueId) {
            throw new Error("League ID is required");
        }

        const res = await fetch(GET_ORG_ID, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ league_id: leagueId })
        });

        if (!res.ok) {
            throw new Error(`Failed to get organization ID: ${res.status}`);
        }

        const orgId = await res.json();
        return orgId;

    } catch (error) {
        console.error("Error getting organization ID:", error);
        throw error; // re-throw the error to propagate it up the call stack
    }
}