function handleEmailChoice(choice) {
    const emailChoice = document.getElementById('email-choice');
    const emailForm = document.getElementById('email-form');
    const draftSelectorContainer = document.getElementById('draft-selector-container');
    const sendPlaybookBtn = document.getElementById('send-playbook-btn');
    
    emailChoice.style.display = 'none';
    emailForm.style.display = 'block';
    sendPlaybookBtn.style.display = 'inline-block';
    
    if (choice === 'new') {
        draftSelectorContainer.style.display = 'none';
    } else {
        draftSelectorContainer.style.display = 'block';
        loadDraftsIntoSelector();
    }
}

let currentRecipients = []; // This will now store objects with {leadId, email}

// Updated function to handle send inquiry from both row and bulk actions
function handleSendInquiry(leadIds = null) {
    // If no specific leadIds provided, get from selected checkboxes (bulk action)
    const selectedLeadIds = leadIds || getSelectedLeadIds();
    
    if (selectedLeadIds.length === 0) {
        alert('Please select at least one lead to send inquiry.');
        return;
    }

    // Get recipient data from selected leads
    const recipientData = getRecipientDataFromLeadIds(selectedLeadIds);
    
    if (recipientData.length === 0) {
        alert('No valid emails found in selected leads.');
        return;
    }

    initializeDraftModal();
    showEmailDraftModal('sendInquiry', null, recipientData);
}

// Get recipient data (leadId and email) from lead IDs
function getRecipientDataFromLeadIds(leadIds) {
    return leadIds.map(leadId => {
        const lead = allLeads.find(lead => lead.id === leadId);
        if (lead?.broker_email && lead.broker_email.trim() !== '') {
            return {
                leadId: leadId,
                email: lead.broker_email
            };
        }
        return null;
    }).filter(recipient => recipient !== null);
}

function renderRecipientPills() {
    const container = document.getElementById('recipient-pills-container');
    container.innerHTML = '';

    currentRecipients.forEach((recipient, index) => {
        const pill = document.createElement('div');
        pill.className = 'badge bg-primary d-flex align-items-center';
        pill.innerHTML = `
            ${recipient.email}
            <button type="button" class="btn-close btn-close-white ms-1" aria-label="Remove" data-recipient-index="${index}"></button>
        `;
        container.appendChild(pill);
    });

    // Update hidden input
    document.getElementById('recipients-data').value = JSON.stringify(currentRecipients);
}

// Add recipient from input
function addRecipientFromInput() {
    const input = document.getElementById('recipient-input');
    const email = input.value.trim();

    if (email && isValidEmail(email)) {
        // Check if email already exists (for manual additions, we only check by email)
        const emailExists = currentRecipients.some(recipient => recipient.email === email);
        
        if (!emailExists) {
            // For manually added emails, we don't have a leadId, so we use null
            currentRecipients.push({
                leadId: null,
                email: email
            });
            renderRecipientPills();
            input.value = '';
        } else {
            alert('Email already added to recipients.');
        }
    } else {
        alert('Please enter a valid email address.');
    }
}

// Remove recipient
function removeRecipient(index) {
    currentRecipients.splice(index, 1);
    renderRecipientPills();
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function handleEmailSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Parse recipients from JSON string
    if (data.recipients) {
        const recipients = JSON.parse(data.recipients);
        
        let leagueId = document.getElementById("league_id")?.value;
        const senderId = document.getElementById('email-sender').value;
        const replyTo = document.getElementById('email-reply-to').value;

        const leadIds = recipients
            .map(recipient => recipient.leadId)
            .filter(leadId => leadId !== null);

        const requestBody = {
            recipients: recipients.map(recipient => ({
                email: recipient.email
            })),
            lead_ids: leadIds,
            subject: data.subject || '',
            body: data.body || '',
            sender_id: senderId || '',
            reply_to: replyTo || '',
            league_id: leagueId,
            cakemail_campaign_tag: "Agent:FacilityRealEstateScout"
        };

        console.log('Sending email with request body:', requestBody);

        fetch(CAKEMAIL_SEND, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log('Success:', data);
            // Close the modal on success
            const modal = bootstrap.Modal.getInstance(document.getElementById('email-draft-modal'));
            modal.hide();
            
            // Optional: Show success message
            alert('Email sent successfully!');
        })
        .catch((error) => {
            console.error('Error:', error);
            alert('Failed to send email: ' + error.message);
        });
    }
}

// You might also want to update any event listeners that use the removeRecipient function
// to handle the new data structure. For example:
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-close') && e.target.hasAttribute('data-recipient-index')) {
        const index = parseInt(e.target.getAttribute('data-recipient-index'));
        removeRecipient(index);
    }
});