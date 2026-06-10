import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Google GenAI to avoid crashing if GEMINI_API_KEY is not defined
let aiClient: GoogleGenAI | null = null;
function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === '') {
    console.warn('GEMINI_API_KEY is not set or is using the placeholder. Fallback mock will be used.');
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Product Recommendations Endpoint
app.post('/api/recommendations', async (req, res) => {
  const { mood, flavorProfile, temperaturePreference } = req.body;

  // Log requirements
  console.log(`Received recommendations request: mood=${mood}, flavor=${flavorProfile}, temp=${temperaturePreference}`);

  const fallbackRecommendations = {
    recommendedBeverage: {
      name: mood === 'tired' ? 'Venti Gold-Dusted Shot Booster' : 
            mood === 'stressed' ? 'Lavender Oat Cream Silken Macchiato' : 
            flavorProfile === 'sweet' ? 'Caramel Velvet Cloud Crème' : 'Signature Emerald Espresso Velvet',
      description: `A masterfully styled handcrafted beverage featuring an ultra-smooth espresso extraction, hand-shaken with premium sweet creams and subtle spices tailored perfectly for your ${mood} mood and ${flavorProfile} flavor profile preference.`,
      pairingDescription: 'Best paired warmed with our All-Butter Croissant or Red Velvet Loaf Cake.',
      customizationSecret: 'Ask the barista for double blonde shots, oat milk substitution, and an extra swirl of dark caramel drizzle at checkout.',
      estimatedCalories: temperaturePreference === 'hot' ? 180 : 220,
      visualTone: temperaturePreference === 'hot' ? 'Golden cream with rich espresso swirls and a light velvet froth' : 'Crisp layered ice, pale gold cream floating over an obsidian espresso core'
    },
    matchingMenuIds: mood === 'tired' ? ['espresso-solo', 'caffe-latte'] : 
                      temperaturePreference === 'iced' ? ['cold-brew', 'caramel-frappuccino', 'mango-dragonfruit-refresher'] :
                      ['cappuccino', 'caffe-latte', 'caffe-americano'],
    apiKeyMissing: false
  };

  const client = getGenAIClient();
  if (!client) {
    // Return mock fallback but flag that the api key is missing so the UI can optionally show a nice notice
    return res.json({
      ...fallbackRecommendations,
      apiKeyMissing: true
    });
  }

  try {
    const prompt = `Formulate a single ultra-premium, customized coffee or tea recipe perfect for someone feeling "${mood}", who craves something "${flavorProfile}" and prefers it "${temperaturePreference}". Choose 1-2 items from the real menu that closely align: 'espresso-solo' (Signature Espresso), 'caffe-americano', 'cappuccino', 'caffe-latte', 'cold-brew' (Vanilla Sweet Cream Cold Brew), 'caramel-frappuccino', 'mocha-frappuccino', 'java-chip-frappuccino', 'strawberry-acai-refresher', 'mango-dragonfruit-refresher'.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an artisanal barista. Recommend a highly creative, custom-crafted coffee shop drink and specify matching standard menu items in JSON format.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedBeverage: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: 'Creative name of the customized espresso or tea drink' },
                description: { type: Type.STRING, description: 'Mouthwatering description of the rich textures, notes, and preparation.' },
                pairingDescription: { type: Type.STRING, description: 'Excellent baked good pairing suggestions.' },
                customizationSecret: { type: Type.STRING, description: 'Barista tip: exactly how to instruct your server to customize this drink.' },
                estimatedCalories: { type: Type.INTEGER, description: 'Calculated calories (integer between 10 and 500)' },
                visualTone: { type: Type.STRING, description: 'Artistic color and layer description' }
              },
              required: ['name', 'description', 'pairingDescription', 'customizationSecret', 'estimatedCalories', 'visualTone']
            },
            matchingMenuIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Select relevant IDs from: ["espresso-solo", "caffe-americano", "cappuccino", "caffe-latte", "cold-brew", "caramel-frappuccino", "mocha-frappuccino", "java-chip-frappuccino", "strawberry-acai-refresher", "mango-dragonfruit-refresher"]'
            }
          },
          required: ['recommendedBeverage', 'matchingMenuIds']
        }
      }
    });

    const parsedData = JSON.parse(response.text || '{}');
    return res.json({
      ...parsedData,
      apiKeyMissing: false
    });
  } catch (error) {
    console.error('Error generating AI recommendation:', error);
    // Graceful fallback if Gemini API encounters any error
    return res.json({
      ...fallbackRecommendations,
      apiError: true
    });
  }
});

// Setup dev vs production environment
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    // Integrate Vite as a middleware
    const viteInstance = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(viteInstance.middlewares);
    console.log('Vite middleware mounted in Development mode.');
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Static server mounted for Production.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Coffee house server started on port ${PORT}`);
    console.log(`Access the application at http://localhost:${PORT}`);
  });
}

setupServer();
