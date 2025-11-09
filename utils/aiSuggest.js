import axios from 'axios';

const API_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct";
const API_KEY = process.env.EXPO_PUBLIC_HUGGINGFACE_KEY; // 🔑 Add your Hugging Face API key

export async function getAISuggestion(habitSummary) {
  try {
    const response = await axios.post(
      API_URL,
      {
        inputs: `The user currently practices these habits: ${habitSummary}. Suggest one new positive habit they should try and explain why.`,
      },
      {
        headers: { Authorization: `Bearer ${API_KEY}` },
      }
    );
    return response.data[0]?.generated_text || "Try staying consistent and keep learning something new daily! 💪";
  } catch (error) {
    console.error("AI Suggestion Error:", error);
    return "AI could not generate a suggestion right now. Try again later.";
  }
}
