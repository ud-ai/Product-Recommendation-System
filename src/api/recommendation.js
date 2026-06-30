/**
 * recommendation.js – wrapper for Google Gemini (Generative Language) API.
 * Reads the API key from VITE_GEMINI_API_KEY (in .env) and sends the user prompt
 * to the model. Expects the model to reply with a JSON array of product names.
 */
import axios from 'axios';

/**
 * fetchRecommendations – call Gemini chat model.
 * @param {string} prompt – user supplied preference, e.g., "phone under $500".
 * @returns {Promise<string[]>} – array of product names suggested by the model.
 */
export async function fetchRecommendations(prompt) {
  // Check import.meta.env first (Vite), fallback to process.env (Node)
  const apiKey = (typeof import.meta !== 'undefined' && import.meta.env)
    ? import.meta.env.VITE_GEMINI_API_KEY 
    : (typeof process !== 'undefined' && process.env ? process.env.VITE_GEMINI_API_KEY : undefined);
    
  if (!apiKey) {
    throw new Error('Gemini API key not set. Add VITE_GEMINI_API_KEY to .env');
  }

  // Use the recommended stable model for general tasks
  const model = 'gemini-2.5-flash';

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  // System instruction combined with user input for clear guidance
  const promptMessage = `
You are an expert product recommendation system. We have a set of products with their exact details:
1. iPhone SE - PREMIUM MOBILE, Price: $429
2. Samsung Galaxy A57 5G - PREMIUM MOBILE, Price: $449
3. Google Pixel 7 Pro - PREMIUM MOBILE, Price: $899
4. Sony WH-1000XM5 Wireless Noise-Canceling Headphones - AUDIO INTELLIGENCE, Price: $399
5. Apple AirPods Max - AUDIO INTELLIGENCE, Price: $549
6. Lumina X-10 Camera - PHOTOGRAPHY, Price: $1200

The user preference is: "${prompt}"

Your task:
- Analyze the user preference (for price limits, category requirements, or keywords).
- Strictly filter the products matching the criteria. If the user asks for a "phone", do not return cameras or audio.
- Output a JSON array containing ONLY the names of the matching products (e.g. ["iPhone SE", "Sony WH-1000XM5 Wireless Noise-Canceling Headphones"]).
- Respond ONLY with the JSON array. Do not include markdown blocks, backticks, or extra text.
`;

  const requestBody = {
    contents: [
      {
        parts: [
          { text: promptMessage }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 300
    }
  };

  let response;
  try {
    response = await axios.post(url, requestBody, {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.warn('Gemini API call failed, running local fallback logic:', error.message);
    
    // Local fallback matching algorithm aligned with custom product catalog
    const query = prompt.toLowerCase();
    const matches = [];
    
    // Check for phone keywords, ensuring we don't match on "headphone" queries containing "phone" (e.g. noise-canceling headphones)
    if ((query.includes('phone') || query.includes('mobile') || query.includes('cell')) && !query.includes('headphone')) {
      if (query.includes('500') || query.includes('cheap') || query.includes('budget') || query.includes('under 500') || query.includes('se')) {
        matches.push('iPhone SE', 'Samsung Galaxy A57 5G');
      } else if (query.includes('pro') || query.includes('pixel') || query.includes('premium') || query.includes('7')) {
        matches.push('Google Pixel 7 Pro');
      } else {
        matches.push('iPhone SE', 'Samsung Galaxy A57 5G', 'Google Pixel 7 Pro');
      }
    }
    
    if (query.includes('headphones') || query.includes('headphone') || query.includes('audio') || query.includes('music') || query.includes('sound') || query.includes('noise')) {
      if (query.includes('sony') || query.includes('wh') || query.includes('black') || query.includes('399')) {
        matches.push('Sony WH-1000XM5 Wireless Noise-Canceling Headphones');
      } else if (query.includes('apple') || query.includes('max') || query.includes('airpods') || query.includes('549')) {
        matches.push('Apple AirPods Max');
      } else {
        matches.push('Sony WH-1000XM5 Wireless Noise-Canceling Headphones', 'Apple AirPods Max');
      }
    }

    if (query.includes('camera') || query.includes('photography') || query.includes('photo') || query.includes('shoot') || query.includes('webcam') || query.includes('lumina')) {
      matches.push('Lumina X-10 Camera');
    }
    
    // Fallbacks if no specific keywords are resolved
    if (matches.length === 0) {
      if (query.includes('under 500') || query.includes('under $500')) {
        return ['iPhone SE', 'Samsung Galaxy A57 5G', 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones'];
      }
      return ['iPhone SE', 'Samsung Galaxy A57 5G', 'Google Pixel 7 Pro', 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones', 'Apple AirPods Max', 'Lumina X-10 Camera'];
    }
    
    return matches;
  }

  let content = response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
  
  if (!content) {
    console.error('Gemini response missing expected text:', response.data);
    return [];
  }

  // Strip markdown JSON code blocks if the model includes them
  if (content.startsWith('```json')) {
    content = content.replace(/^```json/, '').replace(/```$/, '').trim();
  } else if (content.startsWith('```')) {
    content = content.replace(/^```/, '').replace(/```$/, '').trim();
  }

  try {
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to parse Gemini response as JSON. Raw output:', content, e);
    // Simple regex fallback to capture words in quotes
    const matches = content.match(/"([^"]+)"/g);
    if (matches) {
      return matches.map(m => m.replace(/"/g, ''));
    }
    return [];
  }
}
