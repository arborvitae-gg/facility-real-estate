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

let currentRecipients = [];

// Updated function to handle send inquiry from both row and bulk actions
function handleSendInquiry(leadIds = null) {
    // If no specific leadIds provided, get from selected checkboxes (bulk action)
    const selectedLeadIds = leadIds || getSelectedLeadIds();
    
    if (selectedLeadIds.length === 0) {
        alert('Please select at least one lead to send inquiry.');
        return;
    }

    // Get emails from selected leads
    const emails = getEmailsFromLeadIds(selectedLeadIds);
    
    if (emails.length === 0) {
        alert('No valid emails found in selected leads.');
        return;
    }

    initializeDraftModal();
    showEmailDraftModal('sendInquiry', null, emails);
}

// Get emails from lead IDs
function getEmailsFromLeadIds(leadIds) {
    return leadIds.map(leadId => {
        const lead = allLeads.find(lead => lead.id === leadId);
        return lead?.broker_email;
    }).filter(email => email && email.trim() !== '');
}

function renderRecipientPills() {
    const container = document.getElementById('recipient-pills-container');
    container.innerHTML = '';

    currentRecipients.forEach((email, index) => {
        const pill = document.createElement('div');
        pill.className = 'badge bg-primary d-flex align-items-center';
        pill.innerHTML = `
            ${email}
            <button type="button" class="btn-close btn-close-white ms-1" aria-label="Remove" data-email-index="${index}"></button>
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
        if (!currentRecipients.includes(email)) {
            currentRecipients.push(email);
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
        const recipientEmails = JSON.parse(data.recipients);
        data.recipients = recipientEmails.map(email => ({ email }));

        let leagueId = document.getElementById("league_id")?.value;
        const senderId = document.getElementById('email-sender').value;
        const replyTo = document.getElementById('email-reply-to').value;

        const requestBody = {
            recipients: data.recipients || [],
            subject: data.subject || '',
            body: data.body || '',
            sender_id: senderId || '',
            reply_to: replyTo || '',
            league_id: leagueId,
            cakemail_campaign_tag: "Agent:FacilityRealEstateScout"
        };

        fetch(GET_CAKEMAIL_SENDERS_TEST, { 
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