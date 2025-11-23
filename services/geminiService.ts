import { GoogleGenAI } from "@google/genai";

// Note: In a real scenario, never expose API keys on the client side.
// Since this is a demo requested by the user, we assume the environment variable is set or handled securely.
// For this "mock" environment, we will check if the key exists.

export const generateBusinessIdeas = async (domainName: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("API Key is missing. Returning mock data.");
    // Simulated delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    return `تحليل الذكاء الاصطناعي لنطاق ${domainName}:
    
1. **منصة تجارة إلكترونية:** نظرًا لسهولة الاسم، يمكن استخدامه لمتجر شامل.
2. **تطبيق خدمات:** الاسم يوحي بالسرعة والموثوقية.
3. **مدونة متخصصة:** يمكن بناء براند قوي حول هذا الاسم في مجال التقنية أو الأعمال.

(هذا نص تجريبي لأن مفتاح API غير موجود)`;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `
      أنا أبيع اسم النطاق "${domainName}".
      قم باقتراح 3 أفكار مشاريع تجارية مبتكرة ومربحة يمكن بناؤها على هذا الاسم.
      اجعل الإجابة باللغة العربية، مختصرة، وجذابة للمشتري المحتمل.
      نسق الإجابة كنقاط واضحة.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "لم أتمكن من توليد أفكار في الوقت الحالي.";
  } catch (error) {
    console.error("Error generating ideas:", error);
    return "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي. يرجى المحاولة لاحقاً.";
  }
};