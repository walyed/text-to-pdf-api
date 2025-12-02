# Text to PDF API

A simple REST API that converts text to PDF with watermark and page numbers.

## Features

- ✅ Convert text to PDF via POST request
- ✅ Brand watermark on every page
- ✅ Page numbers at the bottom
- ✅ Downloadable PDF files
- ✅ Ready for Render/Railway deployment

## API Endpoints

### Generate PDF

**POST** `/api/generate-pdf`

**Request Body:**
```json
{
  "text": "Your paragraph of text here. This can be as long as you want and will automatically span multiple pages if needed."
}
```

**Response:**
```json
{
  "success": true,
  "message": "PDF generated successfully",
  "data": {
    "filename": "document_uuid.pdf",
    "downloadUrl": "https://your-api.onrender.com/files/document_uuid.pdf",
    "apiDownloadUrl": "https://your-api.onrender.com/api/download/document_uuid.pdf",
    "size": "15.23 KB",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Download PDF

**GET** `/api/download/:filename`

Downloads the generated PDF file.

### Health Check

**GET** `/`

Returns API information and available endpoints.

## Local Development

### Prerequisites
- Node.js >= 18.0.0
- npm

### Installation

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Start production server
npm start
```

### Testing the API

Using cURL:
```bash
curl -X POST http://localhost:3000/api/generate-pdf \
  -H "Content-Type: application/json" \
  -d '{"text": "This is a sample paragraph that will be converted to PDF with a watermark and page numbers."}'
```

Using JavaScript/Fetch:
```javascript
const response = await fetch('http://localhost:3000/api/generate-pdf', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    text: 'Your text here...'
  })
});

const result = await response.json();
console.log(result.data.downloadUrl);
```

## Deployment

### Deploy to Render

1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com/)
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Render will automatically detect the `render.yaml` configuration
6. Click "Create Web Service"

Your API will be available at: `https://your-service-name.onrender.com`

### Deploy to Railway

1. Push your code to GitHub
2. Go to [Railway Dashboard](https://railway.app/)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will automatically detect the `railway.json` configuration
6. Your service will be deployed automatically

Your API will be available at: `https://your-service-name.up.railway.app`

## Project Structure

```
text-to-pdf-api/
├── src/
│   ├── index.js              # Main application entry point
│   ├── routes/
│   │   └── pdfRoutes.js      # API route definitions
│   ├── controllers/
│   │   └── pdfController.js  # Request handlers
│   └── services/
│       └── pdfService.js     # PDF generation logic
├── public/                    # Generated PDF files (auto-created)
├── .github/
│   └── copilot-instructions.md
├── package.json
├── render.yaml               # Render deployment config
├── railway.json              # Railway deployment config
├── .gitignore
└── README.md
```

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **PDF Generation:** PDFKit
- **Unique IDs:** UUID

## License

MIT
