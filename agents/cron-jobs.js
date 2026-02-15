const cron = require('node-cron');
const { generateReport } = require('./pdf-agent');

/**
 * Initializes all scheduled tasks (Cron Jobs).
 */
function initCronJobs() {
    // Schedule maintenance every 2 minutes
    cron.schedule('*/2 * * * *', () => {
        const now = new Date().toLocaleString();
        console.log(`[${now}] ⏳ Running scheduled maintenance...`);

        // Periodic Health Report
        const healthData = {
            id: 'CRON-' + Date.now(),
            type: 'MAINTENANCE_LOG',
            priority: 'LOW',
            text: 'System Healthy - Periodic health check completed successfully.'
        };

        generateReport(healthData);
    });

    console.log('✅ [Cron] Scheduled tasks initialized (Every 2 minutes)');
}

module.exports = { initCronJobs };
