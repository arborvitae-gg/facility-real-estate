// const myEmailDraftsBtn = document.getElementById('my-drafts-btn');
// myEmailDraftsBtn.addEventListener('click', (e) => {
//     // e.preventDefault();
//     renderDrafts();
//     showView('draftsList');
// });

const viewEmailDrafts = document.getElementById('view-email-drafts-btn');
viewEmailDrafts.addEventListener('click', (e) => {
    initializeDraftModal();
    showEmailDraftModal('viewDrafts');
})

const sendInquiryBtn = document.getElementById('send-inquiry-btn');
sendInquiryBtn.addEventListener('click', (e) => {
    // initializeDraftModal();
    // showEmailDraftModal('sendInquiry');
    handleSendInquiry();
})

function handleSendPlaybookClick() {
    const senderActionContainer = document.getElementById('sender-action-container');
    const sendPlaybookBtn = document.getElementById('send-playbook-btn');
    const cancelSenderBtn = document.getElementById('cancel-sender-btn');
    const confirmSendBtn = document.getElementById('confirm-send-btn');
    
    senderActionContainer.style.display = 'block';
    sendPlaybookBtn.style.display = 'none';
    cancelSenderBtn.style.display = 'inline-block';
    confirmSendBtn.style.display = 'inline-block';
}

function handleCancelSender() {
    const senderActionContainer = document.getElementById('sender-action-container');
    const sendPlaybookBtn = document.getElementById('send-playbook-btn');
    const cancelSenderBtn = document.getElementById('cancel-sender-btn');
    const confirmSendBtn = document.getElementById('confirm-send-btn');
    
    senderActionContainer.style.display = 'none';
    cancelSenderBtn.style.display = 'none';
    confirmSendBtn.style.display = 'none';
    sendPlaybookBtn.style.display = 'inline-block';
}
