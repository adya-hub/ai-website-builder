import { OllamaService } from "./ollama-service";
import { SYSTEM_PROMPTS } from "./SystemPrompts";
import { PromptEnhancer } from "./PromptEnhancer";

export interface GenerationResult {
  title: string;
  description: string;
  jsx: string;
  category: string;
  designSystem: any;
  sections: string[];
}

/**
 * Local-First Generation Service using Ollama
 */
export class GenerationService {
  /**
   * Generates a full website using local Ollama instance
   */
  static async generateWebsite(
    prompt: string, 
    onStream?: (chunk: string) => void
  ): Promise<GenerationResult> {
    // 1. Process Prompt
    const enhancedPrompt = PromptEnhancer.enhance(prompt);
    const fullPrompt = `${SYSTEM_PROMPTS.WEBSITE_GENERATOR}\n\nUSER REQUEST: ${prompt}\nENHANCED SPECIFICATION: ${enhancedPrompt}\nIMPORTANT: Return ONLY the JSON object.`;

    try {
      let rawText = await OllamaService.generate(fullPrompt, onStream);
      return this.extractAndParseJson(rawText);
    } catch (error: any) {
      console.error("Local Generation Failure:", error);
      
      // FALLBACK MODE: Return simplified template immediately on failure/timeout/parse error
      return {
        title: "Simplified Site",
        description: "Local AI fallback mode enabled",
        category: "Fallback",
        designSystem: { colors: { primary: "#4f46e5", background: "#000" } },
        sections: ["navbar", "hero", "footer"],
        jsx: `
          <div className="min-h-screen bg-black text-white font-sans">
            <nav className="p-6 border-b border-white/10 flex justify-between">
              <div className="font-bold">Fallback</div>
              <div className="flex gap-4 text-sm opacity-60">
                <span>Home</span><span>About</span>
              </div>
            </nav>
            <div className="py-24 px-6 text-center max-w-2xl mx-auto">
              <h1 className="text-5xl font-bold mb-6">Local AI Fallback</h1>
              <p className="text-xl opacity-60 mb-8">The AI returned a response that couldn't be parsed, or it timed out. This simplified template was provided to keep you moving.</p>
              <button className="bg-white text-black px-8 py-3 rounded-full font-bold">Retry Generation</button>
            </div>
            <footer className="p-12 border-t border-white/10 text-center opacity-40 text-xs">
              © 2026 Local AI Builder (Fallback Mode)
            </footer>
          </div>
        `
      };
    }
  }

  /**
   * Robust JSON extraction from noisy AI output
   */
  private static extractAndParseJson(text: string): GenerationResult {
    console.log("[AI DEBUG] Raw Text Length:", text.length);
    
    // 1. Pre-clean common noise
    let cleaned = text
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .replace(/json\s*-\s*/gi, '') // Handle "json - { ... }"
      .trim();

    // 2. Extract object using brace matching or first/last index
    const startIdx = cleaned.indexOf('{');
    const endIdx = cleaned.lastIndexOf('}');

    if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
      console.error("[AI DEBUG] No JSON bounds found in:", cleaned);
      throw new Error("No JSON object found");
    }

    let jsonCandidate = cleaned.substring(startIdx, endIdx + 1);
    
    // 3. Secondary cleaning (remove comments)
    jsonCandidate = jsonCandidate.replace(/\/\/.*$/gm, '');

    console.log("[AI DEBUG] Sanitized Candidate Length:", jsonCandidate.length);

    try {
      return JSON.parse(jsonCandidate);
    } catch (parseError) {
      console.warn("[AI DEBUG] Standard parse failed, attempting recovery...");
      
      try {
        // Attempt recovery for common malformations
        const recovered = jsonCandidate
          .replace(/,\s*([\]}])/g, '$1') // Remove trailing commas
          .replace(/(\w+):/g, '"$1":')    // Quote unquoted keys (basic)
          .replace(/:\s*'([^']*)'/g, ': "$1"'); // Convert single quotes to double
        
        return JSON.parse(recovered);
      } catch (recoveryError) {
        console.error("[AI DEBUG] All parsing attempts failed");
        throw recoveryError;
      }
    }
  }

  static async generateComponent(prompt: string): Promise<GenerationResult> {
    const fullPrompt = `${SYSTEM_PROMPTS.COMPONENT_GENERATOR}\n\nUSER REQUEST: ${prompt}`;
    const response = await OllamaService.generate(fullPrompt);
    return this.extractAndParseJson(response);
  }
}
