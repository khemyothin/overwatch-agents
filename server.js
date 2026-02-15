require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const axios = require('axios');
const config = require('./config');
const { sendNotification } = require('./agents/ntfy-agent');
const { startNtfyListener } = require('./agents/ntfy-listener');
const { generateReport } = require('./agents/pdf-agent');
const { sendDiscordAlert } = require('./agents/discord-agent');
const { sendEmail } = require('./agents/email-agent');
const { translate } = require('./agents/translator-agent');
const { initCronJobs } = require('./agents/cron-jobs');
const { startWatchdog } = require('./agents/watchdog-agent');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; padding: 50px; background: #f4f4f9; height: 100vh;">
            <h1 style="color: #2c3e50;">🐃 AGENT HUB MASTER GATEWAY IS ONLINE</h1>
            <p style="color: #7f8c8d;">Status: Listening on Port 4000</p>
            <div style="margin-top: 20px; padding: 20px; border: 1px dashed #3498db; display: inline-block;">
                <code>Ready for Mission 9 signals from NestJS!</code>
            </div>
        </div>
    `);
});

app.post(['/dispatch', '/webhook'], async (req, res) => {
    let payload = req.body;
    console.log(`🚨 [Agent Hub] ALERT RECEIVED:`, JSON.stringify(payload, null, 2));

    // [New Mission] - Translator Agent (Data Transformation)
    payload = translate(payload);
    console.log(`🌍 [Translator] Data translated for International Ops`);

    // [Mission 11: The Pocket Agent] - Push Notification
    sendNotification(payload);

    // [New Task] - Automated PDF Reporting
    generateReport(payload);

    // [New Mission] - Discord Integration
    sendDiscordAlert(payload);

    // [New Mission] - Email Integration (Mock SMTP)
    sendEmail(payload);

    // Determine target agent based on event or priority
    const eventType = payload.event || (payload.priority === 'HIGH' ? 'alert.critical' : 'default');
    const targetAgent = config.agents.find(agent => agent.eventPattern === eventType) || config.defaultAgent;

    console.log(`📡 [Agent Hub] Routing to ${targetAgent.name} (${targetAgent.endpoint})`);

    try {
        // Forward to sub-agent (Fire and Forget if it's the internal dispatch, or wait if needed)
        // Here we wait to send a proper response back to the caller
        const response = await axios.post(targetAgent.endpoint, payload, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 5000
        });

        res.status(200).json({
            status: 'received',
            forwardedTo: targetAgent.name,
            agentResponse: response.data
        });
    } catch (error) {
        console.error(`❌ [Agent Hub] Routing Error:`, error.message);

        // Even if sub-agent fails, we acknowledge receipt as per Mission 9
        res.status(202).json({
            status: 'received_with_error',
            message: `Forwarding to ${targetAgent.name} failed`,
            error: error.message
        });
    }
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Agent Hub Gateway is fully operational' });
});

app.listen(PORT, () => {
    console.log(`🚀 ============================================`);
    console.log(`🚀 AGENT HUB SYSTEM COMPLETE AND RUNNING`);
    console.log(`🚀 Port: ${PORT}`);
    console.log(`🚀 Registered Agents: ${config.agents.map(a => a.name).join(', ')}`);
    console.log(`🚀 ============================================`);

    // Start listening for messages from the ntfy app
    startNtfyListener();

    // Start scheduled tasks
    initCronJobs();

    // Start system watchdog
    startWatchdog();
});
