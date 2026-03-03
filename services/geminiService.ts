
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getChemicalAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "Eres un experto agrónomo especializado en floricultura. Proporcionas consejos precisos sobre mezclas de agroquímicos, seguridad y manejo de inventario. Responde de manera profesional y en español.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lo siento, no pude procesar tu consulta técnica en este momento.";
  }
};

export const analyzeMixtureSafety = async (chemicals: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analiza la compatibilidad y seguridad de mezclar estos compuestos: ${chemicals.join(', ')}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            warnings: { type: Type.STRING },
            recommendations: { type: Type.STRING },
          },
          required: ["isSafe", "warnings", "recommendations"],
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Safety Analysis Error:", error);
    return null;
  }
};
