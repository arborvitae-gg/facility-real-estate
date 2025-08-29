// --- API ENDPOINTS ---
const TEST_BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook-test/facility-real-estate-scout';
const PROD_BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook/facility-real-estate-scout';

// --- DOM Elements ---
const pages = {
    dashboard: document.getElementById('dashboard-view'),
    generator: document.getElementById('generator-view'),
    // campaigns: document.getElementById('campaigns-view'),
    // emailDrafts: document.getElementById('email-drafts-view'),
    // results: document.getElementById('results-view'),
};

const dashboardChoices = { 
    new: document.getElementById('new-campaign-choice'), 
    existing: document.getElementById('existing-campaign-choice') 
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

const backToDashboardFromGeneratorBtn = document.getElementById('back-to-dashboard-from-generator');
const backToDashboardFromCampaignsBtn = document.getElementById('back-to-dashboard-from-campaigns');
const backToDashboardFromDraftsBtn = document.getElementById('back-to-dashboard-from-drafts');
const backToPreviousViewBtn = document.getElementById('back-to-previous-view-btn');
const prevPageButton = document.getElementById('prev-button');

let previousView = '';
let currentView = 'dashboard';

function showView(viewName) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}