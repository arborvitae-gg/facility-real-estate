// --- API ENDPOINTS ---
const N8N_BASE_URL = 'https://playbooksports.app.n8n.cloud';
const API_GET_OR_CREATE_ORG = `${N8N_BASE_URL}/webhook/donations/get-org`;
const API_GET_CAMPAIGNS = `${N8N_BASE_URL}/webhook/donations/get-campaigns`;
const API_RUN_CAMPAIGN = `${N8N_BASE_URL}/webhook/donations/run-campaign`;
const API_POLL_LEADS = `${N8N_BASE_URL}/webhook/fb6f21fa-2f44-4043-b3a7-1b520378d340`;
const API_UPDATE_STATUS = `${N8N_BASE_URL}/webhook/donations/update-status`;
const API_BULK_REMOVE_LEADS = `${N8N_BASE_URL}/webhook/donations/bulk-remove-leads`;
const API_EDIT_LEAD = `${N8N_BASE_URL}/webhook/donations/edit-lead`;
const API_REVISE_DRAFT = `${N8N_BASE_URL}/webhook/donations/revise-draft`;
const API_SAVE_DRAFT = `${N8N_BASE_URL}/webhook/donations/save-draft`;
const API_GET_DRAFTS = `${N8N_BASE_URL}/webhook/donations/get-drafts`;
const API_UPSERT_REDEMPTION_DATA = `${N8N_BASE_URL}/webhook/save-redemption-data`;
const API_GET_REDEMPTION_DATA = `${N8N_BASE_URL}/webhook/donations/get-redemption-data`;
const API_GENERATE_REDEMPTION_MESSAGE = `${N8N_BASE_URL}/webhook/donations/generate-redemption-message`;
const API_GET_CAKEMAIL_SENDERS = `${N8N_BASE_URL}/webhook/donations/get-cakemail-senders`;
const API_BULK_SEND_CAKEMAIL = `${N8N_BASE_URL}/webhook/donations/bulk-send-cakemail`;
const API_SEND_REDEMPTION_CAKEMAIL = `${N8N_BASE_URL}/webhook/donations/send-redemption-cakemail`;
const API_SEND_WINNER_EMAIL = `${N8N_BASE_URL}/webhook/donations/send-winner-email`;

// --- TEST ENDPOINTS ---
const TEST_BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook-test/facility-real-estate-scout';
const PROD_BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook/facility-real-estate-scout';

const CREATE_CAMPAIGN_ENDPOINT = `${TEST_BASE_URL}/post-campaign`;
const PROD_CREATE_CAMPAIGN_ENDPOINT = `${PROD_BASE_URL}/post-campaign`;

// --- DOM Elements ---
const views = {
    dashboard: document.getElementById('dashboard-view'),
    generator: document.getElementById('generator-view'),
    campaigns: document.getElementById('campaigns-view'),
    emailDrafts: document.getElementById('email-drafts-view'),
    results: document.getElementById('results-view'),
};

const dashboardChoices = { 
    new: document.getElementById('new-campaign-choice'), 
    existing: document.getElementById('existing-campaign-choice') 
};

const generator = {
    title: document.getElementById('generator-title'),
    form: document.getElementById('campaign-form'),

    campaignId: document.getElementById('campaign-id'),
    selectorDiv: document.getElementById('existing-campaign-selector-div'),
    selector: document.getElementById('existing-campaign-selector'),

    campaignName: document.getElementById('campaign-name'),

    minSF: document.getElementById('min-sf'),
    maxSF: document.getElementById('max-sf'),
    minCeilingHeight: document.getElementById('min-ceiling-height'),

    propertyFor: document.getElementById('property-for'),
    maxMonthlyRent: document.getElementById('max-monthly-rent'),
    maxSalePrice: document.getElementById('max-sale-price'),

    zipCode: document.getElementById('zip-code'),
    radius: document.getElementById('zip-radius'),

    keywords: document.getElementById('keywords-input'),
    otherReqs: document.getElementById('other-reqs'),

    submitBtn: document.getElementById('campaign-form').querySelector('button[type="submit"]'),
};

const resultsViewElements = {
    titleText: document.getElementById('results-title-text'),
    titleDate: document.getElementById('results-date'),
    openDraftModalBtn: document.getElementById('open-draft-modal-btn'),
    leadsTableBody: document.getElementById('leads-table-body'),
    searchInput: document.getElementById('search-leads-input'),
    statusFilter: document.getElementById('status-filter'),
    noLeadsMessage: document.getElementById('no-leads-message'),
    selectAllCheckbox: document.getElementById('select-all-leads-checkbox'),
    bulkActionsBtn: document.getElementById('bulk-actions-btn'),
    bulkActionsMain: document.getElementById('bulk-actions-main'),
    bulkActionsStatus: document.getElementById('bulk-actions-status'),
    bulkSendEmailBtn: document.getElementById('bulk-send-email-btn'),
};

const editLeadModalEl = document.getElementById('edit-lead-modal');
const editLeadForm = {
    form: document.getElementById('edit-lead-form'),
    id: document.getElementById('edit-lead-id'),
    contact: document.getElementById('edit-lead-contact'),
    email: document.getElementById('edit-lead-email'),
    phone: document.getElementById('edit-lead-phone'),
    submitBtn: document.getElementById('edit-lead-submit-btn')
};

const emailDraftModalEl = document.getElementById('email-draft-modal');
const emailDraft = {
    subject: document.getElementById('draft-subject'),
    body: document.getElementById('draft-body'),
    feedback: document.getElementById('ai-feedback'),
    reviseBtn: document.getElementById('revise-draft-btn'),
    copyBtn: document.getElementById('copy-draft-btn'),
    saveBtn: document.getElementById('save-draft-btn'),
    resendBtn: document.getElementById('resend-draft-btn'),
    toggleFeedbackBtn: document.getElementById('toggle-ai-feedback-btn'),
    feedbackSection: document.getElementById('ai-feedback-section')
};

const sendEmailModalEl = document.getElementById('send-email-modal');
const sendEmailModalElements = {
    choiceView: document.getElementById('send-email-choice-view'),
    editorView: document.getElementById('send-email-editor-view'),
    footer: document.getElementById('send-email-footer'),
    newDraftBtn: document.getElementById('send-email-new-draft-btn'),
    existingDraftBtn: document.getElementById('send-email-existing-draft-btn'),
    draftSelectorContainer: document.getElementById('send-email-draft-selector-container'),
    draftSelector: document.getElementById('send-email-draft-selector'),
    subject: document.getElementById('send-email-subject'),
    body: document.getElementById('send-email-body'),
    actionContainer: document.getElementById('send-email-action-container'),
    sender: document.getElementById('send-email-sender'),
    replyTo: document.getElementById('send-email-reply-to'),
    copyBtn: document.getElementById('send-email-copy-btn'),
    playbookBtn: document.getElementById('send-email-playbook-btn'),
    confirmBtn: document.getElementById('send-email-confirm-btn'),
    leadCountSpan: document.getElementById('send-email-lead-count'),
    backToChoiceBtn: document.getElementById('send-email-back-to-choice-btn'),
};

const redemptionModalEl = document.getElementById('send-redemption-modal');
const redemptionForm = {
    leadId: document.getElementById('redemption-lead-id'),
    toContainer: document.getElementById('redemption-to-container'),
    toInput: document.getElementById('redemption-to-input'),
    addEmailBtn: document.getElementById('redemption-add-email-btn'),
    subject: document.getElementById('redemption-subject'),
    message: document.getElementById('redemption-message'),
    link: document.getElementById('redemption-link'),
    copyBtn: document.getElementById('redemption-copy-btn'),
    sendEmailBtn: document.getElementById('redemption-send-email-btn'),
    openFormBtn: document.getElementById('redemption-open-form-btn'),
    aiGenerateBtn: document.getElementById('redemption-ai-generate-btn'),
    aiReviseBtn: document.getElementById('redemption-ai-revise-btn'),
    aiReviseContainer: document.getElementById('redemption-ai-revise-container'),
    aiRevisePrompt: document.getElementById('redemption-ai-revise-prompt'),
    senderActionContainer: document.getElementById('redemption-sender-action-container'),
    sender: document.getElementById('redemption-email-sender'),
    replyTo: document.getElementById('redemption-email-reply-to'),
    confirmBtn: document.getElementById('redemption-email-confirm-btn')
};

const recordRedemptionDrawerEl = document.getElementById('record-redemption-drawer');
const recordRedemptionForm = {
    leadId: document.getElementById('record-redemption-lead-id'),
    leadNameSpan: document.getElementById('redemption-drawer-lead-name'),
    schoolName: document.getElementById('record-redemption-school-name'),
    schoolContact: document.getElementById('record-redemption-school-contact'),
    winnerName: document.getElementById('record-redemption-winner-name'),
    winnerEmail: document.getElementById('record-redemption-winner-email'),
    winnerPhone: document.getElementById('record-redemption-winner-phone'),
    notes: document.getElementById('record-redemption-notes'),
    status: document.getElementById('record-redemption-status'),
    saveBtn: document.getElementById('record-redemption-save-btn'),
};

const winnerInstructionsEmailModalEl = document.getElementById('winnerInstructionsEmailModal');
const winnerEmailForm = {
    to: document.getElementById('winnerEmailTo'), // ADDED
    subject: document.getElementById('winnerEmailSubject'),
    body: document.getElementById('winnerEmailBody'),
    copyBtn: document.getElementById('copyWinnerEmailTextBtn'),
    sendBtn: document.getElementById('sendWinnerEmailBtn'),
    confirmBtn: document.getElementById('winner-email-confirm-btn'),
    senderActionContainer: document.getElementById('winner-sender-action-container'),
    sender: document.getElementById('winner-email-sender'),
    replyTo: document.getElementById('winner-email-reply-to'),
};

const campaignsListContainer = document.getElementById('campaigns-list');
const emailDraftsListContainer = document.getElementById('email-drafts-list');
const myCampaignsBtn = document.getElementById('my-campaigns-btn');
const myDraftsBtn = document.getElementById('my-drafts-btn');
const createNewDraftBtn = document.getElementById('create-new-draft-btn');
const backToDashboardFromGeneratorBtn = document.getElementById('back-to-dashboard-from-generator');
const backToDashboardFromCampaignsBtn = document.getElementById('back-to-dashboard-from-campaigns');
const backToDashboardFromDraftsBtn = document.getElementById('back-to-dashboard-from-drafts');
const backToPreviousViewBtn = document.getElementById('back-to-previous-view-btn');

let allCampaigns = [];
let allDrafts = [];
let currentLeads = [];
let organizationName = '';
let userEmail = 'test@example.com';
let currentOpenCampaignId = null;
let currentRunId = null;
let currentEmailDraft = { id: null, subject: '', body: '' };
let currentCampaignData = {};
let previousView = 'dashboard';
let editLeadModal;
let redemptionModal;
let recordRedemptionDrawer;
const emailDraftModal = new bootstrap.Modal(emailDraftModalEl || document.createElement('div'));
let sendEmailModal;
let loadingModal; 
let winnerEmailModal;
let notificationModal;
const loadingModalTextEl = document.getElementById('loading-modal-text');
let selectedLeadIds = new Set();

 
function showView(viewName) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}

function showLoadingModal(message = 'Loading...') {
    loadingModalTextEl.textContent = message;
    if (loadingModal) loadingModal.show();
}

function hideLoadingModal() {
    if (loadingModal) loadingModal.hide();
}

async function initializeApp() {
    loadingModal = new bootstrap.Modal(document.getElementById('loading-modal'));
    sendEmailModal = new bootstrap.Modal(sendEmailModalEl);
    editLeadModal = new bootstrap.Modal(editLeadModalEl);
    redemptionModal = new bootstrap.Modal(redemptionModalEl);
    recordRedemptionDrawer = new bootstrap.Offcanvas(recordRedemptionDrawerEl);
    winnerEmailModal = new bootstrap.Modal(winnerInstructionsEmailModalEl);
    notificationModal = new bootstrap.Modal(document.getElementById('notification-modal'));

    showLoadingModal('Setting everything up...');
    try {
        let leagueId = document.getElementById("league_id")?.value;
        leagueId = (!leagueId || leagueId.includes("{{")) ? 1001 : leagueId;
        const orgResponse = await fetch(API_GET_OR_CREATE_ORG, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ league_id: leagueId, action: 'get_or_create_org' })
        });
        if (!orgResponse.ok) throw new Error(`Get Org API failed: ${orgResponse.status}`);
        const orgDataArray = await orgResponse.json();
        if (!orgDataArray || orgDataArray.length === 0) throw new Error("Org data is not valid.");
        const orgData = orgDataArray[0];
        if (!orgData.id || !orgData.name) throw new Error("Org data missing 'id' or 'name'.");
        document.getElementById('organization_id').value = orgData.id;
        organizationName = orgData.name;
        userEmail = orgData.email || 'test@example.com';
        await fetchCampaigns();
    } catch (error) {
        console.error("Initialization failed:", error);
        alert(`Could not initialize the application: ${error.message}`);
    } finally {
        hideLoadingModal();
    }
    editLeadForm.form.addEventListener('submit', handleEditLeadSubmit);

    redemptionForm.addEmailBtn.addEventListener('click', () => {
        const email = redemptionForm.toInput.value.trim();
        if (email) addEmailTag(email);
        redemptionForm.toInput.value = '';
    });

    redemptionForm.toContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-close')) e.target.parentElement.remove();
    });

    redemptionForm.copyBtn.addEventListener('click', async () => {
        await copyToClipboard(redemptionForm.link.value, redemptionForm.copyBtn, '<i class="bi bi-clipboard"></i>');
    });

    redemptionForm.sendEmailBtn.addEventListener('click', handleSendRedemptionEmail);
    redemptionForm.confirmBtn.addEventListener('click', confirmSendRedemptionEmail);
    redemptionForm.openFormBtn.addEventListener('click', handleOpenRedemptionDrawer);
    
    redemptionForm.aiGenerateBtn.addEventListener('click', () => handleAIGenerateRedemptionMessage(false));
    redemptionForm.aiReviseBtn.addEventListener('click', () => handleAIGenerateRedemptionMessage(true));

    document.getElementById('record-redemption-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        setLoading(recordRedemptionForm.saveBtn, true);
        const { success } = await saveRedemptionData();
        setLoading(recordRedemptionForm.saveBtn, false);
        if (success) {
            alert('Redemption data saved successfully!');
            recordRedemptionDrawer.hide();
            renderLeads(currentLeads);
        }
    });
    
    winnerEmailForm.copyBtn.addEventListener('click', async () => {
        const subject = winnerEmailForm.subject.value;
        const body = winnerEmailForm.body.value;
        const fullText = `Subject: ${subject}\n\n${body}`;
        await copyToClipboard(fullText, winnerEmailForm.copyBtn, '<i class="bi bi-clipboard"></i> Copy Text');
    });

    winnerEmailForm.sendBtn.addEventListener('click', handleSendWinnerEmail);
    winnerEmailForm.confirmBtn.addEventListener('click', confirmSendWinnerEmail);

    emailDraft.resendBtn.addEventListener('click', () => {
        if (selectedLeadIds.size === 0) {
            alert('Please select leads from the table before resending.');
            return;
        }

        // Get the current draft content
        const subject = emailDraft.subject.value;
        const body = emailDraft.body.value;

        // Close the current draft modal
        emailDraftModal.hide();

        // Open the main send modal, pre-filled with the draft content
        openSendEmailModal(); 
        
        // Pre-fill the content and switch to the editor view
        sendEmailModalElements.subject.value = subject;
        sendEmailModalElements.body.value = body;
        showSendEmailEditor(false); // Show editor, hide draft selector
    });
}

async function copyToClipboard(textToCopy, buttonElement, originalContent) {
    try {
        await navigator.clipboard.writeText(textToCopy);
        const originalHTML = buttonElement.innerHTML;
        buttonElement.innerHTML = '<i class="bi bi-check-lg"></i> Copied!';
        buttonElement.classList.add('copied');
        setTimeout(() => {
            buttonElement.innerHTML = originalHTML;
            buttonElement.classList.remove('copied');
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy text.');
    }
}

async function fetchCampaigns() {
    const orgId = document.getElementById('organization_id').value;
    if (!orgId) return;
    const campaignsResponse = await fetch(`${API_GET_CAMPAIGNS}?organization_id=${orgId}`);
    if (!campaignsResponse.ok) throw new Error(`Get Campaigns API failed: ${campaignsResponse.status}`);
    const rawCampaigns = await campaignsResponse.json();
    allCampaigns = rawCampaigns.filter(c => c && c.id && c.title).map(c => ({
        ...c,
        item_description: c.item_description || c.title 
    }));
    allCampaigns.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    generator.selector.innerHTML = '<option selected disabled>-- Select a previous campaign --</option>';
    allCampaigns.forEach(campaign => {
        const option = new Option(campaign.title, campaign.id);
        generator.selector.appendChild(option);
    });
}

async function fetchAndRenderDrafts({ populateSelector = false, manageLoading = true } = {}) {
    if (manageLoading) {
        showLoadingModal('Loading drafts...');
    }
    const orgId = document.getElementById('organization_id').value;
    if (!orgId) {
        if (manageLoading) hideLoadingModal();
        return;
    }
    try {
        const response = await fetch(`${API_GET_DRAFTS}?organization_id=${orgId}`);
        if (!response.ok) throw new Error('Could not fetch drafts.');
        allDrafts = await response.json();
        allDrafts.sort((a,b) => new Date(b.created_at) - new Date(a.created_at));

        emailDraftsListContainer.innerHTML = '';
        if (allDrafts.length === 0) {
            emailDraftsListContainer.innerHTML = '<div class="card"><div class="card-body text-center text-muted">You have no saved email drafts.</div></div>';
        } else {
            const template = document.getElementById('email-draft-card-template');
            allDrafts.forEach(draft => {
                const card = template.content.cloneNode(true);
                card.querySelector('.draft-subject').textContent = draft.subject;
                card.querySelector('.draft-date').textContent = `Saved: ${new Date(draft.created_at).toLocaleString()}`;
                card.querySelector('.clickable-card').addEventListener('click', () => openDraftModal(draft));
                emailDraftsListContainer.appendChild(card);
            });
        }
        
        if (populateSelector) {
            const selector = sendEmailModalElements.draftSelector;
            selector.innerHTML = '<option selected value="">-- Select an existing draft --</option>';
            allDrafts.forEach(draft => {
                const option = new Option(draft.subject, draft.id);
                selector.appendChild(option);
            });
        }
    } catch (error) {
        console.error(error);
        emailDraftsListContainer.innerHTML = `<div class="alert alert-danger">Failed to load email drafts.</div>`;
    } finally {
        if (manageLoading) {
            hideLoadingModal();
        }
    }
}

myCampaignsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    renderCampaignsList();
    showView('campaigns');
});

myDraftsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    fetchAndRenderDrafts({});
    showView('emailDrafts');
});

createNewDraftBtn.addEventListener('click', () => {
    generator.campaignId.value = '';
    currentCampaignData = {};
    openDraftModal({ id: null, subject: '', body: '' });
});

dashboardChoices.new.addEventListener('click', () => {
    generator.form.reset();
    generator.title.textContent = "Create a New Campaign";
    generator.campaignId.value = '';
    generator.selectorDiv.style.display = 'none';
    showView('generator');
});

dashboardChoices.existing.addEventListener('click', () => {
    generator.form.reset();
    generator.title.textContent = "Generate Leads for an Existing Campaign";
    generator.campaignId.value = '';
    generator.selectorDiv.style.display = allCampaigns.length > 0 ? 'block' : 'none';
    showView('generator');
});

backToDashboardFromGeneratorBtn.addEventListener('click', () => showView('dashboard'));
backToDashboardFromCampaignsBtn.addEventListener('click', () => showView('dashboard'));
backToDashboardFromDraftsBtn.addEventListener('click', () => showView('dashboard'));
backToPreviousViewBtn.addEventListener('click', () => {
    if(previousView === 'campaigns') {
            renderCampaignsList();
    }
    showView(previousView);
});

function renderCampaignsList() {
    campaignsListContainer.innerHTML = '';
    if (allCampaigns.length === 0) {
        campaignsListContainer.innerHTML = '<div class="card"><div class="card-body text-center text-muted">Start by creating your first campaign!</div></div>';
        return;
    }
    const template = document.getElementById('campaign-card-template');
    allCampaigns.forEach(campaign => {
        const card = template.content.cloneNode(true);
        card.querySelector('.campaign-title').textContent = campaign.title;
        card.querySelector('.campaign-date').textContent = `Created: ${new Date(campaign.created_at).toLocaleString()}`;
        card.querySelector('.clickable-card').addEventListener('click', () => fetchAndDisplayLeads(campaign));
        campaignsListContainer.appendChild(card);
    });
}

async function fetchAndDisplayLeads(campaign, runIdToFetch = null) {
    currentRunId = runIdToFetch;
    currentOpenCampaignId = campaign.id;
    previousView = 'campaigns'; 
    
    showLoadingModal('Fetching existing leads...');
    showView('results');
    resultsViewElements.titleText.textContent = `Leads for: ${campaign.title}`;
    resultsViewElements.titleDate.textContent = `Created: ${new Date(campaign.created_at).toLocaleString()}`;
    resultsViewElements.openDraftModalBtn.style.display = 'inline-block';
    resultsViewElements.openDraftModalBtn.disabled = false;
    backToPreviousViewBtn.innerHTML = '<i class="bi bi-arrow-left"></i> Back to My Campaigns';
    
    try {
        let pollingUrl = `${API_POLL_LEADS}?campaign_id=${campaign.id}`;
        if (runIdToFetch) {
            pollingUrl += `&run_id=${runIdToFetch}`;
        }
        const response = await fetch(pollingUrl);
        if (response.status !== 200) throw new Error(`Failed to fetch leads. Status: ${response.status}`);
        const data = await response.json();
        currentLeads = data[0]?.leads || [];

        // --- MODIFIED LOGIC START ---
        // Check if any leads have completed redemption forms
        const hasCompletedRedemptions = currentLeads.some(lead =>
            lead.schoolAuctionDonationAgentRedemptionForms &&
            lead.schoolAuctionDonationAgentRedemptionForms.length > 0 &&
            (lead.schoolAuctionDonationAgentRedemptionForms[0].winner_name || lead.schoolAuctionDonationAgentRedemptionForms[0].winner_email)
        );

        if (hasCompletedRedemptions) {
            // Set the message and show the modal
            document.getElementById('notification-modal-body').textContent = 'Some leads have winner details filled out. Please look for the red dot next to the organization name to see which ones.';
            notificationModal.show();
        }
        // --- MODIFIED LOGIC END ---

        renderLeads(currentLeads, campaign.created_at);
    } catch(error) {
        console.error("Error fetching leads:", error);
        renderLeads([], campaign.created_at);
        resultsViewElements.noLeadsMessage.innerHTML = `<div class="alert alert-danger mb-0">Could not load leads for this campaign. ${error.message}</div>`;
    } finally {
        hideLoadingModal();
    }
}

generator.selector.addEventListener('change', (e) => {
    const selectedCampaign = allCampaigns.find(c => c.id == e.target.value);
    if (selectedCampaign) {
        generator.campaignId.value = selectedCampaign.id;
        generator.itemToDonate.value = selectedCampaign.item_description || '';
        generator.retailValue.value = selectedCampaign.retail_value || '';
        generator.campaignName.value = selectedCampaign.title || '';
        generator.marketingBlurb.value = selectedCampaign.suggested_marketing_blurb || '';
        generator.redemptionMethod.value = selectedCampaign.redemption_method || 'Promo Code';
        generator.campaignType.value = selectedCampaign.type || 'K-12 Schools';
        generator.maxLeads.value = selectedCampaign.max_leads || '10';
    }
});


// async function generateLeads(event)
// submit form in generator page
generator.form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // showLoadingModal('Kicking off the search...');
    // resultsViewElements.leadsTableBody.innerHTML = '';
    // resultsViewElements.noLeadsMessage.style.display = 'none';

    // previousView = 'dashboard';
    
    // currentCampaignData = {
        
    //     user_email: userEmail,
    //     title: generator.campaignName.value,
    //     organization_name: organizationName,
    // };

    const formData = {
        // ...currentCampaignData,
        user_email: userEmail,
        organization_id: document.getElementById('organization_id').value,
        organization_name: organizationName,
        
        campaign_id: generator.campaignId.value || null,
        campaign_name: generator.campaignName.value,

        min_sf: generator.minSF.value,
        max_sf: generator.maxSF.value,
        min_ceiling_height: generator.minCeilingHeight.value,

        property_for: generator.propertyFor.value,
        max_monthly_rent: generator.maxMonthlyRent.value,
        max_sale_price: generator.maxSalePrice.value,

        keywords: generator.keywords.value,
        other_reqs: generator.otherReqs.value,

        zip_code: generator.zipCode.value,
        zip_radius: generator.radius.value.replace(' miles', ''),
    };

    const response = await fetch('PROD_CREATE_CAMPAIGN_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    });
    const result = await response.json(); 
    
    // try {
    //     const response = await fetch(CREATE_CAMPAIGN_ENDPOINT, {
    //         method: 'POST',
    //         headers: { 'Content-Type': 'application/json' },
    //         body: JSON.stringify(formData)
    //     });
    //     const result = await response.json(); 
    //     if (!response.ok) throw new Error(result.message || 'Failed to start process');
    //     if (!result.run_id || !result.campaign_id) throw new Error('API did not return a valid run_id and campaign_id.');
        
    //     currentOpenCampaignId = result.campaign_id;
    //     currentRunId = result.run_id; 
    //     generator.campaignId.value = result.campaign_id;
    //     currentEmailDraft = result.draft;

    //     if (currentEmailDraft) {
    //         currentEmailDraft.campaign_id = result.campaign_id;
    //     }

    //     resultsViewElements.openDraftModalBtn.disabled = false;

    //     await fetchCampaigns();
    //     pollForResults(result.run_id, result.campaign_id, campaignCreationDate.toISOString());

    // } catch (error) {
    //     console.error("Error starting campaign:", error);
    //     alert(`Failed to start process: ${error.message}`);
    //     showView('generator');
    //     hideLoadingModal();
    // } finally {
    //     setLoading(generator.submitBtn, false);
    // }
});

// generator.form.addEventListener('submit', async (e) => {
//     e.preventDefault();
    
//     showLoadingModal('Kicking off the search...');
//     resultsViewElements.leadsTableBody.innerHTML = '';
//     resultsViewElements.noLeadsMessage.style.display = 'none';

//     previousView = 'dashboard';
    
//     const campaignTitle = generator.campaignName.value;

//     currentCampaignData = {
        
//         user_email: userEmail,
//         title: campaignTitle,
//         organization_name: organizationName,
//         // item_description: generator.itemToDonate.value,
//         // retail_value: generator.retailValue.value,
//         // suggested_marketing_blurb: generator.marketingBlurb.value,
//     };

//     const formData = {
//         // ...currentCampaignData,
//         user_email: userEmail,
//         organization_name: organizationName,
        
//         id: generator.campaignId.value || null,
//         organization_id: document.getElementById('organization_id').value,
//         redemption_method: generator.redemptionMethod.value,
//         type: generator.campaignType.value,
//         target_zip: generator.zipCode.value,
//         radius: generator.radius.value.replace(' miles', ''),
//         max_leads: generator.maxLeads.value,
//     };

//     setLoading(generator.submitBtn, true);
//     showView('results');
//     resultsViewElements.titleText.textContent = `Leads for: ${campaignTitle}`;
//     const campaignCreationDate = new Date();
//     resultsViewElements.titleDate.textContent = `Created: ${campaignCreationDate.toLocaleString()}`;
//     resultsViewElements.openDraftModalBtn.style.display = 'inline-block';
//     resultsViewElements.openDraftModalBtn.disabled = true;
//     backToPreviousViewBtn.innerHTML = '<i class="bi bi-arrow-left"></i> Back to Dashboard';
    
//     try {
//         const response = await fetch(API_RUN_CAMPAIGN, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(formData)
//         });
//         const result = await response.json(); 
//         if (!response.ok) throw new Error(result.message || 'Failed to start process');
//         if (!result.run_id || !result.campaign_id) throw new Error('API did not return a valid run_id and campaign_id.');
        
//         currentOpenCampaignId = result.campaign_id;
//         currentRunId = result.run_id; 
//         generator.campaignId.value = result.campaign_id;
//         currentEmailDraft = result.draft;

//         if (currentEmailDraft) {
//             currentEmailDraft.campaign_id = result.campaign_id;
//         }

//         resultsViewElements.openDraftModalBtn.disabled = false;

//         await fetchCampaigns();
//         pollForResults(result.run_id, result.campaign_id, campaignCreationDate.toISOString());

//     } catch (error) {
//         console.error("Error starting campaign:", error);
//         alert(`Failed to start process: ${error.message}`);
//         showView('generator');
//         hideLoadingModal();
//     } finally {
//         setLoading(generator.submitBtn, false);
//     }
// });

function setLoading(button, isLoading) {
    if (!button) return;
    const text = button.querySelector('.btn-text');
    const spinner = button.querySelector('.spinner-border');
    button.disabled = isLoading;
    if (text) text.style.display = isLoading ? 'none' : 'inline';
    if (spinner) spinner.style.display = isLoading ? 'inline-block' : 'none';
}

function pollForResults(runId, campaignId, campaignCreationDate) {
    showLoadingModal('Searching for organizations...');
    let attempts = 0;
    const maxAttempts = 60;
    const pollingUrl = `${API_POLL_LEADS}?run_id=${runId}&campaign_id=${campaignId}`;
    
    const poller = setInterval(async () => {
        if (attempts++ >= maxAttempts) {
            clearInterval(poller);
            hideLoadingModal();
            renderLeads([], campaignCreationDate);
            resultsViewElements.noLeadsMessage.innerHTML = `<div class="alert alert-danger mb-0">Process timed out. Please try again or contact support.</div>`;
            return;
        }
        try {
            const leadRes = await fetch(pollingUrl);
            if (leadRes.status === 200) {
                clearInterval(poller);
                const finalData = await leadRes.json();
                currentLeads = finalData[0]?.leads || [];
                renderLeads(currentLeads, campaignCreationDate);
                hideLoadingModal();
            } else if (leadRes.status !== 202) {
                throw new Error(`Polling request failed with status: ${leadRes.status}`);
            }
        } catch (e) {
            console.error("Polling error:", e);
            renderLeads([], campaignCreationDate);
            resultsViewElements.noLeadsMessage.innerHTML = `<div class="alert alert-danger mb-0">An error occurred while fetching results: ${e.message}</div>`;
            hideLoadingModal();
            clearInterval(poller);
        }
    }, 10000);
}

const statusOptions = [
    { value: "New", text: "New", class: "status-new" },
    { value: "Contacted", text: "Contacted", class: "status-contacted" },
    { value: "Interested", text: "Interested", class: "status-interested" },
    { value: "Donated", text: "Accepted", class: "status-donated" },
    { value: "Not Interested", text: "Skip", class: "status-not_interested" },
];

function updateStatusColor(selectElement) {
    selectElement.className = 'form-select status-select'; 
    const statusClass = statusOptions.find(opt => opt.value === selectElement.value)?.class;
    if (statusClass) {
        selectElement.classList.add(statusClass);
    }
}

async function handleSingleStatusUpdate(leadId, newStatus) {
    const lead = currentLeads.find(l => l.id === leadId);
    const originalStatus = lead ? lead.status : 'New';
    try {
        const response = await fetch(API_UPDATE_STATUS, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ lead_id: leadId, new_status: newStatus })
        });
        if (!response.ok) throw new Error('Failed to update status in DB');
        
        if(lead) {
            lead.status = newStatus;
            lead.last_contact = new Date().toISOString();
            renderLeads(currentLeads);
        }

    } catch(error) {
        console.error("Error updating lead status:", error);
        alert('Could not update status. Reverting change.');
        const row = resultsViewElements.leadsTableBody.querySelector(`tr[data-lead-id="${leadId}"]`);
        if(row) {
            const select = row.querySelector('.status-select');
            select.value = originalStatus;
            updateStatusColor(select);
        }
    }
}

function renderLeads(leads, campaignCreationDate) {
    const tableBody = resultsViewElements.leadsTableBody;
    const noLeadsMsg = resultsViewElements.noLeadsMessage;
    tableBody.innerHTML = '';
    selectedLeadIds.clear();
    
    if (leads.length === 0) {
        noLeadsMsg.innerHTML = `<div class="alert alert-info mb-0">No potential leads were found for this campaign.</div>`;
        noLeadsMsg.style.display = 'block';
        return;
    }
    noLeadsMsg.style.display = 'none';

    const template = document.getElementById('lead-row-template');
    
    leads.forEach((lead) => {
        const rowFragment = template.content.cloneNode(true);
        const mainTr = rowFragment.querySelector('.accordion-toggle');
        const collapseRow = rowFragment.querySelector('.collapse');
        const schoolNameCell = mainTr.querySelector('.school-name');
        const emailWinnerAction = mainTr.querySelector('.email-winner-action');

        schoolNameCell.textContent = lead.school_name || 'N/A';

        if (lead.schoolAuctionDonationAgentRedemptionForms && lead.schoolAuctionDonationAgentRedemptionForms.length > 0) {
            const redemptionData = lead.schoolAuctionDonationAgentRedemptionForms[0];
            if (redemptionData && (redemptionData.winner_name || redemptionData.winner_email)) {
                
                // --- MODIFICATION: Add red dot indicator ---
                const redDot = document.createElement('span');
                redDot.innerHTML = '<i class="bi bi-circle-fill text-danger me-2" style="font-size: 0.5rem; vertical-align: middle;"></i>';
                schoolNameCell.prepend(redDot); // Add the dot before the school name
                
                if (emailWinnerAction) {
                    emailWinnerAction.style.display = 'block';
                    emailWinnerAction.addEventListener('click', (e) => {
                        e.preventDefault();
                        const currentCampaign = allCampaigns.find(c => c.id == currentOpenCampaignId);
                        if (currentCampaign) {
                            showWinnerInstructionsModal(currentCampaign, lead, redemptionData);
                        } else {
                            alert("Error: Could not find campaign data to compose the email.");
                        }
                    });
                }
            }
        }
        
        const uniqueId = `collapse-lead-${lead.id}`;
        mainTr.setAttribute('data-bs-target', `#${uniqueId}`);
        collapseRow.id = uniqueId;

        mainTr.dataset.leadId = lead.id;
        
        mainTr.querySelector('.contact-name').textContent = lead.contact_name || 'Not Provided';
        mainTr.querySelector('.contact-email').textContent = lead.email || 'Not Provided';
        mainTr.querySelector('.contact-phone').textContent = lead.phone || 'Not Provided';
        const lastContact = lead.last_contact || lead.created_at;
        mainTr.querySelector('.last-contact-date').textContent = new Date(lastContact).toLocaleDateString();

        const statusCell = mainTr.querySelector('.status-cell');
        const statusSelect = document.createElement('select');
        statusSelect.className = 'form-select status-select';
        statusOptions.forEach(opt => {
            const option = new Option(opt.text, opt.value);
            statusSelect.add(option);
        });
        statusSelect.value = lead.status || 'New';
        statusSelect.addEventListener('change', (e) => {
            updateStatusColor(e.target);
            handleSingleStatusUpdate(lead.id, e.target.value);
        });
        statusCell.appendChild(statusSelect);
        updateStatusColor(statusSelect); 

        const redemptionLink = mainTr.querySelector('.send-redemption-action');
        if(lead.status === 'Interested') {
            redemptionLink.style.display = 'block';
            redemptionLink.dataset.leadId = lead.id;
        }

        const willingToProceedListItem = mainTr.querySelector('.willing-to-proceed-action').parentElement;
        if (lead.status === 'Donated') {
            willingToProceedListItem.style.display = 'none';
        }

        mainTr.querySelector('.willing-to-proceed-action').addEventListener('click', (e) => {
            e.preventDefault();
            if (lead.status !== 'Donated') {
                statusSelect.value = 'Donated';
                updateStatusColor(statusSelect);
                handleSingleStatusUpdate(lead.id, 'Donated');
            }
        });

        mainTr.querySelector('.edit-lead-action').addEventListener('click', (e) => {
            e.preventDefault();
            openEditLeadModal(lead);
        });

        mainTr.querySelector('.lead-checkbox').addEventListener('change', (e) => {
            const leadId = e.target.closest('tr').dataset.leadId;
            if (e.target.checked) {
                selectedLeadIds.add(leadId);
            } else {
                selectedLeadIds.delete(leadId);
            }
            updateBulkActionsUI();
        });

        const detailsSpan = collapseRow.querySelector('.fundraising-details');
        const urlLink = collapseRow.querySelector('.source-url');
        const urlParagraph = urlLink.parentElement;

        detailsSpan.textContent = lead.fundraising_details || 'No specific reason provided.';
        if (lead.source_url) {
            urlLink.href = lead.source_url;
            urlLink.textContent = lead.source_url;
            urlParagraph.style.display = 'block';
        } else {
            urlParagraph.style.display = 'none';
        }
        
        tableBody.appendChild(rowFragment);
    });
    updateBulkActionsUI();
}

function openEditLeadModal(lead) {
    editLeadForm.id.value = lead.id;
    editLeadForm.contact.value = lead.contact_name || '';
    editLeadForm.email.value = lead.email || '';
    editLeadForm.phone.value = lead.phone || '';
    editLeadModal.show();
}

async function handleEditLeadSubmit(e) {
    e.preventDefault();
    const leadId = editLeadForm.id.value;
    const payload = {
        lead_id: leadId,
        contact_name: editLeadForm.contact.value,
        email: editLeadForm.email.value,
        phone: editLeadForm.phone.value
    };

    setLoading(editLeadForm.submitBtn, true);
    try {
        const response = await fetch(API_EDIT_LEAD, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update lead.');
        }
        const leadToUpdate = currentLeads.find(l => l.id.toString() === leadId.toString());
        if (leadToUpdate) {
            leadToUpdate.contact_name = payload.contact_name;
            leadToUpdate.email = payload.email;
            leadToUpdate.phone = payload.phone;
        }
        const rowToUpdate = resultsViewElements.leadsTableBody.querySelector(`tr[data-lead-id="${leadId}"]`);
        if (rowToUpdate) {
            rowToUpdate.querySelector('.contact-name').textContent = payload.contact_name || 'Not Provided';
            rowToUpdate.querySelector('.contact-email').textContent = payload.email || 'Not Provided';
            rowToUpdate.querySelector('.contact-phone').textContent = payload.phone || 'Not Provided';
        }
        editLeadModal.hide();
    } catch (error) {
        console.error('Error updating lead:', error);
        alert(`Error: ${error.message}`);
    } finally {
        setLoading(editLeadForm.submitBtn, false);
    }
}

function updateBulkActionsUI() {
    const numSelected = selectedLeadIds.size;
    resultsViewElements.bulkActionsBtn.disabled = numSelected === 0;
    
    const totalVisibleRows = resultsViewElements.leadsTableBody.querySelectorAll('tr.accordion-toggle:not([style*="display: none"])').length;
    const numVisibleSelected = Array.from(selectedLeadIds).filter(id => {
        return resultsViewElements.leadsTableBody.querySelector(`tr[data-lead-id="${id}"]:not([style*="display: none"])`);
    }).length;

    if (totalVisibleRows > 0 && numVisibleSelected === totalVisibleRows) {
        resultsViewElements.selectAllCheckbox.checked = true;
        resultsViewElements.selectAllCheckbox.indeterminate = false;
    } else if (numVisibleSelected > 0) {
        resultsViewElements.selectAllCheckbox.checked = false;
        resultsViewElements.selectAllCheckbox.indeterminate = true;
    } else {
        resultsViewElements.selectAllCheckbox.checked = false;
        resultsViewElements.selectAllCheckbox.indeterminate = false;
    }
}

resultsViewElements.selectAllCheckbox.addEventListener('change', (e) => {
    const isChecked = e.target.checked;
    const visibleCheckboxes = resultsViewElements.leadsTableBody.querySelectorAll('tr.accordion-toggle:not([style*="display: none"]) .lead-checkbox');
    visibleCheckboxes.forEach(checkbox => {
        checkbox.checked = isChecked;
        const leadId = checkbox.closest('tr').dataset.leadId;
        if (isChecked) {
            selectedLeadIds.add(leadId);
        } else {
            selectedLeadIds.delete(leadId);
        }
    });
    updateBulkActionsUI();
});

async function handleBulkStatusUpdate(newStatus) {
    const leadIds = Array.from(selectedLeadIds);
    if(leadIds.length === 0) return;

    const statusTextMap = { 'Donated': 'Accepted', 'Not Interested': 'Skip' };
    const displayStatus = statusTextMap[newStatus] || newStatus;
    showLoadingModal(`Updating ${leadIds.length} leads to "${displayStatus}"...`);

    try {
        const response = await fetch(API_UPDATE_STATUS, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ lead_ids: leadIds, new_status: newStatus })
        });

        if(!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to update statuses.');
        }
        
        const currentCampaign = allCampaigns.find(c => c.id === currentOpenCampaignId);
        if (currentCampaign) {
            await fetchAndDisplayLeads(currentCampaign, currentRunId);
        }
        selectedLeadIds.clear();
        updateBulkActionsUI();

    } catch (error) {
        console.error("Bulk update error:", error);
        alert(`Error updating leads: ${error.message}`);
    } finally {
        hideLoadingModal();
    }
}

async function handleBulkRemove() {
    const leadIds = Array.from(selectedLeadIds);
    if (leadIds.length === 0) {
        alert("No leads selected.");
        return;
    }

    if (!confirm(`Are you sure you want to remove ${leadIds.length} selected lead(s)? This action cannot be undone.`)) {
        return; 
    }

    showLoadingModal(`Removing ${leadIds.length} lead(s)...`);

    try {
        const response = await fetch(API_BULK_REMOVE_LEADS, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ lead_ids: leadIds })
        });

        if (!response.ok) {
            throw new Error('Failed to remove leads on the server.');
        }

        // UI update on success:
        leadIds.forEach(id => {
            const row = resultsViewElements.leadsTableBody.querySelector(`tr[data-lead-id="${id}"]`);
            if (row) {
                const nextRow = row.nextElementSibling;
                row.remove();
                if (nextRow) nextRow.remove(); // Remove the accordion content row as well
            }
        });
        currentLeads = currentLeads.filter(lead => !leadIds.includes(String(lead.id)));

        selectedLeadIds.clear(); 
        updateBulkActionsUI();

        if (currentLeads.length === 0) {
            renderLeads([], new Date().toISOString());
        }

    } catch (error) {
        console.error("Bulk remove error:", error);
        alert(`Error removing leads: ${error.message}`);
    } finally {
        hideLoadingModal();
    }
}
document.getElementById('bulk-remove-btn').addEventListener('click', (e) => {
    e.preventDefault();
    handleBulkRemove();
});


document.getElementById('update-status-btn').addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    resultsViewElements.bulkActionsMain.style.display = 'none';
    resultsViewElements.bulkActionsStatus.style.display = 'block';
});

document.getElementById('status-back-btn').addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    resultsViewElements.bulkActionsMain.style.display = 'block';
    resultsViewElements.bulkActionsStatus.style.display = 'none';
});

resultsViewElements.bulkActionsStatus.addEventListener('click', (e) => {
    if (e.target.matches('a[data-status]')) {
        e.preventDefault();
        const newStatus = e.target.dataset.status;
        handleBulkStatusUpdate(newStatus);
    }
});


function filterLeads() {
    const searchTerm = resultsViewElements.searchInput.value.toLowerCase();
    const statusFilter = resultsViewElements.statusFilter.value;
    const rows = resultsViewElements.leadsTableBody.querySelectorAll('tr.accordion-toggle');

    rows.forEach(row => {
        const schoolName = row.querySelector('.school-name')?.textContent.toLowerCase() || '';
        const contactName = row.querySelector('.contact-name')?.textContent.toLowerCase() || '';
        const statusSelect = row.querySelector('.status-select');
        let currentStatusValue = statusSelect ? statusSelect.value : '';
        
        const textMatch = schoolName.includes(searchTerm) || contactName.includes(searchTerm);
        const statusMatch = (statusFilter === 'all') || (currentStatusValue === statusFilter);

        const collapseRow = row.nextElementSibling;

        if (textMatch && statusMatch) {
            row.style.display = '';
            if(collapseRow) collapseRow.style.display = '';
        } else {
            row.style.display = 'none';
            if(collapseRow) collapseRow.style.display = 'none';
        }
    });
    updateBulkActionsUI();
}
resultsViewElements.searchInput.addEventListener('input', filterLeads);
resultsViewElements.statusFilter.addEventListener('change', filterLeads);

resultsViewElements.leadsTableBody.addEventListener('click', function(event) {
    const interactiveSelector = 'input, select, a, button, [data-bs-toggle="dropdown"]';

    if (event.target.closest(interactiveSelector)) {
        if (event.target.matches('.send-redemption-action')) {
            event.preventDefault();
            const leadId = event.target.dataset.leadId;
            const lead = currentLeads.find(l => l.id.toString() === leadId.toString());
            if (lead) {
                openRedemptionModal(lead);
            }
        }
        return;
    }

    const row = event.target.closest('tr.accordion-toggle');

    if (row) {
        const collapseTr = row.nextElementSibling;
        if (collapseTr) {
            const collapseElement = collapseTr.querySelector('.collapse');
            if (collapseElement) {
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseElement);
                bsCollapse.toggle();
            }
        }
    }
});

function openDraftModal(draft) {
    currentEmailDraft = {
        id: draft.id || null, 
        subject: draft.subject,
        body: draft.body,
        campaign_id: draft.campaign_id || null 
    };
    emailDraft.subject.value = currentEmailDraft.subject || '';
    emailDraft.body.value = currentEmailDraft.body || '';
    emailDraft.feedback.value = '';
    emailDraft.feedbackSection.style.display = 'none';
    emailDraft.toggleFeedbackBtn.style.display = 'block';
    
    // Enable the button only if leads are selected.
    emailDraft.resendBtn.disabled = selectedLeadIds.size === 0;

    emailDraftModal.show();
}

resultsViewElements.openDraftModalBtn.addEventListener('click', () => {
    const savedDraft = allDrafts.find(d => d.campaign_id == currentOpenCampaignId);
    
    if (savedDraft) {
        openDraftModal(savedDraft);
    } else if (currentEmailDraft && currentEmailDraft.campaign_id == currentOpenCampaignId) {
        openDraftModal(currentEmailDraft);
    } else {
        openDraftModal({
            id: null,
            subject: '',
            body: '',
            campaign_id: currentOpenCampaignId 
        });
    }
});

emailDraft.toggleFeedbackBtn.addEventListener('click', () => {
    emailDraft.feedbackSection.style.display = 'block';
    emailDraft.toggleFeedbackBtn.style.display = 'none';
});

emailDraft.copyBtn.addEventListener('click', async () => {
    await copyToClipboard(`Subject: ${emailDraft.subject.value}\n\n${emailDraft.body.value}`, emailDraft.copyBtn, '<i class="bi bi-clipboard"></i> Copy Draft');
});

emailDraft.reviseBtn.addEventListener('click', async () => {
    const feedbackText = emailDraft.feedback.value.trim();
    if (emailDraft.feedbackSection.style.display === 'none' || !feedbackText) {
        alert('Please provide feedback in the text area to revise the draft.');
        return;
    }
    const payload = {
        campaign_details: currentCampaignData,
        current_draft: { subject: emailDraft.subject.value, body: emailDraft.body.value },
        feedback: feedbackText
    };
    setLoading(emailDraft.reviseBtn, true);
    try {
        const response = await fetch(API_REVISE_DRAFT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error(`Revision request failed with status: ${response.status}`);
        const revisedData = await response.json();
        if (revisedData.draft) {
            currentEmailDraft.subject = revisedData.draft.subject;
            currentEmailDraft.body = revisedData.draft.body;
            emailDraft.subject.value = revisedData.draft.subject;
            emailDraft.body.value = revisedData.draft.body;
            emailDraft.feedback.value = '';
        } else {
                throw new Error('Invalid response format from revision API.');
        }
    } catch (error) {
        console.error('Error revising draft:', error);
        alert('Could not revise the draft at this time.');
    } finally {
        setLoading(emailDraft.reviseBtn, false);
    }
});

emailDraft.saveBtn.addEventListener('click', async () => {
    const campaignIdForSave = currentEmailDraft.campaign_id || currentOpenCampaignId;
    const payload = {
        id: currentEmailDraft.id, 
        organization_id: document.getElementById('organization_id').value,
        campaign_id: campaignIdForSave,
        subject: emailDraft.subject.value,
        body: emailDraft.body.value
    };
    setLoading(emailDraft.saveBtn, true);
    try {
        const response = await fetch(API_SAVE_DRAFT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if(!response.ok) throw new Error('Failed to save draft.');
        const originalText = emailDraft.saveBtn.innerHTML;
        emailDraft.saveBtn.innerHTML = 'Saved!';
        setTimeout(() => {
            emailDraft.saveBtn.innerHTML = originalText;
        }, 2000);
        await fetchAndRenderDrafts({});
    } catch (error) {
        console.error('Error saving draft:', error);
        alert('Could not save the draft at this time.');
    } finally {
        setLoading(emailDraft.saveBtn, false);
    }
});

function addEmailTag(email) {
    const tag = document.createElement('span');
    tag.className = 'email-tag d-flex align-items-center';
    tag.textContent = email;
    
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn-close';
    tag.appendChild(closeBtn);
    
    redemptionForm.toContainer.appendChild(tag);
}

function openRedemptionModal(lead) {
    const campaign = allCampaigns.find(c => c.id === currentOpenCampaignId);
    if (!campaign) {
        alert('Could not find campaign data.');
        return;
    }

    // Reset the modal to its initial state every time it opens
    redemptionForm.senderActionContainer.style.display = 'none';
    redemptionForm.sendEmailBtn.style.display = 'inline-block';
    redemptionForm.confirmBtn.style.display = 'none';
    redemptionForm.openFormBtn.style.display = 'inline-block';

    redemptionForm.leadId.value = lead.id;
    redemptionForm.subject.value = `Redemption Info Needed – ${campaign.item_description}`;
    redemptionForm.message.value = `Hi ${lead.contact_name || 'there'},\n\nThanks for including our ${campaign.item_description} in your auction. When the item sells, please click the link below and share the winner's info so we can honor the donation.\n\nThank you!`;
    
    redemptionForm.link.value = `${N8N_BASE_URL}/webhook/redemption-form?lead_id=${lead.id}`;
    
    redemptionForm.toContainer.innerHTML = '';
    if (lead.email && lead.email !== 'Not Provided') {
        addEmailTag(lead.email);
    }
    redemptionForm.toInput.value = '';
    
    redemptionForm.aiReviseContainer.style.display = 'none';
    redemptionForm.aiRevisePrompt.value = '';

    redemptionModal.show();
}

async function confirmSendRedemptionEmail() {
    const senderId = redemptionForm.sender.value;
    const replyToEmail = redemptionForm.replyTo.value || userEmail;

    if (!senderId) {
        alert('Please select a sender from the dropdown.');
        return;
    }

    const recipients = Array.from(redemptionForm.toContainer.querySelectorAll('.email-tag'))
                            .map(tag => tag.firstChild.textContent.trim());
    
    const messageBody = redemptionForm.message.value;
    const redemptionLink = redemptionForm.link.value;
    const finalHtmlBody = `${messageBody}\n\n\nRedemption Link: ${redemptionLink}`;

    const payload = {
        recipients: recipients,
        subject: redemptionForm.subject.value,
        html_body: finalHtmlBody, 
        sender_id: senderId,
        reply_to_email: replyToEmail,
        league_id: document.getElementById("league_id")?.value || 1001
    };

    const confirmBtn = redemptionForm.confirmBtn;
    setLoading(confirmBtn, true);
    showLoadingModal(`Sending redemption email...`);

    try {
        const response = await fetch(API_SEND_REDEMPTION_CAKEMAIL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to send redemption email.');
        }

        alert('Redemption email sent successfully!');
        redemptionModal.hide();

    } catch (error) {
        console.error('Error sending redemption email:', error);
        alert(`Error: ${error.message}`);
    } finally {
        setLoading(confirmBtn, false);
        hideLoadingModal();
    }
}

async function handleSendRedemptionEmail() {
    const recipients = Array.from(redemptionForm.toContainer.querySelectorAll('.email-tag')).map(tag => tag.firstChild.textContent.trim());
    if (recipients.length === 0) {
        alert('Please add at least one recipient email before sending.');
        return;
    }

    // Show the sender fields, hide the old button, show the new one
    redemptionForm.senderActionContainer.style.display = 'block';
    redemptionForm.sendEmailBtn.style.display = 'none';
    redemptionForm.openFormBtn.style.display = 'none'; // Also hide the "Open Form" button
    redemptionForm.confirmBtn.style.display = 'inline-block';
    redemptionForm.replyTo.value = userEmail;

    const selector = redemptionForm.sender;
    selector.innerHTML = '<option value="" selected disabled>Loading senders...</option>';
    selector.disabled = true;

    try {
        let leagueId = document.getElementById("league_id")?.value || 1001;
        const response = await fetch(`${API_GET_CAKEMAIL_SENDERS}?league_id=${leagueId}`);
        if (!response.ok) throw new Error('Failed to fetch senders.');
        
        const sendersArray = await response.json();
        const senders = sendersArray[0];

        selector.innerHTML = '<option value="" selected disabled>-- Select a Sender --</option>';
        if (senders.data && senders.data.length > 0) {
            let activeSendersFound = false;
            senders.data.forEach(sender => {
                if (sender.confirmed === true) {
                    const option = new Option(`${sender.name} <${sender.email}>`, sender.id);
                    selector.appendChild(option);
                    activeSendersFound = true;
                }
            });
            selector.disabled = !activeSendersFound;
            if (!activeSendersFound) {
                selector.innerHTML = '<option value="" selected disabled>No active senders found</option>';
            }
        } else {
                selector.innerHTML = '<option value="" selected disabled>No senders found</option>';
        }
    } catch (error) {
        console.error('Error fetching Cakemail senders:', error);
        selector.innerHTML = '<option value="" selected disabled>Error loading senders</option>';
    }
}

function handleOpenRedemptionDrawer() {
    const leadId = redemptionForm.leadId.value;
    const lead = currentLeads.find(l => l.id.toString() === leadId);
    if (lead) {
        redemptionModal.hide();
        openRecordRedemptionDrawer(lead);
    } else {
        alert('Error: Could not find lead data to open the form.');
    }
}

async function handleAIGenerateRedemptionMessage(isRevision) {
    const leadId = redemptionForm.leadId.value;
    const lead = currentLeads.find(l => l.id.toString() === leadId);
    const campaign = allCampaigns.find(c => c.id === currentOpenCampaignId);

    if (!lead || !campaign) {
        alert('Cannot generate message: missing lead or campaign context.');
        return;
    }

    const payload = {
        lead: {
            school_name: lead.school_name,
            contact_name: lead.contact_name
        },
        campaign: {
            organization_name: organizationName,
            item_description: campaign.item_description
        },
        redemption_link: redemptionForm.link.value,
        current_message: isRevision ? redemptionForm.message.value : null,
        revision_prompt: isRevision ? redemptionForm.aiRevisePrompt.value : null
    };
    
    const buttonToLoad = isRevision ? redemptionForm.aiReviseBtn : redemptionForm.aiGenerateBtn;
    setLoading(buttonToLoad, true);

    try {
        const response = await fetch(API_GENERATE_REDEMPTION_MESSAGE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('AI message generation failed.');
        
        const result = await response.json();
        if (result.message) {
            redemptionForm.message.value = result.message;
            redemptionForm.aiReviseContainer.style.display = 'block';
            redemptionForm.aiRevisePrompt.value = '';
        }
    } catch (error) {
        console.error('AI generation error:', error);
        alert(`Error: ${error.message}`);
    } finally {
        setLoading(buttonToLoad, false);
    }
}

async function confirmSendWinnerEmail() {
    const senderId = winnerEmailForm.sender.value;
    const replyToEmail = winnerEmailForm.replyTo.value || userEmail;

    if (!senderId) {
        alert('Please select a sender.');
        return;
    }

    const winnerDetails = JSON.parse(winnerInstructionsEmailModalEl.dataset.winnerDetails);

    const payload = {
        recipient: winnerDetails.winner_email,
        subject: winnerEmailForm.subject.value,
        html_body: winnerEmailForm.body.value,
        sender_id: senderId,
        reply_to_email: replyToEmail,
        league_id: document.getElementById("league_id")?.value || 1001
    };

    const confirmBtn = winnerEmailForm.confirmBtn;
    setLoading(confirmBtn, true);
    showLoadingModal('Sending winner email...');

    try {
        const response = await fetch(API_SEND_WINNER_EMAIL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('Failed to send winner email.');
        
        alert('Winner email sent successfully!');
        winnerEmailModal.hide();
        recordRedemptionDrawer.hide();
    } catch (error) {
        console.error('Error sending winner email:', error);
        alert(`Error: ${error.message}`);
    } finally {
        setLoading(confirmBtn, false);
        hideLoadingModal();
    }
}

async function handleSendWinnerEmail() {
    // Show sender fields, update buttons
    winnerEmailForm.senderActionContainer.style.display = 'block';
    winnerEmailForm.sendBtn.style.display = 'none';
    winnerEmailForm.confirmBtn.style.display = 'inline-block';
    winnerEmailForm.replyTo.value = userEmail;
    
    const selector = winnerEmailForm.sender;
    selector.innerHTML = '<option value="" selected disabled>Loading senders...</option>';
    selector.disabled = true;

    try {
        let leagueId = document.getElementById("league_id")?.value || 1001;
        const response = await fetch(`${API_GET_CAKEMAIL_SENDERS}?league_id=${leagueId}`);
        if (!response.ok) throw new Error('Failed to fetch senders.');
        
        const sendersArray = await response.json();
        const senders = sendersArray[0];

        selector.innerHTML = '<option value="" selected disabled>-- Select a Sender --</option>';
        if (senders.data && senders.data.length > 0) {
            let activeSendersFound = false;
            senders.data.forEach(sender => {
                if (sender.confirmed === true) {
                    const option = new Option(`${sender.name} <${sender.email}>`, sender.id);
                    selector.appendChild(option);
                    activeSendersFound = true;
                }
            });
            selector.disabled = !activeSendersFound;
            if (!activeSendersFound) {
                    selector.innerHTML = '<option value="" selected disabled>No active senders found</option>';
            }
        } else {
                selector.innerHTML = '<option value="" selected disabled>No senders found</option>';
        }
    } catch (error) {
        console.error('Error fetching Cakemail senders:', error);
        selector.innerHTML = '<option value="" selected disabled>Error loading senders</option>';
    }
}

function generateWinnerEmailBody(campaign, lead, winnerName) {
    const itemDescription = campaign.item_description || 'your prize';
    const organizationName = lead.school_name || 'the auction';

    let greeting = `Dear ${winnerName || 'Winner'},\n\nCongratulations! You've won our ${itemDescription} from the ${organizationName} auction.`;
    let redemptionInstructions = `\n\nTo redeem your prize:\n`;
    
    switch (campaign.redemption_method) {
        case 'Promo Code':
            redemptionInstructions += 'Contact to schedule';
            break;
        case 'Physical Voucher':
            redemptionInstructions += 'A physical voucher will be mailed to you shortly. Please allow 5-7 business days for arrival.';
            break;
        case 'Other':
        default:
            redemptionInstructions += 'Contact us to schedule or arrange pickup.';
            break;
    }

    let closing = `\n\nThis offer is valid for 90 days from the date of this email.\n\nThank you for supporting ${organizationName}!`;

    return greeting + redemptionInstructions + closing;
}

function showWinnerInstructionsModal(campaign, lead, winnerDetails) {
    // Reset modal state
    winnerEmailForm.senderActionContainer.style.display = 'none';
    winnerEmailForm.sendBtn.style.display = 'inline-block';
    winnerEmailForm.confirmBtn.style.display = 'none';

    winnerEmailForm.to.value = winnerDetails.winner_email || ''; // POPULATE THE NEW "TO" FIELD
    winnerEmailForm.subject.value = `You Won a ${campaign.item_description} from ${lead.school_name} – Next Steps`;
    winnerEmailForm.body.value = generateWinnerEmailBody(campaign, lead, winnerDetails.winner_name);
    winnerInstructionsEmailModalEl.dataset.winnerDetails = JSON.stringify(winnerDetails);
    winnerEmailModal.show();
}

async function openRecordRedemptionDrawer(lead) {
    if (!lead) return;

    recordRedemptionForm.leadId.value = lead.id;
    recordRedemptionForm.leadNameSpan.textContent = lead.school_name;
    recordRedemptionForm.schoolName.value = lead.school_name;
    recordRedemptionForm.schoolContact.value = lead.email;
    
    recordRedemptionForm.winnerName.value = '';
    recordRedemptionForm.winnerEmail.value = '';
    recordRedemptionForm.winnerPhone.value = '';
    recordRedemptionForm.notes.value = '';
    recordRedemptionForm.status.value = 'Valid - Not Redeemed';

    recordRedemptionDrawer.show();

    try {
        const response = await fetch(`${API_GET_REDEMPTION_DATA}?lead_id=${lead.id}`);
        if (!response.ok) throw new Error('Could not fetch redemption data.');
        
        const data = await response.json();

        if (data && data.length > 0) {
            const redemptionData = data[0];
            recordRedemptionForm.winnerName.value = redemptionData.winner_name || ''; 
            recordRedemptionForm.winnerEmail.value = redemptionData.winner_email || ''; 
            recordRedemptionForm.winnerPhone.value = redemptionData.winner_phone || ''; 
            recordRedemptionForm.notes.value = redemptionData.notes || ''; 
            recordRedemptionForm.status.value = redemptionData.redemption_status || 'Valid - Not Redeemed'; 
        }
    } catch (error) {
        console.error("Error fetching redemption data:", error);
    }
}

async function saveRedemptionData() {
    const leadId = recordRedemptionForm.leadId.value;
    const payload = {
        lead_id: leadId,
        winner_name: recordRedemptionForm.winnerName.value,
        winner_email: recordRedemptionForm.winnerEmail.value,
        winner_phone: recordRedemptionForm.winnerPhone.value,
        notes: recordRedemptionForm.notes.value,
        redemption_status: recordRedemptionForm.status.value,
    };

    if (!payload.winner_name || !payload.winner_email) {
        alert('Winner Name and Winner Email are required fields.');
        return { success: false, payload: null };
    }

    try {
        const response = await fetch(API_UPSERT_REDEMPTION_DATA, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: 'Failed to save redemption data.' }));
            throw new Error(errorData.message);
        }

        const leadToUpdate = currentLeads.find(l => l.id.toString() === leadId);
        if (leadToUpdate) {
            if (!leadToUpdate.schoolAuctionDonationAgentRedemptionForms || leadToUpdate.schoolAuctionDonationAgentRedemptionForms.length === 0) {
                leadToUpdate.schoolAuctionDonationAgentRedemptionForms = [{}];
            }
            Object.assign(leadToUpdate.schoolAuctionDonationAgentRedemptionForms[0], payload);
        }

        return { success: true, payload };

    } catch (error) {
        console.error('Error saving redemption data:', error);
        alert(`Error: ${error.message}`);
        return { success: false, payload };
    }
}

function showSendEmailEditor(useExisting) {
    sendEmailModalElements.draftSelectorContainer.style.display = useExisting ? 'block' : 'none';
    sendEmailModalElements.choiceView.style.display = 'none';
    sendEmailModalElements.editorView.style.display = 'block';
    sendEmailModalElements.footer.style.display = 'flex';
}

async function fetchAndPopulateCakemailSenders() {
    const selector = sendEmailModalElements.sender;
    let leagueId = document.getElementById("league_id")?.value;
    leagueId = (!leagueId || leagueId.includes("{{")) ? 1001 : leagueId;

    selector.innerHTML = '<option value="" selected disabled>Loading senders...</option>';
    selector.disabled = true;

    try {
        const response = await fetch(`${API_GET_CAKEMAIL_SENDERS}?league_id=${leagueId}`);
        if (!response.ok) throw new Error('Failed to fetch senders.');
        
        const sendersArray = await response.json();
        if (!sendersArray || sendersArray.length === 0) {
            throw new Error("Invalid response format from sender API.");
        }
        const senders = sendersArray[0];

        selector.innerHTML = '<option value="" selected disabled>-- Select a Sender --</option>';
        
        if (senders.data && senders.data.length > 0) {
            let activeSendersFound = false;
            senders.data.forEach(sender => {
                if (sender.confirmed === true) {
                    const option = new Option(`${sender.name} <${sender.email}>`, sender.id);
                    selector.appendChild(option);
                    activeSendersFound = true;
                }
            });
            
            if (activeSendersFound) {
                selector.disabled = false;
            } else {
                selector.innerHTML = '<option value="" selected disabled>No active senders found</option>';
            }
        } else {
            selector.innerHTML = '<option value="" selected disabled>No active senders found</option>';
        }
    } catch (error) {
        console.error('Error fetching Cakemail senders:', error);
        selector.innerHTML = '<option value="" selected disabled>Error loading senders</option>';
    }
}

async function openSendEmailModal() {
    // --- NEW, ROBUST CODE ---
    const confirmBtn = sendEmailModalElements.confirmBtn;
    const oldHandler = confirmBtn.handler;
    if (oldHandler) {
        confirmBtn.removeEventListener('click', oldHandler);
    }
    const btnText = confirmBtn.querySelector('.btn-text');
    if(btnText) btnText.textContent = 'Confirm and Send to Leads';
    confirmBtn.handler = handleBulkSendCakemail;
    confirmBtn.addEventListener('click', confirmBtn.handler);
    
    // Show the loading modal immediately and keep it open
    showLoadingModal('Preparing email options...');

    try {
        // Reset UI elements
        sendEmailModalElements.choiceView.style.display = 'block';
        sendEmailModalElements.editorView.style.display = 'none';
        sendEmailModalElements.footer.style.display = 'none';
        sendEmailModalElements.actionContainer.style.display = 'none';
        sendEmailModalElements.subject.value = '';
        sendEmailModalElements.body.value = '';
        sendEmailModalElements.replyTo.value = userEmail;
        sendEmailModalElements.leadCountSpan.textContent = selectedLeadIds.size;
        
        // Fetch drafts but tell the function NOT to manage the loading modal
        await fetchAndRenderDrafts({ populateSelector: true, manageLoading: false });
        await fetchAndPopulateCakemailSenders(); 
        
        // Once all data is loaded, hide the loading modal...
        hideLoadingModal();
        // ...and immediately show the send email modal.
        sendEmailModal.show();
    } catch (error) {
        console.error("Failed to open send email modal:", error);
        // Important: Also hide the loading modal on error
        hideLoadingModal();
        alert("Could not prepare the email options. Please try again.");
    }
}

resultsViewElements.bulkSendEmailBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    const selectedIds = Array.from(selectedLeadIds);
    const selectedLeads = currentLeads.filter(lead => selectedIds.includes(String(lead.id)));

    const invalidLead = selectedLeads.find(lead => !lead.email || lead.email.trim() === '' || lead.email === 'Not Provided');

    if (invalidLead) {
        alert(`Error: Lead "${invalidLead.school_name}" has an invalid email address. Please edit the lead to add a valid email before sending.`);
        return;
    }
    
    sendEmailModalEl.dataset.sendAction = 'bulk';
    openSendEmailModal();
});

sendEmailModalElements.backToChoiceBtn.addEventListener('click', () => {
    sendEmailModalElements.editorView.style.display = 'none';
    sendEmailModalElements.footer.style.display = 'none';
    sendEmailModalElements.choiceView.style.display = 'block';
});

sendEmailModalElements.newDraftBtn.addEventListener('click', () => {
    sendEmailModalElements.draftSelector.value = '';
    sendEmailModalElements.subject.value = '';
    sendEmailModalElements.body.value = '';
    showSendEmailEditor(false);
});

sendEmailModalElements.existingDraftBtn.addEventListener('click', () => {
    showSendEmailEditor(true);
});

sendEmailModalElements.draftSelector.addEventListener('change', (e) => {
    const draftId = e.target.value;
    if (draftId) {
        const selectedDraft = allDrafts.find(d => d.id == draftId);
        if (selectedDraft) {
            sendEmailModalElements.subject.value = selectedDraft.subject;
            sendEmailModalElements.body.value = selectedDraft.body;
        }
    } else {
        sendEmailModalElements.subject.value = '';
        sendEmailModalElements.body.value = '';
    }
});

sendEmailModalElements.playbookBtn.addEventListener('click', () => {
    sendEmailModalElements.actionContainer.style.display = 'block';
});

async function handleBulkSendCakemail() {
    const senderId = sendEmailModalElements.sender.value;
    const replyToEmail = sendEmailModalElements.replyTo.value || userEmail;
    
    if (!senderId) {
        alert('Please select a sender from the dropdown.');
        return;
    }

    const payload = {
        lead_ids: Array.from(selectedLeadIds),
        subject: sendEmailModalElements.subject.value,
        html_body: sendEmailModalElements.body.value, 
        sender_id: senderId,
        reply_to_email: replyToEmail,
        league_id: document.getElementById("league_id")?.value || 1001
    };

    setLoading(sendEmailModalElements.confirmBtn, true);
    showLoadingModal(`Sending email to ${payload.lead_ids.length} lead(s)...`);

    try {
        const response = await fetch(API_BULK_SEND_CAKEMAIL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to send emails.');
        }

        alert('Emails sent successfully!');
        sendEmailModal.hide();
        await handleBulkStatusUpdate('Contacted');

    } catch (error) {
        console.error('Error sending bulk email:', error);
        alert(`Error: ${error.message}`);
    } finally {
        setLoading(sendEmailModalElements.confirmBtn, false);
        hideLoadingModal();
    }
}

sendEmailModalElements.copyBtn.addEventListener('click', async () => {
    await copyToClipboard(`Subject: ${sendEmailModalElements.subject.value}\n\n${sendEmailModalElements.body.value}`, sendEmailModalElements.copyBtn, '<i class="bi bi-clipboard"></i> Copy for Manual Send');
});

document.addEventListener('DOMContentLoaded', initializeApp);