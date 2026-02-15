const axios = require('axios');

/**
 * Sends a push notification to ntfy.sh
 * @param {Object} incidentData - The incident data to notify
 */
async function sendNotification(incidentData) {
    const topic = 'vru_overwatch_hq_2026';
    const url = `https://ntfy.sh/${topic}`;

    const title = `OVERWATCH: ${incidentData.priority || 'NORMAL'} PRIORITY`;
    const message = `Incident Detected: ${incidentData.text || 'No description'}\nType: ${incidentData.type || 'GENERAL'}`;

    const ntfyPriority = incidentData.priority === 'HIGH' ? 'urgent' : 'default';
    const tags = incidentData.priority === 'HIGH' ? 'rotating_light,fire,warning' : 'information_source';

    // Fallback Console Logging (Useful when hit by Rate Limits)
    console.log(`\n📢 [Ntfy Backup Log] ------------------------------`);
    console.log(`   TITLE:    ${title}`);
    console.log(`   MESSAGE:  ${message.replace(/\n/g, ' ')}`);
    console.log(`   TAGS:     ${tags}`);
    console.log(`   PRIORITY: ${ntfyPriority}`);
    console.log(`--------------------------------------------------\n`);

    console.log(`📱 [Ntfy Agent] Attempting to send push notification to topic: ${topic}`);

    try {
        const response = await axios.post(url, message, {
            headers: {
                'Title': title,
                'Priority': ntfyPriority, // 'urgent', 'high', 'default', 'low', 'min'
                'Tags': tags,
                'Click': 'http://localhost:3000',
                'X-Priority': ntfyPriority === 'urgent' ? '5' : '3', // Some clients use X-Priority
                'Markdown': 'yes'
            }
        });
        console.log(`✅ [Ntfy Agent] Notification sent! Status: ${response.status} ${response.statusText}`);
    } catch (error) {
        if (error.response) {
            console.error(`❌ [Ntfy Agent] Server Refused: ${error.response.status} - ${JSON.stringify(error.response.data)}`);
        } else {
            console.error(`❌ [Ntfy Agent] Network Error:`, error.message);
        }
    }
}

module.exports = { sendNotification };
