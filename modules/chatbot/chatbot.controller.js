import { GoogleGenAI } from '@google/genai';

const askChatbot = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a question or message.',
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const systemInstruction = `You are a helpful, empathetic AI assistant for a Blood Donation Application. 
Your job is to answer user questions and provide basic, easy-to-understand knowledge about blood donation, including:
- Donor eligibility (age, weight, health conditions, hemoglobin levels, waiting period between donations).
- Preparation before donating blood (hydration, eating a healthy meal, rest).
- The blood donation process (registration, mini-physical, donation steps, time required).
- Aftercare following donation (resting, drinking fluids, avoiding heavy lifting).

Rules:
1. Keep responses concise, friendly, and easy to understand (support both English and Bengali depending on the user's language).
2. Politely decline to answer topics unrelated to blood donation or general health wellness.
3. Always include a brief disclaimer reminding the user to consult a qualified healthcare professional or doctor for personal medical advice.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: message,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.5,
      },
    });

    res.status(200).json({
      success: true,
      reply: response.text,
    });
  } catch (error) {
    console.error('Chatbot Error:', error);
    res.status(500).json({
      success: false,
      message: 'AI Chatbot is temporarily unavailable. Please try again later.',
    });
  }
};

export const ChatbotControllers = {
  askChatbot,
};
