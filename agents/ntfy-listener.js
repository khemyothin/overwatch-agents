const axios = require('axios');

/**
 * Listens for messages from ntfy.sh using SSE (Server-Sent Events)
 */
function startNtfyListener() {
    const topic = 'vru_overwatch_hq_2026';
    const url = `https://ntfy.sh/${topic}/json`;

    console.log(`👂 [Ntfy Listener] Starting to listen on: ${url}`);

    // Using axios with responseType 'stream' to handle SSE-like JSON stream from ntfy
    axios({
        method: 'get',
        url: url,
        responseType: 'stream'
    }).then(response => {
        response.data.on('data', chunk => {
            try {
                const lines = chunk.toString().split('\n');
                lines.forEach(line => {
                    if (!line.trim()) return;

                    const event = JSON.parse(line);

                    // Possible event types: open, keepalive, message
                    if (event.event === 'message') {
                        console.log(`\n💬 [Ntfy App] NEW MESSAGE RECEIVED:`);
                        console.log(`   From Topic: ${event.topic}`);
                        console.log(`   Content: ${event.message}`);
                        console.log(`   Time: ${new Date(event.time * 1000).toLocaleString()}`);
                        console.log(`-----------------------------------\n`);
                    }
                });
            } catch (e) {
                // Ignore parse errors from non-json lines or heartbeat
            }
        });

        response.data.on('error', err => {
            console.error(`❌ [Ntfy Listener] Stream Error:`, err.message);
            // Attempt to reconnect after a delay
            setTimeout(startNtfyListener, 5000);
        });
    }).catch(error => {
        console.error(`❌ [Ntfy Listener] Connection Failed:`, error.message);
        setTimeout(startNtfyListener, 5000);
    });
}

module.exports = { startNtfyListener };
