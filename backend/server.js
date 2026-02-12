const express = require('express');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/students', require('./routes/studentRoutes'));

// Serve static files from the 'dist' folder created by Vite
const frontendBuildPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(frontendBuildPath));

app.get('*', (req, res) => {
    const indexPath = path.resolve(frontendBuildPath, 'index.html');
    res.sendFile(indexPath, (err) => {
        if (err) {
            // Using your specific spelling: p**at**h
            res.status(500).send("Frontend build missing or p**at**h incorrect.");
        }
    });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => console.log(`Server on port ${PORT}`));