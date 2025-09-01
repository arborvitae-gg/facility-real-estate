async function saveAndGenerateLeads() {
    const formData = {
      // league id gets:
      // orgId, orgName, user email, 

        // organization_id: document.getElementById('organization_id').value,
        // organization_name: organizationName,
        
        campaign_id: campaignGenerator.campaignId.value || null,
        campaign_name: campaignGenerator.campaignName.value,

        min_sf: campaignGenerator.minSF.value,
        max_sf: campaignGenerator.maxSF.value,
        min_ceiling_height: campaignGenerator.minCeilingHeight.value,

        property_for: campaignGenerator.propertyFor.value,
        max_monthly_rent: campaignGenerator.maxMonthlyRent.value,
        max_sale_price: campaignGenerator.maxSalePrice.value,

        zip_code: campaignGenerator.zipCode.value,
        zip_radius: campaignGenerator.zipRadius.value.replace(' miles', ''),
        
        keywords: campaignGenerator.keywords.value,
        other_reqs: campaignGenerator.otherReqs.value,
    };

    try {
    const response = await fetch(TEST_CREATE_CAMPAIGN, { 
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