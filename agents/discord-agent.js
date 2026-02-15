const axios = require('axios');

/**
 * Sends a rich embedded alert to Discord.
 * @param {Object} incidentData - The incident data to alert.
 */
async function sendDiscordAlert(incidentData) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    // Define Payload structure
    const title = `🚨 รับแจ้งเหตุ : ${incidentData.type || 'ไม่ระบุประเภท'}`;
    const description = incidentData.text || 'ไม่มีรายละเอียด';
    const priority = incidentData.priority || 'NORMAL';
    const incidentId = incidentData.id || 'N/A';

    // Fallback Console Logging (Always visible in terminal)
    console.log(`\n🎮 [Discord Backup Log] ---------------------------`);
    console.log(`   TITLE:    ${title}`);
    console.log(`   DESC:     ${description}`);
    console.log(`   PRIORITY: ${priority}`);
    console.log(`   ID:       ${incidentId}`);
    console.log(`--------------------------------------------------\n`);

    if (!webhookUrl || webhookUrl === 'YOUR_DISCORD_WEBHOOK_URL_HERE') {
        console.warn('⚠️ [Discord Agent] DISCORD_WEBHOOK_URL is not set. Skipping Discord send.');
        return;
    }

    const payload = {
        embeds: [{
            title: title,
            description: description,
            color: 16711680, // Red
            footer: {
                text: 'Overwatch AI System'
            },
            timestamp: new Date().toISOString(),
            fields: [
                {
                    name: 'ระดับความสำคัญ',
                    value: priority,
                    inline: true
                },
                {
                    name: 'รหัสเหตุการณ์',
                    value: incidentId,
                    inline: true
                }
            ]
        }]
    };

    try {
        await axios.post(webhookUrl, payload);
        console.log('✅ [Discord Agent] Rich alert sent to Discord!');
    } catch (error) {
        console.error('❌ [Discord Agent] Failed to send Discord alert:', error.message);
    }
}

module.exports = { sendDiscordAlert };
