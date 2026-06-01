const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = 5000;

app.use(cors()); // Allow requests from frontend
app.use(express.json()); // Allow server to read JSON data

// Use our routes
app.use('/api', routes);

// Simple route to check if server is running
app.get('/', (req, res) => {
    res.send("School Students Registration Server is running!");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
