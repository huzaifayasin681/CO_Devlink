import { GoogleGenAI } from '@google/genai';

export class AIAnalysisError extends Error {
  constructor(message: string, public cause?: unknown) {
    super(message);
    this.name = 'AIAnalysisError';
  }
}

const getAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new AIAnalysisError('Gemini API key not configured');
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

interface RepoData {
  name: string;
  description?: string | null;
  language?: string | null;
  topics?: string[];
}

export async function analyzeProject(repoData: RepoData) {
  const ai = getAI();
  try {
    const prompt = `Analyze this GitHub repository and provide:
1. A compelling 2-3 sentence project description
2. Key features (3-5 bullet points)
3. Technical highlights

Repository: ${repoData.name}
Description: ${repoData.description || 'No description'}
Language: ${repoData.language || 'Unknown'}
Topics: ${repoData.topics?.join(', ') || 'None'}

Format as JSON: { "description": "", "features": [], "highlights": "" }`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });
    
    const text = response.text || '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new AIAnalysisError('Failed to parse AI response');
    }
    
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    if (error instanceof AIAnalysisError) {
      throw error;
    }
    throw new AIAnalysisError('AI service temporarily unavailable', error);
  }
}

export async function chatWithAssistant(message: string, context: string) {
  const ai = getAI();
  
  try {
    const prompt = `You are a helpful AI assistant for Devlink, a web development agency. 

Context about Devlink:
${context}

User message: ${message}

Provide a helpful, concise response. Be friendly and professional.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });
    
    return response.text || '';
  } catch (error) {
    throw new AIAnalysisError('AI service temporarily unavailable', error);
  }
}
