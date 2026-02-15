const { sendEmail } = require('./agents/email-agent');

const mockIncident = {
    id: 'TEST-' + Date.now(),
    type: 'SYSTEM_TEST',
    priority: 'HIGH',
    text: 'This is a test incident to verify the Email Agent integration.'
};

console.log('🚀 Sending test email...');
sendEmail(mockIncident).then(() => {
    console.log('🏁 Test finished.');
});
