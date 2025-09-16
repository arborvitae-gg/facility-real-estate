// --- BASE URLs ---
const TEST_BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook-test/facility-real-estate-scout';
const BASE_URL = 'https://playbooksports.app.n8n.cloud/webhook/facility-real-estate-scout';

// --- TEST ENDPOINTS ---
const TEST_CREATE_CAMPAIGN = `${TEST_BASE_URL}/post-campaign`;
const TEST_FORM = `${BASE_URL}/test-form`;
const TEST_GET_ORG_ID = `${TEST_BASE_URL}/get-org-id`;

// --- PROD ENDPOINTS ---
const CREATE_CAMPAIGN = `${BASE_URL}/post-campaign`;
const GET_ORG_ID = `${BASE_URL}/get-org-id`;
const GET_CAMPAIGNS = `${BASE_URL}/get-campaigns`;
const GET_LEADS = `${BASE_URL}/get-leads`;