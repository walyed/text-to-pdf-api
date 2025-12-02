const pdfService = require('../services/pdfService');
const path = require('path');
const fs = require('fs');

const generatePdf = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || typeof text !== 'string') {
            return res.status(400).json({
                error: 'Invalid input',
                message: 'Please provide a "text" field in the request body'
            });
        }

        if (text.trim().length === 0) {
            return res.status(400).json({
                error: 'Invalid input',
                message: 'Text cannot be empty'
            });
        }

        // Generate PDF
        const result = await pdfService.createPdf(text);

        // Get the base URL for the download link
        const protocol = req.protocol;
        const host = req.get('host');
        const baseUrl = `${protocol}://${host}`;

        res.status(200).json({
            success: true,
            message: 'PDF generated successfully',
            data: {
                filename: result.filename,
                downloadUrl: `${baseUrl}/files/${result.filename}`,
                apiDownloadUrl: `${baseUrl}/api/download/${result.filename}`,
                size: result.size,
                createdAt: result.createdAt
            }
        });
    } catch (error) {
        console.error('Error generating PDF:', error);
        res.status(500).json({
            error: 'PDF generation failed',
            message: error.message
        });
    }
};

const downloadPdf = async (req, res) => {
    try {
        const { filename } = req.params;
        const filePath = path.join(__dirname, '../../public', filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                error: 'File not found',
                message: 'The requested PDF file does not exist'
            });
        }

        res.download(filePath, filename, (err) => {
            if (err) {
                console.error('Error downloading file:', err);
                res.status(500).json({
                    error: 'Download failed',
                    message: err.message
                });
            }
        });
    } catch (error) {
        console.error('Error in download:', error);
        res.status(500).json({
            error: 'Download failed',
            message: error.message
        });
    }
};

module.exports = {
    generatePdf,
    downloadPdf
};
