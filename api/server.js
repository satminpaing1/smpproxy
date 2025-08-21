const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());

app.get('/', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) {
        return res.status(400).send('URL parameter is missing');
    }
    try {
        const response = await fetch(targetUrl, {
            headers: { 'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0' }
        });
        response.body.pipe(res);
    } catch (error) {
        res.status(500).send(`Error fetching URL: ${error.message}`);
    }
});

app.listen(PORT, () => console.log(`Proxy server listening on port ${PORT}`));