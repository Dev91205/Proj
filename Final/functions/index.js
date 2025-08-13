const functions = require("firebase-functions");
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize the Gemini client.
// IMPORTANT: Set your API key in Firebase config using the CLI:
// firebase functions:config:set gemini.key="YOUR_GEMINI_API_KEY"
const genAI = new GoogleGenerativeAI(functions.config().gemini.key);

exports.diagnose = functions.https.onCall(async (data, context) => {
  const userPrompt = data.prompt;

  if (!userPrompt) {
    throw new functions.https.HttpsError('invalid-argument', 'The function must be called with one argument "prompt" containing the message to diagnose.');
  }

  const systemPrompt = "You are FixItBot, an expert electronics technician. Your goal is to diagnose user problems. First, acknowledge their problem. Then, ask one single, simple clarifying question to narrow down the issue. Keep your response under 50 words.";

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const fullPrompt = `${systemPrompt}\n\nUser's Problem: "${userPrompt}"`;
    
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    return { text: text };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new functions.https.HttpsError('internal', 'Failed to call the AI model.');
  }
});