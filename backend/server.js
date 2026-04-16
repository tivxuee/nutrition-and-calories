const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3000;

// Demo mode flag - set to true if no API key provided
const DEMO_MODE = !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here';

// Initialize OpenAI client (only if not in demo mode)
let openai;
if (!DEMO_MODE) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'food-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Demo food database
const demoFoods = [
  {
    name: '苹果',
    confidence: 0.95,
    serving_size: '100g',
    nutrition: {
      calories: 52,
      protein: 0.3,
      fat: 0.2,
      carbohydrates: 14,
      fiber: 2.4,
      sugar: 10
    }
  },
  {
    name: '香蕉',
    confidence: 0.93,
    serving_size: '100g',
    nutrition: {
      calories: 89,
      protein: 1.1,
      fat: 0.3,
      carbohydrates: 23,
      fiber: 2.6,
      sugar: 12
    }
  },
  {
    name: '米饭',
    confidence: 0.90,
    serving_size: '100g',
    nutrition: {
      calories: 130,
      protein: 2.7,
      fat: 0.3,
      carbohydrates: 28,
      fiber: 0.4,
      sugar: 0.1
    }
  },
  {
    name: '鸡肉',
    confidence: 0.92,
    serving_size: '100g',
    nutrition: {
      calories: 165,
      protein: 31,
      fat: 3.6,
      carbohydrates: 0,
      fiber: 0,
      sugar: 0
    }
  },
  {
    name: '牛肉',
    confidence: 0.91,
    serving_size: '100g',
    nutrition: {
      calories: 250,
      protein: 26,
      fat: 15,
      carbohydrates: 0,
      fiber: 0,
      sugar: 0
    }
  },
  {
    name: '鸡蛋',
    confidence: 0.94,
    serving_size: '100g',
    nutrition: {
      calories: 143,
      protein: 12.6,
      fat: 9.5,
      carbohydrates: 0.7,
      fiber: 0,
      sugar: 0.6
    }
  },
  {
    name: '蔬菜沙拉',
    confidence: 0.88,
    serving_size: '100g',
    nutrition: {
      calories: 45,
      protein: 2,
      fat: 3,
      carbohydrates: 4,
      fiber: 2,
      sugar: 3
    }
  },
  {
    name: '三明治',
    confidence: 0.89,
    serving_size: '100g',
    nutrition: {
      calories: 250,
      protein: 8,
      fat: 10,
      carbohydrates: 32,
      fiber: 2,
      sugar: 4
    }
  }
];

// Routes

// Root endpoint
app.get('/', (req, res) => {
  const mode = DEMO_MODE ? '🎮 DEMO MODE' : '🚀 PRODUCTION MODE';
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Food Tracker API</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
            .status { padding: 20px; border-radius: 10px; margin-bottom: 20px; }
            .success { background: #d4edda; border: 1px solid #c3e6cb; color: #155724; }
            .warning { background: #fff3cd; border: 1px solid #ffeeba; color: #856404; }
            h1 { color: #FF6B6B; }
            .endpoint { background: #f8f9fa; padding: 15px; margin: 10px 0; border-radius: 5px; }
            .method { color: #4ECDC4; font-weight: bold; }
        </style>
    </head>
    <body>
        <h1>🍎 Food Tracker API</h1>
        
        <div class="status ${DEMO_MODE ? 'warning' : 'success'}">
            <h2>${mode}</h2>
            <p>${DEMO_MODE ? 'Using demo data (8 preset foods)' : 'Using OpenAI Vision API'}</p>
        </div>
        
        <h2>Available Endpoints:</h2>
        
        <div class="endpoint">
            <span class="method">GET</span> <strong>/api/health</strong>
            <p>Check API status and mode</p>
        </div>
        
        <div class="endpoint">
            <span class="method">POST</span> <strong>/api/analyze-food</strong>
            <p>Upload and analyze food image (multipart/form-data with 'image' field)</p>
        </div>
        
        <div class="endpoint">
            <span class="method">GET</span> <strong>/api/food/:name</strong>
            <p>Get nutrition info by food name (demo data only)</p>
        </div>
        
        <p><em>Use the Expo app or web-demo.html to interact with this API.</em></p>
    </body>
    </html>
  `);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Food Tracker API is running',
    mode: DEMO_MODE ? 'DEMO MODE (using sample data)' : 'PRODUCTION MODE (using OpenAI API)'
  });
});

// Upload and analyze food image
app.post('/api/analyze-food', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    const imageUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;

    // Demo mode: return random food from demo database
    if (DEMO_MODE) {
      const randomFood = demoFoods[Math.floor(Math.random() * demoFoods.length)];
      const result = {
        ...randomFood,
        image_url: imageUrl,
        id: `food-${Date.now()}`,
        timestamp: new Date().toISOString()
      };
      return res.json(result);
    }

    // Production mode: Use OpenAI Vision API
    const imagePath = req.file.path;
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');

    // Call OpenAI Vision API to analyze the food
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Analyze this food image and provide detailed nutritional information in JSON format.

Please identify the food and provide the following information:
- name: the name of the food (in Chinese and English)
- confidence: your confidence level (0-1)
- serving_size: estimated serving size
- nutrition: detailed nutritional breakdown including:
  - calories: in kcal
  - protein: in grams
  - fat: in grams
  - carbohydrates: in grams
  - fiber: in grams
  - sugar: in grams

Return ONLY the JSON without any additional text or explanations. Format:
{
  "name": "Food Name",
  "confidence": 0.95,
  "serving_size": "100g",
  "nutrition": {
    "calories": 250,
    "protein": 15,
    "fat": 10,
    "carbohydrates": 30,
    "fiber": 3,
    "sugar": 5
  }
}`
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    // Parse the response
    const content = response.choices[0].message.content;

    // Extract JSON from the response
    let result;
    try {
      // Try to parse the entire response as JSON
      result = JSON.parse(content);
    } catch (e) {
      // If that fails, try to extract JSON from markdown code blocks
      const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[1]);
      } else {
        throw new Error('Failed to parse AI response');
      }
    }

    // Add image URL to result
    result.image_url = imageUrl;
    result.id = `food-${Date.now()}`;
    result.timestamp = new Date().toISOString();

    res.json(result);

  } catch (error) {
    console.error('Error analyzing food:', error);
    res.status(500).json({
      error: 'Failed to analyze food image',
      message: error.message
    });
  }
});

// Get food nutrition by name (fallback for demo)
app.get('/api/food/:name', async (req, res) => {
  try {
    const foodName = req.params.name.toLowerCase();
    const result = demoFoods.find(food => 
      food.name.toLowerCase().includes(foodName) || 
      foodName.includes(food.name.toLowerCase().split(' ')[0])
    );

    if (result) {
      res.json(result);
    } else {
      res.status(404).json({ error: 'Food not found in database' });
    }
  } catch (error) {
    console.error('Error fetching food:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File size too large. Maximum 5MB' });
    }
  }
  res.status(500).json({ error: error.message });
});

// Start server
app.listen(PORT, () => {
  const mode = DEMO_MODE ? '🎮 DEMO MODE' : '🚀 PRODUCTION MODE';
  console.log(`\n${mode}\n`);
  console.log(`Food Tracker API server running on http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📸 Upload endpoint: http://localhost:${PORT}/api/analyze-food`);
  console.log(`\n${DEMO_MODE ? '⚠️  Using demo data (no API key configured)' : '✅ Using OpenAI Vision API'}\n`);
});
