
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function fetchQuestions(): Promise<Question[]> {
  const prompt = `
    Sen 2025-2026 MEB lise müfredatına (9 ve 10. sınıf) hakim bir ölçme değerlendirme uzmanısın.
    Aşağıdaki kategorilerde toplam 15 soru hazırla:
    Türk Dili ve Edebiyatı, Matematik, Fizik, Kimya, Biyoloji, Tarih, Coğrafya, Din Kültürü, Felsefe (10.sınıf), İngilizce.
    
    Kurallar:
    1. Tamamı çoktan seçmeli (4 seçenekli).
    2. Kısa ve sahneye uygun metinler.
    3. Zorluk dağılımı: %30 Kolay, %40 Orta, %30 Zor.
    4. Sorular günlük yaşamla ilişkili, kavramaya yönelik olsun.
    
    Format: JSON Array of objects.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              category: { type: Type.STRING },
              text: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              points: { type: Type.NUMBER }
            },
            required: ["id", "category", "text", "options", "correctAnswer", "difficulty"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error fetching questions:", error);
    return [];
  }
}
