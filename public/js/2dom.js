const views = {
    dashboard: document.getElementById('dashboard-view'),
    campaignGenerator: document.getElementById('generator-view'),
    campaignList: document.getElementById('campaigns-view'),
    leadsTable: document.getElementById('leads-table-view'),
};

const campaignGenerator = {
    title: document.getElementById('generator-title'),
    form: document.getElementById('campaign-form'),

    selectorDiv: document.getElementById('existing-campaign-selector-div'),
    selector: document.getElementById('existing-campaign-selector'),

    campaignId: document.getElementById('campaign-id'),
    campaignName: document.getElementById('campaign-name'),

    minSF: document.getElementById('min-sf'),
    maxSF: document.getElementById('max-sf'),
    minCeilingHeightFt: document.getElementById('min-ceiling-height'),

    term: document.getElementById('term'),
    maxMonthlyRent: document.getElementById('max-monthly-rent'),
    maxSalePrice: document.getElementById('max-sale-price'),

    zipCode: document.getElementById('zip-code'),
    zipRadius: document.getElementById('zip-radius'),

    keywords: document.getElementById('keywords-input'),
    otherReqs: document.getElementById('other-reqs'),

    submitBtn: document.getElementById('campaign-form').querySelector('button[type="submit"]'),
};

// document.addEventListener('DOMContentLoaded', function() {
//     getCampaigns()
// });