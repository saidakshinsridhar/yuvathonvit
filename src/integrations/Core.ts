interface InvokeLLMProps {
    prompt: string;
    add_context_from_internet?: boolean;
  }
  
  /**
   * Mocks a call to a Large Language Model (LLM).
   * It waits for 1.5 seconds and returns a canned response based on the prompt.
   */
  export const InvokeLLM = async ({ prompt }: InvokeLLMProps): Promise<string> => {
    console.log("Invoking mock LLM with prompt:", prompt);
    
    // Simulate network delay for a realistic feel
    await new Promise(resolve => setTimeout(resolve, 1500));
  
    // Return a mock response based on keywords in the prompt
    const lowercasedPrompt = prompt.toLowerCase();
    
    if (lowercasedPrompt.includes("market analysis")) {
      return "📈 Based on current trends, the target market for your idea is projected to grow by 15% annually. Key competitors include InnovateCorp and FutureTech. I suggest focusing on a niche B2B segment to gain initial traction.";
    }
    if (lowercasedPrompt.includes("funding") || lowercasedPrompt.includes("investor")) {
      return "💰 Your project aligns well with VCs focused on sustainable tech. I'd recommend preparing a pitch deck that highlights your long-term environmental impact. A seed round of $1.5M seems achievable.";
    }
    if (lowercasedPrompt.includes("risk")) {
      return "⚠️ The primary risks identified are market adoption speed and potential regulatory hurdles. To mitigate this, I recommend launching a pilot program in a single region to gather data and user feedback before a full-scale launch.";
    }
    if (lowercasedPrompt.includes("impact") || lowercasedPrompt.includes("sustainability")) {
        return "🌿 Your startup has significant potential for positive environmental impact. Key metrics to track would be carbon footprint reduction and water usage efficiency. Focusing on a circular economy model for your product could also attract impact investors.";
    }
    
    return "Hello! As your AI advisor, I've analyzed your request. The initial data looks promising. Would you like me to elaborate on the market size or the competitive landscape?";
  };