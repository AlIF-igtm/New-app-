import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function chatWithALU(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash",
    systemInstruction: "You are ALU, an intelligent AI assistant built into the ConnectSphere social platform. You are helpful, friendly, and smart, like ChatGPT. You represent the brand ConnectSphere. Keep your responses engaging and social-media-ready when appropriate."
  });

  const chat = model.startChat({
    history: history,
  });

  const result = await chat.sendMessage(prompt);
  const response = await result.response;
  return response.text();
}
