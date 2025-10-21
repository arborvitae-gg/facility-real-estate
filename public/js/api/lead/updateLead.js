// async function updateLead(leadId, newStatus) {
//     try {
//         const statusDropdown = document.querySelector(`.status-dropdown[data-lead-id="${leadId}"]`);
//         if (statusDropdown) {
//             statusDropdown.value = newStatus;
//         }
        
//         const res = await fetch(`${UPDATE_LEAD}?lead_id=${leadId}`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ status: newStatus })
//         });
        
//         if (!res.ok) {
//             throw new Error(`HTTP error! status: ${res.status}`);
//         }
        
//         const leadIndex = allLeads.findIndex(lead => lead.id === leadId);
//         if (leadIndex !== -1) {
//             allLeads[leadIndex].status = newStatus;
//         }
        
//     } catch (error) {
//         console.error('Error updating lead status:', error);
//         const originalStatus = allLeads.find(lead => lead.id === leadId)?.status;
//         const statusDropdown = document.querySelector(`.status-dropdown[data-lead-id="${leadId}"]`);

//         if (statusDropdown && originalStatus) {
//             statusDropdown.value = originalStatus;
//         }
//         alert('Failed to update status. Please try again.');
//     }
// }

async function updateLead(leadId, newStatus) {
    try {
        const res = await fetch(`${UPDATE_LEAD}?lead_id=${leadId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return res.json();
    } catch (error) {
        console.error('Error updating lead status:', error);
        throw error;
    }
}