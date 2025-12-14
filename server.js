const express = require('express');
const app = express();

// Root route
app.get('/', (req, res) => {
    res.send(`
        <h1>Instagram Backend is Running! </h1>
        <p>Server: http://localhost:5000</p>
        <p>Test endpoints:</p>
        <ul>
            <li><a href="/">Home (this page)</a></li>
            <li><a href="/api/health">Health Check</a></li>
            <li><a href="/api/test">Test API</a></li>
        </ul>
    `);
});

// Health check route
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Instagram Backend Server is running',
        timestamp: new Date().toISOString(),
        server: 'Node.js + Express',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            test: '/api/test',
            auth: '/api/auth (coming soon)',
            posts: '/api/posts (coming soon)'
        }
    });
});

// Test route
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: 'API is working!',
        data: {
            user: 'test_user',
            id: 12345
        }
    });
});

// Handle 404 - Route not found
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        requestedUrl: req.url,
        method: req.method,
        availableEndpoints: ['/', '/api/health', '/api/test']
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`
     Server Started Successfully!
     Open your browser and visit:
       • http://localhost:${PORT}
       • http://localhost:${PORT}/api/health
       • http://localhost:${PORT}/api/test
    
    `);
});