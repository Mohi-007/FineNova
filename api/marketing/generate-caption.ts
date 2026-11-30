// Vercel Serverless Function: AI Marketing Caption Generator
// Leverages Google Gemini or Groq API to craft high-converting Instagram copy

import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { productName, sku, category, features, specifications } = req.body;

  if (!productName) {
    return res.status(400).json({ error: 'Missing productName' });
  }

  const geminiApiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

  if (geminiApiKey) {
    try {
      const prompt = `You are a professional social media marketing copywriter for "Fine Nova", a premium water purification and treatment equipment brand in India.
Write an engaging, high-converting Instagram post caption for:
Product: ${productName} (SKU: ${sku}, Category: ${category})
Key Features: ${Array.isArray(features) ? features.join(', ') : 'High efficiency, durable, 1-year warranty'}

Format requirements:
1. Catchy headline hook with emojis.
2. 2-3 engaging body sentences highlighting purity, health benefits, industrial engineering or cost savings.
3. Call-to-action (e.g., "Tap the link in bio to shop now with 10% off using code FINENOVA10").
4. 6-8 high-volume relevant hashtags (e.g. #WaterPurifier #FineNova #PureWater #AlkalineWater #CleanWaterIndia #HomeAppliances).

Return only the caption with hashtags.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 500 },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const captionText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (captionText) {
          const hashtags = (captionText.match(/#[a-zA-Z0-9_]+/g) || [
            '#WaterPurifier', '#FineNova', '#PureWater', '#CleanWaterIndia'
          ]);
          return res.status(200).json({
            caption: captionText,
            hashtags,
            source: 'gemini-1.5-flash',
          });
        }
      }
    } catch (e) {
      console.warn('Gemini API call failed, generating fallback copy', e);
    }
  }

  // Fallback high-converting marketing copy generator
  const fallbackCaption = `💧 Pure Living Starts with Fine Nova!\n\nElevate your water quality with the ${productName} (${sku}). Engineered for unmatched purity, high flow efficiency, and certified safety for your loved ones.\n\n✨ Why Choose Fine Nova?\n- Certified multi-stage purification\n- 1-Year Comprehensive Warranty & Doorstep Service\n- Wholesale Dealer & Institutional Pricing Available\n\n👉 Shop now at finenova.com or tap the link in bio. Use code FINENOVA10 for 10% off your first purchase!\n\n#WaterPurifier #FineNova #PureWater #HealthyLiving #CleanWaterIndia #SafeDrinkingWater #HomeAppliances #WaterFiltration`;

  return res.status(200).json({
    caption: fallbackCaption,
    hashtags: ['#WaterPurifier', '#FineNova', '#PureWater', '#HealthyLiving', '#CleanWaterIndia', '#SafeDrinkingWater'],
    source: 'fine-nova-template-engine',
  });
}
