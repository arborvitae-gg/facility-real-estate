async function getLeads(campaign) {
    const res = await fetch(`${GET_LEADS}?campaign_id=${campaign.id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    });

    if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
    }

    const leads = await res.json();
    allLeads = leads;
    return leads;
}

