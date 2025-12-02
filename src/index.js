const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const pdfRoutes = require('./routes/pdfRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' directory (for PDF downloads)
const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
}
app.use('/files', express.static(publicDir));

// Routes
app.use('/api', pdfRoutes);

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Text to PDF API',
        version: '1.0.0',
        endpoints: {
            generatePdf: {
                method: 'POST',
                url: '/api/generate-pdf',
                body: {
                    text: 'Your paragraph of text here'
                },
                description: 'Converts text to PDF with watermark and page numbers'
            }
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: 'Something went wrong!',
        message: err.message
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/api/generate-pdf`);
});

module.exports = app;
