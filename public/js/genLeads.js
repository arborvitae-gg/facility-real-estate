const dashboardChoices = { 
    new: document.getElementById('new-campaign-choice'), 
    existing: document.getElementById('existing-campaign-choice') 
};
dashboardChoices.new.addEventListener('click', () => {
    // campaignGenerator.form.reset();
    campaignGenerator.title.textContent = campaignGenerator.title.innerHTML;
    // campaignGenerator.campaignId.value = '';
    // MUST ADD FUNCTION THAT GETS CAMPAIGN ID IF EXISITNG CAMPAIGN IS CHOSEN IN DASHBOARDd
    campaignGenerator.selectorDiv.style.display = 'none';
    showView('campaignGenerator');
});

async function saveAndGenerateLeads() {
  let orgId = null;
  try {
    orgId = await getOrgId();
    console.log(orgId);
  } catch (error) {
      console.error("Error:", error);
  }

  const formData = {    
    orgId,

    campaign_id: campaignGenerator.campaignId.value || null,
    campaign_name: campaignGenerator.campaignName.value,

    min_sf: campaignGenerator.minSF.value,
    max_sf: campaignGenerator.maxSF.value,
    min_ceiling_height_ft: campaignGenerator.minCeilingHeightFt.value,
    zip_code: campaignGenerator.zipCode.value,

    term: campaignGenerator.term.value,
    max_monthly_rent: campaignGenerator.maxMonthlyRent.value,
    max_sale_price: campaignGenerator.maxSalePrice.value,

    // zip_code: campaignGenerator.zipCode.value,
    // zip_radius: campaignGenerator.zipRadius.value,
    
    keywords: campaignGenerator.keywords.value,
    other_reqs: campaignGenerator.otherReqs.value,
  };

  try {
    const response = await fetch(TEST_FORM, { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json();
    console.log('Success:', result);

  } catch (error) {
    console.error('Error during fetch:', error);
  }
}