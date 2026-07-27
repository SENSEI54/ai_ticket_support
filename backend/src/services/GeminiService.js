import dotenv from 'dotenv';
dotenv.config();

export class GeminiService {
  static async generateInitialTicketAnalysis(customerName, question) {
    const genericResponse = 'Thank you for reaching out to us. Our agent will connect with you shortly.';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || !apiKey.trim()) {
      return {
        category: 'General',
        response: genericResponse,
        confidence: 0,
        error: 'GEMINI_API_KEY is missing or unconfigured in backend/.env'
      };
    }

    try {
      const modelsToTry = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-flash-latest'];
      let lastErrMsg = '';

      for (const modelName of modelsToTry) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey.trim()}`;
        const prompt = `
You are a senior customer support AI representative for an enterprise software platform.
A customer named "${customerName}" submitted the following support question:
"${question}"

Analyze the question and respond with a strictly valid JSON object ONLY with no markdown formatting, backticks, or additional text.
JSON Structure:
{
  "category": "Technical" | "Billing" | "Account" | "General",
  "response": "Detailed, polite, and helpful professional support response addressing their exact issue.",
  "confidence": 92
}
        `;

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        });

        const data = await response.json();

        if (response.ok && data.candidates?.[0]?.content?.parts?.[0]?.text) {
          const text = data.candidates[0].content.parts[0].text;
          const cleanJsonStr = text.replace(/```json/gi, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(cleanJsonStr);

          const validCategories = ['Technical', 'Billing', 'Account', 'General'];
          const category = validCategories.includes(parsed.category) ? parsed.category : 'General';
          const aiResp = parsed.response || genericResponse;
          const confidence = typeof parsed.confidence === 'number' ? Math.min(100, Math.max(0, parsed.confidence)) : 90;

          return { category, response: aiResp, confidence, error: null };
        }

        if (data.error) {
          lastErrMsg = data.error.message || `HTTP ${response.status}`;
          if (data.error.status === 'INVALID_ARGUMENT' || lastErrMsg.includes('API key not valid')) {
            return {
              category: 'General',
              response: genericResponse,
              confidence: 0,
              error: 'Invalid Gemini API key. Please check GEMINI_API_KEY in backend/.env'
            };
          }
        }
      }

      return {
        category: 'General',
        response: genericResponse,
        confidence: 0,
        error: `Google Gemini API Error: ${lastErrMsg}`
      };
    } catch (error) {
      return {
        category: 'General',
        response: genericResponse,
        confidence: 0,
        error: `Gemini API Exception: ${error.message}`
      };
    }
  }

  static async generateThreadReply(customerName, historyMessages, newQuestion) {
    const genericResponse = 'Thank you for reaching out to us. Our agent will connect with you shortly.';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || !apiKey.trim()) {
      return {
        text: genericResponse,
        category: null,
        error: 'GEMINI_API_KEY is missing or unconfigured in backend/.env'
      };
    }

    try {
      const modelsToTry = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-flash-latest'];
      let lastErrMsg = '';

      for (const modelName of modelsToTry) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey.trim()}`;
        const formattedHistory = (historyMessages || [])
          .map(m => `${m.sender === 'user' ? customerName : 'AI Support'}: ${m.content}`)
          .join('\n');

        const prompt = `
You are an AI Customer Support Specialist engaging in an ongoing chat support ticket with customer "${customerName}".

Conversation History:
${formattedHistory}

Customer's New Message:
"${newQuestion}"

Analyze the conversation context and determine if the ticket category tag should be updated on the fly.
Respond with a strictly valid JSON object ONLY with no markdown formatting, backticks, or additional text.
JSON Structure:
{
  "category": "Technical" | "Billing" | "Account" | "General",
  "response": "Direct, empathetic, clear, and helpful response to solve their issue."
}
        `;

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        });

        const data = await response.json();

        if (response.ok && data.candidates?.[0]?.content?.parts?.[0]?.text) {
          const text = data.candidates[0].content.parts[0].text;
          const cleanJsonStr = text.replace(/```json/gi, '').replace(/```/g, '').trim();

          let parsedText = text.trim();
          let newCategory = null;

          try {
            const parsed = JSON.parse(cleanJsonStr);
            parsedText = parsed.response || parsedText;
            const validCategories = ['Technical', 'Billing', 'Account', 'General'];
            if (validCategories.includes(parsed.category)) {
              newCategory = parsed.category;
            }
          } catch (e) {
            parsedText = text.trim();
          }

          return {
            text: parsedText || genericResponse,
            category: newCategory,
            error: null
          };
        }

        if (data.error) {
          lastErrMsg = data.error.message || `HTTP ${response.status}`;
          if (data.error.status === 'INVALID_ARGUMENT' || lastErrMsg.includes('API key not valid')) {
            return {
              text: genericResponse,
              category: null,
              error: 'Invalid Gemini API key. Please check GEMINI_API_KEY in backend/.env'
            };
          }
        }
      }

      return {
        text: genericResponse,
        category: null,
        error: `Google Gemini API Error: ${lastErrMsg}`
      };
    } catch (error) {
      return {
        text: genericResponse,
        category: null,
        error: `Gemini API Exception: ${error.message}`
      };
    }
  }
}
