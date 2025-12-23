import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

export async function analyzeSector(sector, data) {
  const prompt = `
Analyze Indian ${sector} sector.

Provide:
- Current trends
- Trade opportunities
- Risks
- Short-term outlook

Market Data:
${data}
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
