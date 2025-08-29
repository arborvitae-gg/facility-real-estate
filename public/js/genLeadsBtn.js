async function saveAndGenerateLeads() {
    const formData = {
        campaign_name: generator.campaignName.value,

        min_sf: generator.minSF.value,
        max_sf: generator.maxSF.value,
        min_ceiling_height: generator.minCeilingHeight.value,

        property_for: generator.propertyFor.value,
        max_monthly_rent: generator.maxMonthlyRent.value,
        max_sale_price: generator.maxSalePrice.value,

        zip_code: generator.zipCode.value,
        zip_radius: generator.zipRadius.value.replace(' miles', ''),
        
        keywords: generator.keywords.value,
        other_reqs: generator.otherReqs.value,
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