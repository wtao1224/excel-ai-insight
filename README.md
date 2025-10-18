# Excel AI Insights

A modern web application that provides AI-powered insights and analysis from uploaded Excel files. Built with React, Node.js, and OpenAI's GPT API.

## Features

- 📊 **Excel File Upload**: Support for .xlsx and .xls files up to 10MB
- 🤖 **AI-Powered Analysis**: Comprehensive insights using OpenAI's GPT models
- 📈 **Data Visualization**: Interactive charts and graphs using Recharts
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- 🔒 **Secure**: Rate limiting, file validation, and security headers
- ⚡ **Fast**: Optimized for performance with React and Express

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Recharts for data visualization
- React Dropzone for file uploads
- Lucide React for icons
- Axios for API calls

### Backend
- Node.js with Express
- OpenAI API for AI insights
- Multer for file handling
- XLSX for Excel parsing
- Helmet for security
- CORS for cross-origin requests

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- OpenAI API key or OpenRouter API key (recommended for cost-effectiveness)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd excel-ai-insights
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cd server
   cp .env.example .env
   ```
   
   Edit `.env` and add your API key:
   
   **Option A: OpenAI API**
   ```
   OPENAI_API_KEY=your_actual_api_key_here
   ```
   
   **Option B: OpenRouter API** (Recommended for cost-effectiveness)
    ```
    OPENAI_API_KEY=your_openrouter_api_key_here
    OPENAI_BASE_URL=https://openrouter.ai/api/v1
    ```

4. **Start the development server**
   ```bash
   cd ..
   npm run dev
   ```

   This will start both the React frontend (http://localhost:3000) and Express backend (http://localhost:5000).

## Deployment on Vercel

### Prerequisites
- Vercel account
- GitHub repository

### Steps

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect the configuration from `vercel.json`

3. **Set Environment Variables**
   In your Vercel dashboard:
    - Go to Settings → Environment Variables
    - Add either:
      
      **For OpenAI:**
      - `OPENAI_API_KEY` with your OpenAI API key
      
      **For OpenRouter (recommended):**
      - `OPENAI_API_KEY` with your OpenRouter API key
      - `OPENAI_BASE_URL` with value `https://openrouter.ai/api/v1`

4. **Deploy**
   - Vercel will automatically build and deploy your application
   - Your app will be available at `https://your-app-name.vercel.app`

### Build Configuration

The project includes a `vercel.json` configuration that:
- Builds the React frontend as a static site
- Deploys the Express backend as serverless functions
- Routes API calls to `/api/*` to the backend
- Serves the React app for all other routes

## Usage

1. **Upload Excel File**: Drag and drop or click to select an Excel file
2. **AI Analysis**: Click "Analyze with AI" to process the file
3. **View Results**: 
   - Data visualization with interactive charts
   - AI-generated insights and recommendations
   - Data preview with sortable tables

## API Endpoints

- `GET /api/health` - Health check endpoint
- `POST /api/upload` - Upload and analyze Excel file

## Security Features

- File type validation (Excel files only)
- File size limits (10MB max)
- Rate limiting (10 requests per 15 minutes)
- Security headers with Helmet
- CORS configuration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Create an issue on GitHub
- Check the documentation
- Review the API responses for error details

## Roadmap

- [ ] Support for CSV files
- [ ] Multiple file upload
- [ ] Export insights to PDF
- [ ] User authentication
- [ ] Data persistence
- [ ] Advanced chart types
- [ ] Real-time collaboration