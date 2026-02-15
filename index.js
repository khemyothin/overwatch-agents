require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const axios = require('axios');
const config = require('./config');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(morgan('dev'));
app.use(bodyParser.json());

// Routes
app.post(['/webhook', '/dispatch'], async (req, res) => {
    const payload = req.body;
    console.log(`[Agent Hub] Received webhook:`, JSON.stringify(payload, null, 2));

    const eventType = payload.event;

    // Logic to find target agent
    const targetAgent = config.agents.find(agent => agent.eventPattern === eventType) || config.defaultAgent;

    console.log(`[Agent Hub] Routing to ${targetAgent.name} at ${targetAgent.endpoint}`);

    try {
        // Forward the payload to the sub-agent
        const response = await axios.post(targetAgent.endpoint, payload, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 5000
        });

        console.log(`[Agent Hub] Response from ${targetAgent.name}:`, response.status);

        res.status(200).json({
            status: 'success',
            forwardedTo: targetAgent.name,
            agentResponse: response.data
        });
    } catch (error) {
        console.error(`[Agent Hub] Error forwarding to ${targetAgent.name}:`, error.message);

        res.status(502).json({
            status: 'error',
            message: `Failed to forward to agent ${targetAgent.name}`,
            error: error.message
        });
    }
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Agent Hub is up and running' });
});

app.listen(PORT, () => {
    console.log(`🚀 Agent Hub API Gateway running on port ${PORT}`);
    console.log(`📡 Registered Agents: ${config.agents.map(a => a.name).join(', ')}`);
});
