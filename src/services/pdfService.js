const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const BRAND_NAME = 'TextToPDF API';
const WATERMARK_TEXT = '© TextToPDF API';

const createPdf = (text) => {
    return new Promise((resolve, reject) => {
        try {
            // Generate unique filename
            const filename = `document_${uuidv4()}.pdf`;
            const publicDir = path.join(__dirname, '../../public');
            const filePath = path.join(publicDir, filename);

            // Ensure public directory exists
            if (!fs.existsSync(publicDir)) {
                fs.mkdirSync(publicDir, { recursive: true });
            }

            // Create PDF document
            const doc = new PDFDocument({
                size: 'A4',
                margins: {
                    top: 72,
                    bottom: 72,
                    left: 72,
                    right: 72
                },
                bufferPages: true
            });

            // Pipe to file
            const writeStream = fs.createWriteStream(filePath);
            doc.pipe(writeStream);

            // Add header with brand
            addHeader(doc);

            // Add main text content
            addTextContent(doc, text);

            // Get the total page count AFTER all content is added
            const range = doc.bufferedPageRange();
            const totalPages = range.start + range.count;

            // Add watermark and page numbers to all pages
            for (let i = 0; i < totalPages; i++) {
                doc.switchToPage(i);
                addWatermark(doc);
                addPageNumber(doc, i + 1, totalPages);
            }

            // Finalize PDF
            doc.end();

            writeStream.on('finish', () => {
                const stats = fs.statSync(filePath);
                resolve({
                    filename,
                    filePath,
                    size: formatFileSize(stats.size),
                    createdAt: new Date().toISOString()
                });
            });

            writeStream.on('error', (error) => {
                reject(error);
            });
        } catch (error) {
            reject(error);
        }
    });
};

const addHeader = (doc) => {
    const pageWidth = doc.page.width;

    // Brand header
    doc.fontSize(20)
        .fillColor('#2563eb')
        .font('Helvetica-Bold')
        .text(BRAND_NAME, 72, 30, {
            width: pageWidth - 144,
            align: 'center'
        });

    // Separator line
    doc.strokeColor('#e5e7eb')
        .lineWidth(1)
        .moveTo(72, 55)
        .lineTo(pageWidth - 72, 55)
        .stroke();

    // Reset position for main content
    doc.moveDown(2);
};

const addTextContent = (doc, text) => {
    const pageWidth = doc.page.width;
    const contentWidth = pageWidth - 144; // margins on both sides

    // Title
    doc.fontSize(14)
        .fillColor('#1f2937')
        .font('Helvetica-Bold')
        .text('Document Content', {
            width: contentWidth,
            align: 'left'
        });

    doc.moveDown(0.5);

    // Date
    doc.fontSize(10)
        .fillColor('#6b7280')
        .font('Helvetica')
        .text(`Generated on: ${new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })}`, {
            width: contentWidth,
            align: 'left'
        });

    doc.moveDown(1);

    // Separator
    doc.strokeColor('#e5e7eb')
        .lineWidth(0.5)
        .moveTo(72, doc.y)
        .lineTo(pageWidth - 72, doc.y)
        .stroke();

    doc.moveDown(1);

    // Main text content
    doc.fontSize(12)
        .fillColor('#374151')
        .font('Helvetica')
        .text(text, {
            width: contentWidth,
            align: 'justify',
            lineGap: 5,
            paragraphGap: 10
        });
};

const addWatermark = (doc) => {
    const pageWidth = doc.page.width;
    const pageHeight = doc.page.height;
    const centerX = pageWidth / 2;
    const centerY = pageHeight / 2;

    // Draw circular logo background - large and centered
    doc.save();
    doc.fillColor('#2563eb')
        .opacity(0.06)
        .circle(centerX, centerY, 150)
        .fill();
    doc.restore();

    // Draw large "PDF" text in center
    doc.save();
    doc.fillColor('#1e40af')
        .opacity(0.12)
        .fontSize(120)
        .font('Helvetica-Bold');
    const pdfTextWidth = doc.widthOfString('PDF');
    doc.text('PDF', centerX - pdfTextWidth / 2, centerY - 60, {
        lineBreak: false,
        continued: false
    });
    doc.restore();

    // Draw brand name below the PDF text
    doc.save();
    doc.fillColor('#1e40af')
        .opacity(0.12)
        .fontSize(28)
        .font('Helvetica-Bold');
    const brandTextWidth = doc.widthOfString('TextToPDF API');
    doc.text('TextToPDF API', centerX - brandTextWidth / 2, centerY + 70, {
        lineBreak: false,
        continued: false
    });
    doc.restore();
};

const addPageNumber = (doc, currentPage, totalPages) => {
    const pageWidth = doc.page.width;
    const pageHeight = doc.page.height;

    // Page number - bottom right corner
    doc.save();
    doc.fillColor('#6b7280')
        .opacity(1)
        .fontSize(10)
        .font('Helvetica');
    const pageText = `Page ${currentPage} of ${totalPages}`;
    const textWidth = doc.widthOfString(pageText);
    doc.text(pageText, pageWidth - textWidth - 40, pageHeight - 40, {
        lineBreak: false,
        continued: false
    });
    doc.restore();
};

const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

module.exports = {
    createPdf
};
