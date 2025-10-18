const express = require('express');
const cors = require('cors');
const multer = require('multer');
const XLSX = require('xlsx');
const { OpenAI } = require('openai');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize OpenAI (supports OpenRouter)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Can be OpenRouter API key
  baseURL: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1', // Default to OpenAI, can override for OpenRouter
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        file.mimetype === 'application/vnd.ms-excel') {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files are allowed!'), false);
    }
  }
});

// Helper function to analyze Excel data with AI
async function analyzeDataWithAI(data) {
  try {
    const prompt = `Analyze the following Excel data and provide comprehensive insights:

${JSON.stringify(data, null, 2)}

Please provide:
1. Data summary and key statistics
2. Trends and patterns identified
3. Notable observations
4. Recommendations based on the data
5. Potential data quality issues

Format your response in a structured way with clear sections.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1500,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to generate AI insights');
  }
}

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.post('/api/upload', upload.single('excel'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Parse Excel file
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheetNames = workbook.SheetNames;
    const data = {};

    // Convert all sheets to JSON
    sheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      data[sheetName] = XLSX.utils.sheet_to_json(worksheet);
    });

    // Generate AI insights
    const insights = await analyzeDataWithAI(data);

    // Calculate basic statistics
    const stats = {
      totalSheets: sheetNames.length,
      sheetNames: sheetNames,
      totalRows: Object.values(data).reduce((sum, sheet) => sum + sheet.length, 0),
      dataPreview: Object.keys(data).reduce((preview, sheetName) => {
        preview[sheetName] = data[sheetName].slice(0, 5); // First 5 rows
        return preview;
      }, {})
    };

    res.json({
      success: true,
      data: data,
      stats: stats,
      insights: insights,
      filename: req.file.originalname
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      error: 'Failed to process file', 
      message: error.message 
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
    }
  }
  res.status(500).json({ error: error.message });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;