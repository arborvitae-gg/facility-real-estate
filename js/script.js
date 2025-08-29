// --- BASE URLs ---
const TEST_BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook-test/facility-real-estate-scout';
const PROD_BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook/facility-real-estate-scout';

// --- TEST ENDPOINTS ---
const TEST_CREATE_CAMPAIGN_ENDPOINT = `${TEST_BASE_URL}/post-campaign`;

// --- PROD ENDPOINTS ---
const PROD_CREATE_CAMPAIGN_ENDPOINT = `${PROD_BASE_URL}/post-campaign`;

const views = {
    dashboard: document.getElementById('dashboard-view'),
    generator: document.getElementById('generator-view'),
    // campaigns: document.getElementById('campaigns-view'),
    // emailDrafts: document.getElementById('email-drafts-view'),
    // results: document.getElementById('results-view'),
};

const generator = {
    title: document.getElementById('generator-title'),
    form: document.getElementById('campaign-form'),

    selectorDiv: document.getElementById('existing-campaign-selector-div'),
    selector: document.getElementById('existing-campaign-selector'),

    campaignId: document.getElementById('campaign-id'),
    campaignName: document.getElementById('campaign-name'),

    minSF: document.getElementById('min-sf'),
    maxSF: document.getElementById('max-sf'),
    minCeilingHeight: document.getElementById('min-ceiling-height'),

    propertyFor: document.getElementById('property-for'),
    maxMonthlyRent: document.getElementById('max-monthly-rent'),
    maxSalePrice: document.getElementById('max-sale-price'),

    zipCode: document.getElementById('zip-code'),
    zipRadius: document.getElementById('zip-radius'),

    keywords: document.getElementById('keywords-input'),
    otherReqs: document.getElementById('other-reqs'),

    submitBtn: document.getElementById('campaign-form').querySelector('button[type="submit"]'),
};

const backToDashboard = document.getElementById('back-to-dashboard');
backToDashboard.addEventListener('click', () => showView('dashboard'));

function showView(viewName) {
    Object.values(views).forEach(view => view.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}

const dashboardChoices = { 
    new: document.getElementById('new-campaign-choice'), 
    existing: document.getElementById('existing-campaign-choice') 
};

dashboardChoices.new.addEventListener('click', () => {
    // generator.form.reset();
    generator.title.textContent = generator.title.innerHTML;
    generator.campaignId.value = '';
    generator.selectorDiv.style.display = 'none';
    showView('generator');
});
// dashboardChoices.existing.addEventListener('click', () => {
//     campaignGenerator.form.reset();
//     campaignGenerator.title.textContent = "Generate Leads for an Existing Campaign";
//     campaignGenerator.campaignId.value = '';
//     campaignGenerator.selectorDiv.style.display = allCampaigns.length > 0 ? 'block' : 'none';
//     showView('generator-view');
// });
        // ...currentCampaignData,
        // user_email: userEmail,
        // organization_id: document.getElementById('organization_id').value,
        // organization_name: organizationName,
        
        // campaign_id: generator.campaignId.value || null,
async function saveAndGenerateLeads() {
    const formData = {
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
        zip_radius: generator.zipRadius.value.replace(' miles', ''),
    };

    try {
    const response = await fetch('http://localhost:3000/api/campaigns', { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json();
    console.log('Success:', result);

    } 
    catch (error) {
        console.error('Error during fetch:', error);
    }
}
// generator.form.addEventListener('submit', async (e) => {

//     const formData = {
//         // ...currentCampaignData,
//         // user_email: userEmail,
//         // organization_id: document.getElementById('organization_id').value,
//         // organization_name: organizationName,
        
//         // campaign_id: generator.campaignId.value || null,
//         campaign_name: generator.campaignName.value,

//         min_sf: generator.minSF.value,
//         max_sf: generator.maxSF.value,
//         min_ceiling_height: generator.minCeilingHeight.value,

//         property_for: generator.propertyFor.value,
//         max_monthly_rent: generator.maxMonthlyRent.value,
//         max_sale_price: generator.maxSalePrice.value,

//         keywords: generator.keywords.value,
//         other_reqs: generator.otherReqs.value,

//         zip_code: generator.zipCode.value,
//         zip_radius: generator.zipRadius.value.replace(' miles', ''),
//     };

//     const response = await fetch('PROD_CREATE_CAMPAIGN_ENDPOINT', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData)
//     });
//     const result = await response.json(); 
//     console.log(result);
// });