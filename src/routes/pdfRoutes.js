const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdfController');

// POST /api/generate-pdf - Generate PDF from text
router.post('/generate-pdf', pdfController.generatePdf);

// GET /api/download/:filename - Download generated PDF
router.get('/download/:filename', pdfController.downloadPdf);

module.exports = router;
