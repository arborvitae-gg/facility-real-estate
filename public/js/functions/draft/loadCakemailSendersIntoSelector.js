async function loadCakemailSendersIntoSelector() {
    const selector = document.getElementById('email-sender');
    selector.innerHTML = '<option selected disabled>Loading senders...</option>';
    
    try {
        const response = await getCakemailSenders();
        const senders = response[0]?.data || []; // Extract from nested structure
        selector.innerHTML = '';
        
        // Add default unselectable option
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = '-- Select a sender --';
        defaultOption.selected = true;
        defaultOption.disabled = true;
        selector.appendChild(defaultOption);
        
        if (senders.length === 0) {
            selector.innerHTML = '<option disabled>No senders found</option>';
            return;
        }
        
        senders.forEach(sender => {
            const option = document.createElement('option');
            option.value = sender.id;
            option.textContent = `${sender.name} <${sender.email}>`;
            selector.appendChild(option);
        });
        
        // Add change event to handle sender selection if needed
        selector.addEventListener('change', function() {
            if (this.value === '') return; // Skip if default option
            
            // You can add additional logic here when a sender is selected
            // For example, automatically populate the reply-to field
            const selectedSender = senders.find(s => s.id == this.value);
            if (selectedSender) {
                document.getElementById('email-reply-to').value = selectedSender.email;
            }
        });
        
    } catch (error) {
        console.error('Error loading senders:', error);
        selector.innerHTML = '<option disabled>Error loading senders</option>';
    }
}