const axios = require('axios');

const testEvents = [
    { event: "data.process", data: "Sample data for processing" },
    { event: "log.info", message: "System startup successful" },
    { event: "alert.critical", error: "Database connection failed" },
    { event: "unknown.event", detail: "This should go to fallback" }
];

async function runTests() {
    console.log("🧪 Starting Webhook Tests...");
    for (const payload of testEvents) {
        try {
            console.log(`\n--- Sending event: ${payload.event} ---`);
            const response = await axios.post('http://localhost:4000/webhook', payload);
            console.log(`✅ Success! Forwarded to: ${response.data.forwardedTo}`);
            console.log(`Response:`, response.data.agentResponse.message);
        } catch (error) {
            console.error(`❌ Failed:`, error.response ? error.response.data : error.message);
        }
    }
}

runTests();
