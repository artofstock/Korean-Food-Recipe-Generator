
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY 환경 변수가 설정되지 않았습니다.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: {
      type: Type.STRING,
      description: "요리 이름"
    },
    description: {
      type: Type.STRING,
      description: "요리에 대한 간단하고 흥미로운 설명"
    },
    ingredients: {
      type: Type.ARRAY,
      description: "요리에 필요한 재료 목록",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "재료 이름" },
          amount: { type: Type.STRING, description: "재료 양 (예: 200g, 1컵)" }
        },
        required: ["name", "amount"]
      }
    },
    instructions: {
      type: Type.ARRAY,
      description: "요리 순서를 단계별로 설명",
      items: {
        type: Type.STRING
      }
    }
  },
  required: ["recipeName", "description", "ingredients", "instructions"]
};

export async function generateRecipe(userInput: string): Promise<Recipe> {
  const prompt = `당신은 세계 최고의 한식 요리사입니다. 다음 재료들을 활용하여 만들 수 있는 맛있고 창의적인 한식 레시피를 하나만 추천해주세요. 응답은 반드시 지정된 JSON 형식으로만 제공해야 합니다.

사용자 제공 재료: ${userInput}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        temperature: 0.7,
      }
    });

    const jsonText = response.text.trim();
    const parsedRecipe = JSON.parse(jsonText);

    // 간단한 유효성 검사
    if (!parsedRecipe.recipeName || !Array.isArray(parsedRecipe.ingredients) || !Array.isArray(parsedRecipe.instructions)) {
      throw new Error("API 응답이 올바른 레시피 형식이 아닙니다.");
    }
    
    return parsedRecipe as Recipe;
  } catch (error) {
    console.error("Gemini API 호출 중 오류 발생:", error);
    throw new Error("AI 레시피 생성에 실패했습니다.");
  }
}
