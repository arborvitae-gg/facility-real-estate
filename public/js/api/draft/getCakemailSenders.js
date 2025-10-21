async function getCakemailSenders() {
    try {
        let leagueId = document.getElementById("league_id")?.value;

        if (!leagueId) {
            throw new Error("League ID is required");
        }

        const res = await fetch(GET_CAKEMAIL_SENDERS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ league_id: leagueId })
        });

        if (!res.ok) {
            throw new Error(`Failed to get cakemail senders: ${res.status}`);
        }

        const cakemail_senders = await res.json();
        return cakemail_senders;

    } catch (error) {
        console.error("Error getting cakemail senders:", error);
        throw error; 
    }
}