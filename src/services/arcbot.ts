// src/services/arcbot.ts

const RELEVANCEAI_API_KEY = import.meta.env.VITE_RELEVANCEAI_API_KEY;
const RELEVANCEAI_AGENT_ID = import.meta.env.VITE_RELEVANCEAI_AGENT_ID;
const API_ENDPOINT = 'https://api.relevance.ai/v1/agents/trigger';

/**
 * Sends a prompt to the ArcBot agent and gets a response.
 * @param {string} prompt The full prompt/question for the AI agent.
 * @returns {Promise<any>} A promise that resolves with the full API response object.
 */
export const runArcBotAgent = async (prompt: string) => {
  if (!RELEVANCEAI_API_KEY || !RELEVANCEAI_AGENT_ID) {
    throw new Error("API keys and Agent ID are not set in environment variables.");
  }

  const requestBody = {
    agent_id: RELEVANCEAI_AGENT_ID,
    message: {
      role: "user",
      content: prompt, // We now pass the prompt string directly.
    },
  };

  try {
    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RELEVANCEAI_API_KEY}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("API Error Response:", errorData);
      throw new Error(`API call failed with status: ${response.status}`);
    }

    const data = await response.json();
    return data; // The component will handle extracting the content from this object.
  } catch (error) {
    console.error("Error calling ArcBot API:", error);
    throw error;
  }
};