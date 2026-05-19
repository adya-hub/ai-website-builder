"use server";

import { VercelService } from "@/services/cloud/VercelService";
import { supabase } from "@/lib/supabase";

export async function deployToCloud(projectId: string, files: any[]) {
  try {
    // 1. Get project details from Supabase
    const { data: project, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .single();

    if (error || !project) throw new Error("Project not found");

    // 2. Start Vercel Deployment
    const deployment = await VercelService.deploy({
      name: project.name.toLowerCase().replace(/\s+/g, '-'),
      files: files
    });

    // 3. Update project with deployment ID
    await supabase
      .from("projects")
      .update({ 
        status: "Deploying", 
        last_deployment_id: deployment.id 
      })
      .eq("id", projectId);

    return deployment;
  } catch (error: any) {
    console.error("Cloud Deploy Action Error:", error);
    throw new Error(error.message);
  }
}

export async function checkDeploymentStatus(deploymentId: string) {
  return await VercelService.getDeploymentStatus(deploymentId);
}
