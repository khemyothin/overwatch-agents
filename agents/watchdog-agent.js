const axios = require('axios');
const { sendNotification } = require('./ntfy-agent');

/**
 * Starts the system watchdog to monitor NestJS core health.
 */
function startWatchdog() {
    console.log('🐕 [Watchdog] Monitoring service started (Interval: 10s)');

    setInterval(async () => {
        try {
            // Check NestJS status endpoint
            await axios.get('http://localhost:3000/status', { timeout: 5000 });
            console.log('✅ [Watchdog] Core Online');
        } catch (error) {
            console.error('⚠️ [Watchdog] CORE OFFLINE:', error.message);

            // Trigger Emergency Notification via ntfy
            const alertPayload = {
                priority: 'HIGH',
                type: 'SYSTEM_ERROR',
                text: '🚨 SYSTEM DOWN: CORE DISCONNECTED. Immediate action required!'
            };

            sendNotification(alertPayload);
        }
    }, 10000); // 10 seconds
}

module.exports = { startWatchdog };
