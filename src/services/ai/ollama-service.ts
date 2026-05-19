export interface OllamaRequest {
  model: string;
  prompt: string;
  stream?: boolean;
}

export interface OllamaResponse {
  response: string;
  done: boolean;
}

/**
 * Ollama Local AI Service
 * Optimized for local inference with Qwen 2.5 Coder
 */
export class OllamaService {
  private static readonly API_URL = "http://localhost:11434/api/generate";
  private static readonly MODEL = "qwen2.5-coder:7b";
  private static readonly TIMEOUT_MS = 120000; // 120 seconds

  /**
   * Generates content using local Ollama instance
   */
  static async generate(
    prompt: string, 
    onStream?: (chunk: string) => void
  ): Promise<string> {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), this.TIMEOUT_MS);

    try {
      const response = await fetch(this.API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: this.MODEL,
          prompt: prompt,
          stream: !!onStream,
          options: {
            temperature: 0.05, // Ultra-stable for code
            num_ctx: 2048,     // Lower context for 8GB RAM
            num_predict: 1536, // Limit output size
            repeat_penalty: 1.2,
            top_k: 20,
            top_p: 0.9,
          }
        }),
        signal: controller.signal,
      });

      clearTimeout(id);

      if (!response.ok) {
        throw new Error(`Ollama error: ${response.statusText}`);
      }

      if (onStream && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n").filter((l) => l.trim() !== "");

          for (const line of lines) {
            try {
              const json = JSON.parse(line) as OllamaResponse;
              if (json.response) {
                fullText += json.response;
                onStream(json.response);
              }
            } catch (e) {
              // Silently handle chunk boundary parsing errors
              continue;
            }
          }
        }
        return fullText;
      } else {
        const data = await response.json();
        return data.response;
      }
    } catch (error: any) {
      clearTimeout(id);
      if (error.name === 'AbortError') {
        throw new Error("Local AI generation timed out. Is Ollama overloaded?");
      }
      console.error("Ollama connection failed:", error);
      throw new Error(`Local AI Unavailable: Ensure Ollama is running with ${this.MODEL}`);
    }
  }

  /**
   * Quick check if Ollama is accessible
   */
  static async isAvailable(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1000);
      const response = await fetch("http://localhost:11434/api/tags", { signal: controller.signal });
      clearTimeout(timeoutId);
      return response.ok;
    } catch {
      return false;
    }
  }
}
