const { sendNotification } = require('./agents/ntfy-agent');

const mockIncident = {
    text: "TEST NOTIFICATION - 🐃 BUFFALO CHECK",
    type: "TEST",
    priority: "HIGH"
};

console.log("🚀 Starting manual ntfy test...");
sendNotification(mockIncident).then(() => {
    console.log("🏁 Test function call finished execution.");
}).catch(err => {
    console.error("💥 Fatal error in test script:", err);
});
