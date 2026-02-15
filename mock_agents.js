const express = require('express');
const bodyParser = require('body-parser');

const ports = [5001, 5002, 5003, 5004];

ports.forEach(port => {
    const app = express();
    app.use(bodyParser.json());

    app.post('*', (req, res) => {
        console.log(`[Mock Agent:${port}] Received task:`, req.body);
        res.status(200).json({
            message: `Task received by mock agent on port ${port}`,
            receivedData: req.body
        });
    });

    app.listen(port, () => {
        console.log(`🎭 Mock Agent listening on port ${port}`);
    });
});
