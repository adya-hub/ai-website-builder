export class VercelService {
  private static readonly API_URL = "https://api.vercel.com";
  private static readonly TOKEN = process.env.VERCEL_TOKEN;

  static async deploy(projectData: { name: string, files: any[] }) {
    if (!this.TOKEN) throw new Error("Vercel token not configured");

    try {
      // 1. Create or get project
      const projectResponse = await fetch(`${this.API_URL}/v9/projects`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${this.TOKEN}` },
        body: JSON.stringify({ name: projectData.name, framework: "nextjs" })
      });
      const project = await projectResponse.json();

      // 2. Trigger deployment
      const deployResponse = await fetch(`${this.API_URL}/v13/deployments`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${this.TOKEN}` },
        body: JSON.stringify({
          name: projectData.name,
          files: projectData.files,
          projectSettings: { framework: "nextjs" }
        })
      });
      
      return await deployResponse.json();
    } catch (error) {
      console.error("Vercel Deployment Error:", error);
      throw error;
    }
  }

  static async getDeploymentStatus(id: string) {
    const response = await fetch(`${this.API_URL}/v13/deployments/${id}`, {
      headers: { 'Authorization': `Bearer ${this.TOKEN}` }
    });
    return await response.json();
  }
}
