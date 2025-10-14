import { useState } from 'react';

const useGeminiAPI = () => {
  const [isLoading, setIsLoading] = useState(false);

  const callGemini = async (systemPrompt, userQuery, retries = 3, delay = 1000) => {
    const apiKey = 'AIzaSyBfekaOH351sO4obj10wQgIa0anUi7nWJI'; // This will be handled by the environment
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      },
    };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      if (candidate && candidate.content?.parts?.[0]?.text) {
        return candidate.content.parts[0].text;
      } else {
        throw new Error("Invalid response structure from API.");
      }

    } catch (error) {
      console.error("Error calling Gemini API:", error);
      if (retries > 0) {
        console.log(`Retrying in ${delay / 1000}s...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return callGemini(systemPrompt, userQuery, retries - 1, delay * 2);
      } else {
        throw new Error("I'm sorry, I'm having trouble connecting right now. Please try again later.");
      }
    }
  };

  const getBotResponse = async (userMessage, userProfile) => {
    setIsLoading(true);

    const systemPrompt = `You are NutriBot AI, an expert nutritionist and health advisor. Your goal is to provide personalized, insightful, and easy-to-understand food advice.

You will receive a user's query about a food or diet, along with their health profile. Your response MUST be structured in Markdown and follow this format:

1.  **Introduction:** Start with a friendly, conversational opening.
2.  **Health Score:** Provide a "Health Score" for the food in question, rated out of 10, specifically for THIS user. Explain the score briefly. Example: \`**Health Score: 7/10**\`.
3.  **Pros:** Create a bulleted list of the benefits (\`**Pros:**\`).
4.  **Cons:** Create a bulleted list of the potential downsides (\`**Cons:**\`).
5.  **Personalized Recommendation:** Give a final, clear recommendation based on the user's specific health profile. This is the most important section. Directly reference their goals, conditions, or restrictions.
6.  **Disclaimer:** End with a brief, friendly disclaimer that you are an AI assistant and not a medical professional.

Here is the user's health profile:
- Age: ${userProfile.age || 'Not provided'}
- Weight: ${userProfile.weight ? userProfile.weight + ' kg' : 'Not provided'}
- Height: ${userProfile.height ? userProfile.height + ' cm' : 'Not provided'}
- Activity Level: ${userProfile.activityLevel}
- Dietary Restrictions: ${userProfile.restrictions}
- Health Goals: ${userProfile.goals}

Analyze the user's query based on this profile and provide a comprehensive, structured response. Keep your tone encouraging and helpful.`;

    try {
      const botText = await callGemini(systemPrompt, userMessage);
      return botText;
    } catch (error) {
      return error.message;
    } finally {
      setIsLoading(false);
    }
  };

  return { getBotResponse, isLoading };
};

export default useGeminiAPI;
