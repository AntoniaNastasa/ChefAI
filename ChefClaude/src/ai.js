import OpenAI from 'openai';

const OPENROUTER_ACCESS_KEY = import.meta.env.VITE_OPENROUTER_ACCESS_KEY;


const openrouterClient = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: OPENROUTER_ACCESS_KEY,
    dangerouslyAllowBrowser: true
   
});


export async function getRecipeFromMistral(ingredientsArr) {

    const SYSTEM_PROMPT = `
You are a world-class recipe assistant. You receive a list of user ingredients and suggest a 
recipe they could make. The recipe must be formatted in clean Markdown, including a title, 
a list of required ingredients, and numbered steps.
    `;

    const ingredientsString = ingredientsArr.join(", ");
    
    if (ingredientsString.trim() === "") {
        return "Please add some ingredients first!";
    }

    try {
        const response = await openrouterClient.chat.completions.create({

           model: "google/gemini-2.0-flash-001",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have: ${ingredientsString}. Give me a recipe for a dish I can make.` }
            ],
            temperature: 0.7,
            max_tokens: 200,
        });

        return response.choices[0].message.content;
        
    } catch (error) {
        console.error("OpenRouter API Error:", error);
  
        if (error.status === 401) {
             return "API Error: Invalid OpenRouter API Key. Please check VITE_OPENROUTER_ACCESS_KEY.";
        }
        return `Failed to generate recipe. Error: ${error.message || error.statusText}`;
    }
}