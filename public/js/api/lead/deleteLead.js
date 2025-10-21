// async function deleteLead(leadId) {
//     if (!confirm('Are you sure you want to remove this lead from the campaign?')) {
//         return;
//     }
    
//     try {
//         const res = await fetch(`${DELETE_LEAD}?lead_id=${leadId}`, {
//             method: 'DELETE',
//             headers: { 'Content-Type': 'application/json' }
//         });
        
//         if (!res.ok) {
//             throw new Error(`HTTP error! status: ${res.status}`);
//         }
        
//         allLeads = allLeads.filter(lead => lead.id !== leadId);
        
//         filterLeads();
        
//     } catch (error) {
//         console.error('Error removing lead from campaign:', error);
//         alert('Failed to remove lead. Please try again.');
//     }
// }
async function deleteLead(leadId) {
    try {
        const res = await fetch(`${DELETE_LEAD}?lead_id=${leadId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return res.json();
    } catch (error) {
        console.error('Error removing lead from campaign:', error);
        throw error;
    }
}