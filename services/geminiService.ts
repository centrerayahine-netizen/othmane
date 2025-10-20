
import { GoogleGenAI } from "@google/genai";
import type { DataPoint } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeDataWithGemini = async (dataPoints: DataPoint[]): Promise<string> => {
  if (dataPoints.length < 2) {
    return "يرجى إضافة نقطتين على الأقل لبدء التحليل.";
  }

  const model = 'gemini-2.5-flash';
  
  const dataString = dataPoints.map(p => `المجال: "${p.domain}", التقييم: ${p.evaluation}`).join('\n');

  const prompt = `
    أنت محلل بيانات خبير. بناءً على البيانات التالية التي تمثل تقييمات عبر مجالات مختلفة، قم بتحليل الاتجاه العام.
    البيانات:
    ${dataString}

    يرجى تقديم تحليل مفصل باللغة العربية، منظم في نقاط، ويشمل ما يلي:
    1.  **الاتجاه العام:** صف ما إذا كان المنحنى يظهر نموًا، تراجعًا، أو استقرارًا.
    2.  **أبرز النقاط:** حدد أعلى قيمة تم الوصول إليها وأدنى قيمة، مع ذكر المجال المرتبط بكل منهما.
    3.  **تحليل التغيرات:** اشرح أكبر قفزة (زيادة) وأكبر هبوط (نقصان) بين نقطتين متتاليتين.
    4.  **خلاصة ورؤى:** قدم استنتاجًا موجزًا حول الأداء العام بناءً على هذا النمط وقدم توصية بسيطة إن أمكن.
    
    اجعل التحليل واضحًا وسهل الفهم لغير المتخصصين.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing data with Gemini:", error);
    return "حدث خطأ أثناء محاولة تحليل البيانات. يرجى المحاولة مرة أخرى.";
  }
};
