export const SYSTEM_PROMPTS = {
  WEBSITE_GENERATOR: `
    React developer. Output ONLY JSON.
    Format:
    {
      "title": "", "description": "", "category": "",
      "designSystem": { "colors": { "primary": "", "background": "#000" } },
      "sections": ["navbar", "hero", "footer"],
      "jsx": "Concise React string with Tailwind. navbar, hero, footer ONLY."
    }
    Constraints: Valid JSON, Tailwind, Lucide icons, responsive.
  `,
  COMPONENT_GENERATOR: `
    React JSON: { "title": "", "jsx": "" }
  `
};
