document.addEventListener('DOMContentLoaded', function() {
    // --- Outreach Agents Dropdown Logic ---

    // 1. Define the known agent pages
    const agentPages = {
        'Facility Real Estate Scout Agent': 
        'https://marchsl-qa.herokuapp.com/control_panel/ai/facility-real-estate-scout'
        ,

        'Auction Donation Agent': 
        'https://marchsl-qa.herokuapp.com/control_panel/ai/auction-donation-unified-tab'
        ,

        'Space Finder / Space Filler Agent': 
        'https://marchsl-qa.herokuapp.com/control_panel/ai/space-agent'
        ,

        'Sponsorship Outreach Agent': 
        'https://marchsl-qa.herokuapp.com/control_panel/ai/sponsorship-gen-unified'
        
    };

    // 2. Get the dropdown menu element
    const dropdownMenu = document.querySelector('#outreachAgentsDropdown + .dropdown-menu');
    if (!dropdownMenu) {
        console.error('Dropdown menu for outreach agents not found.');
        return;
    }

    // 3. Get the current page's path to determine the active agent
    const currentPagePath = window.location.pathname;

    // 4. Clear any existing placeholder items
    dropdownMenu.innerHTML = '';

    // 5. Populate the dropdown with links to the agent pages
    for (const agentName in agentPages) {
        const agentPath = agentPages[agentName];
        const listItem = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'dropdown-item';
        link.href = agentPath; // Use the absolute URL directly
        // Set target to _top to ensure navigation happens at the top level, breaking out of any iframes
        link.target = '_top';
        link.textContent = agentName;

        // Highlight the current page in the dropdown
        if (currentPagePath.includes(agentPath)) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }

        listItem.appendChild(link);
        dropdownMenu.appendChild(listItem);
    }
});

let allLeads = [];