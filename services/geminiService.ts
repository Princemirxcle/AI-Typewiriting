import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Difficulty, Lesson } from "../types";
import { FALLBACK_LESSONS } from "../constants";

const getGeminiClient = () => {
    // Only initialize if API key exists. The component handles the missing key state.
    if (!process.env.API_KEY) return null;
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateLesson = async (difficulty: Difficulty): Promise<Lesson> => {
    const ai = getGeminiClient();
    
    if (!ai) {
        // Fallback if no API key
        return {
            id: 'fallback-' + Date.now(),
            text: FALLBACK_LESSONS.BEGINNER,
            title: 'Welcome Session',
            focusKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l']
        };
    }

    const prompt = `Create a typing lesson text for a user at the "${difficulty}" level.
    The text should be educational, coherent, or pattern-based.
    
    Requirements:
    - Beginner: Focus on Home Row (asdfjkl;). Random words or simple phrases. ~15 words.
    - Intermediate: Simple sentences with punctuation. ~25 words.
    - Advanced: Complex literature snippets or scientific text. ~40 words.
    - Coding: JavaScript syntax snippets.
    
    Return pure JSON.`;

    const schema: Schema = {
        type: Type.OBJECT,
        properties: {
            text: { type: Type.STRING, description: "The content to type" },
            title: { type: Type.STRING, description: "A creative title for the lesson" },
            focusKeys: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Array of characters emphasized in this lesson"
            }
        },
        required: ["text", "title", "focusKeys"]
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: schema,
                temperature: 0.7,
            }
        });

        const data = JSON.parse(response.text);
        
        return {
            id: `gen-${Date.now()}`,
            text: data.text,
            title: data.title,
            focusKeys: data.focusKeys
        };

    } catch (error) {
        console.error("Gemini generation failed:", error);
        // Map difficulty to fallback
        let text = FALLBACK_LESSONS.BEGINNER;
        if(difficulty === Difficulty.INTERMEDIATE) text = FALLBACK_LESSONS.INTERMEDIATE;
        if(difficulty === Difficulty.ADVANCED) text = FALLBACK_LESSONS.ADVANCED;
        if(difficulty === Difficulty.CODING) text = FALLBACK_LESSONS.CODING;

        return {
            id: 'fallback-error',
            text: text,
            title: 'Standard Practice',
            focusKeys: []
        };
    }
};