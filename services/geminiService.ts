import { GoogleGenAI, Type } from "@google/genai";
import { WordItem } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWordsForCategory = async (categoryName: string): Promise<WordItem[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 5 simple Chinese words suitable for a 5-year-old child related to the category: "${categoryName}". 
      For each word, provide the character (Simplified Chinese), Pinyin, English translation, and a very simple sentence a child can understand.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              character: { type: Type.STRING },
              pinyin: { type: Type.STRING },
              english: { type: Type.STRING },
              sentence: { type: Type.STRING },
            },
            required: ["character", "pinyin", "english", "sentence"],
          },
        },
      },
    });

    const words = JSON.parse(response.text || '[]');
    // Add category to each item
    return words.map((w: any) => ({ ...w, category: categoryName }));
  } catch (error) {
    console.error("Error generating words:", error);
    throw error;
  }
};

export const generateIllustration = async (word: string, context: string): Promise<string | undefined> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A cute, colorful, cartoon-style illustration of ${word} (${context}) for a children's flashcard. 
            White background, simple lines, vibrant pastel colors, happy atmosphere. No text in the image.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return undefined;
  } catch (error) {
    console.error("Error generating image:", error);
    return undefined; // Graceful fallback will be handled by UI
  }
};