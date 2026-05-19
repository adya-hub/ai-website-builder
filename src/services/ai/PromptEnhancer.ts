export class PromptEnhancer {
  static enhance(userPrompt: string): string {
    return `
      Enhance the following user request into a detailed technical specification for a modern website.
      User request: "${userPrompt}"
      
      Requirements:
      - Infer business category (SaaS, Portfolio, Ecommerce, etc.)
      - Define a premium color palette (primary, secondary, accent, background)
      - Specify typography (sans, serif, heading)
      - Outline necessary sections (Hero, Features, Pricing, Testimonials, CTA, Footer)
      - Ensure mobile responsiveness and accessibility (A11y)
      
      Format the output as a structured plan that an AI code generator can follow.
    `;
  }
}
